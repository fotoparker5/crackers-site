import { readFile, writeFile } from "node:fs/promises";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { dailyEpisodes, deepDives, episodes, site, weeklyIssues } from "../src/content.mjs";
import { renderDaily, renderDailyArchive, renderDeepDive, renderDeepDiveArchive, renderEpisodeArchive, renderEpisode, renderHome, renderSitemap, renderWeeklyArchive } from "../src/render.mjs";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const checkOnly = process.argv.includes("--check");
const today = new Date(Date.now() + 9 * 60 * 60 * 1000).toISOString().slice(0, 10);

const assert = (condition, message) => {
  if (!condition) throw new Error(message);
};

const validate = () => {
  const episodeIds = new Set(episodes.map(({ id }) => id));
  assert(episodeIds.size === episodes.length, "에피소드 ID가 중복되었습니다.");
  assert(episodeIds.has(site.featuredEpisodeId), `커버 에피소드 ${site.featuredEpisodeId}를 찾을 수 없습니다.`);
  assert(weeklyIssues.length > 0, "전시줍줍 데이터가 없습니다.");
  assert(new Set(dailyEpisodes.map(({ id }) => id)).size === dailyEpisodes.length, "그림 속 일상 ID가 중복되었습니다.");
  for (const entry of dailyEpisodes) {
    assert(!episodeIds.has(entry.id), "그림 속 일상은 명화 에피소드와 별도 ID를 사용합니다.");
    for (const key of ["id", "number", "title", "titleHtml", "artist", "work", "publishedDate", "summary", "credit"]) {
      assert(entry[key], `${entry.id}: ${key} 값이 없습니다.`);
    }
    assert(entry.image?.src && entry.image?.alt && entry.blocks?.length && entry.sources?.length, `${entry.id}: 이미지·본문·출처를 확인하세요.`);
  }

  for (const episode of episodes) {
    for (const key of ["id", "number", "artist", "title", "summary", "seoDescription"]) {
      assert(episode[key], `${episode.id}: ${key} 값이 없습니다.`);
    }
    assert(Array.isArray(episode.blocks) && episode.blocks.length > 0, `${episode.id}: 본문 블록이 없습니다.`);
  }

  for (const dive of deepDives) {
    if (dive.visit) {
      assert(dive.visit.venue && dive.visit.startDate && dive.visit.endDate && dive.visit.url, `${dive.id}: 전시 정보를 확인하세요.`);
    } else {
      const issue = weeklyIssues.find(issue => issue.number === dive.issue);
      assert(issue?.picks.some(pick => pick.title === dive.pickTitle), `${dive.id}: 연결할 전시를 찾을 수 없습니다.`);
    }
  }

  for (const issue of weeklyIssues) {
    assert(issue.picks.length === 3, `전시줍줍 #${issue.number}: 추천 전시는 정확히 3개여야 합니다.`);
    for (const pick of issue.picks) {
      assert(pick.endDate && pick.url, `전시줍줍 #${issue.number}: 종료일 또는 링크가 없습니다.`);
    }
  }
};

validate();

const orderedEpisodes = [...episodes].sort((a, b) => a.number.localeCompare(b.number));
const outputs = new Map();
outputs.set("index.html", renderHome({ site, episodes: orderedEpisodes, weeklyIssues, dailyEpisodes, deepDives, today }));
outputs.set("episodes.html", renderEpisodeArchive({ site, episodes: orderedEpisodes }));
outputs.set("exhibitions.html", renderWeeklyArchive({ site, weeklyIssues, deepDives, today }));
outputs.set("deep-dives.html", renderDeepDiveArchive({ site, deepDives, weeklyIssues }));
for (const dive of deepDives) {
  outputs.set(`${dive.id}.html`, renderDeepDive({ site, dive, weeklyIssues, today }));
}
outputs.set("daily.html", renderDailyArchive({ site, dailyEpisodes }));
dailyEpisodes.forEach((entry, index) => outputs.set(`${entry.id}.html`, renderDaily({ site, entry, previous: dailyEpisodes[index - 1], next: dailyEpisodes[index + 1] })));

orderedEpisodes.forEach((episode, index) => {
  outputs.set(`${episode.id}.html`, renderEpisode({
    site,
    episode,
    previous: orderedEpisodes[index - 1],
    next: orderedEpisodes[index + 1]
  }));
});

outputs.set("sitemap.xml", renderSitemap({ site, episodes: orderedEpisodes, dailyEpisodes, deepDives }));
outputs.set("robots.txt", `User-agent: *\nAllow: /\nSitemap: ${site.url}/sitemap.xml\n`);

let stale = false;
for (const [relativePath, content] of outputs) {
  const target = resolve(root, relativePath);

  if (checkOnly) {
    let current = "";
    try {
      current = await readFile(target, "utf8");
    } catch {
      stale = true;
      console.error(`누락: ${relativePath}`);
      continue;
    }
    if (current !== content) {
      stale = true;
      console.error(`갱신 필요: ${relativePath}`);
    }
    continue;
  }

  await writeFile(target, content, "utf8");
  console.log(`생성: ${relativePath}`);
}

if (checkOnly && stale) process.exitCode = 1;
if (checkOnly && !stale) console.log("생성 파일이 최신 상태입니다.");
