import assert from 'node:assert/strict';
import { readFile, access } from 'node:fs/promises';
import { resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { episodes, dailyEpisodes, deepDives, weeklyIssues, site } from '../src/content.mjs';
import { renderHome, renderWeeklyArchive } from '../src/render.mjs';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const newsletterHome = renderHome({ site, episodes, dailyEpisodes, deepDives, weeklyIssues, today: '2026-10-05' });
const newsletterSection = newsletterHome.match(/<section class="news">([\s\S]*?)<\/section>/)[1];
assert(newsletterSection.includes('월 4회 발행'));
assert(!/월요일|화요일|수요일|목요일|금요일|토요일|일요일/.test(newsletterSection));
assert(newsletterSection.includes('크래커스 레터 구독하기'));
assert(!newsletterSection.includes('매주 금요일'));
assert(!newsletterSection.includes('매주 월요일'));
assert.equal((newsletterSection.match(/<a /g) || []).length, 1);
assert.equal(episodes.length, 26);
assert.equal(site.featuredEpisodeId, 'ep26');
assert.deepEqual(dailyEpisodes.map(e => e.number), ['01','02','03','04','05','06','07','08','09','10','11','12','13','14','15','16']);
assert.equal(weeklyIssues.length, 25);
assert.equal(weeklyIssues.flatMap(i => i.picks).length, 75);
const [latest, prior024, prior023, prior022, prior021, prior020] = weeklyIssues;
assert.equal(latest.number, '025');
assert.deepEqual(latest.picks.map(p=>p.endDate),['2027-03-01','2027-03-28','2027-01-31']);
assert.equal(latest.schedule.length, 7);
assert(latest.schedule[4].includes('1/1 금 · 세 곳 모두 휴관'));
assert(latest.picks.every(p => p.price.startsWith('무료') && p.image.alt && p.image.caption));
assert.equal(prior024.number, '024');
assert.deepEqual(prior024.picks.map(p => p.endDate), ['2027-01-11','2027-01-10','2027-04-11']);
assert.equal(prior024.schedule.length, 7);
assert(prior024.schedule[4].includes('12/25 금 · 홍릉 휴관'));
assert(prior024.picks.every(p => p.price.startsWith('무료') && p.image.alt && p.image.caption));
assert(prior024.picks[1].image.caption.includes('2027년 1월 10일까지 연장'));
assert.equal(prior023.number, '023');
assert.deepEqual(prior023.picks.map(pick => pick.endDate), ['2026-12-27', '2026-12-27', '2027-05-09']);
assert.equal(prior023.schedule.length, 7);
assert(prior023.schedule[0].includes('12/14 월'));
assert(prior023.schedule.at(-1).includes('12/20 일'));
assert(prior023.picks[2].price.includes('궁 입장 1,000원 별도'));
assert(prior023.picks.every(pick => pick.image?.alt && pick.image?.caption));
assert(prior022.picks[2].hours.includes('금 10:00–21:00'));
assert.deepEqual(prior021.picks.map(pick => pick.endDate), ['2026-12-06', '2026-12-05', '2026-12-09']);
assert(prior021.picks[1].price.startsWith('관람료·개인 예약 별도 표기 없음'));
assert(prior021.picks[2].hours.includes('18:30 입장 마감'));
assert(prior021.picks.every(pick => pick.image?.alt && pick.image?.caption));
assert.equal(prior021.picks.filter(pick => pick.contextImage?.src).length, 2);
assert(prior021.picks[2].contextImage.caption.includes('2025 파리'));
assert.deepEqual(prior020.picks.map(pick => pick.endDate), ['2026-12-02', '2026-11-28', '2026-11-29']);
assert(prior020.picks[0].hours.includes('일요일 휴관'));
assert(prior020.picks[1].hours.includes('화–토 11:00–19:00'));
assert(prior020.picks[2].hours.includes('월요일 휴관'));
assert(prior020.picks.every(pick => pick.price.startsWith('무료')));
assert.deepEqual(prior020.picks.map(pick => pick.image.src), ['jone', 'grappe', 'amado']
  .map(name => '/assets/exhibitions/weekly-020/' + name + '.jpg'));
assert(prior020.picks.every(pick => pick.image.alt.length > 0 && pick.image.caption.startsWith('공식 포스터')));

const previous = weeklyIssues.find(issue => issue.number === '019');
assert(previous.note.includes('11월 21–22일'));
assert.equal(previous.picks[0].endDate, '2026-11-21');
assert(previous.picks[0].hours.includes('토 12:00–13:00 휴게'));
assert(previous.picks[2].hours.includes('17:00 입장 마감'));
assert(prior020.picks.every(pick => pick.price.startsWith('무료')));
assert.deepEqual(prior020.picks.map(pick => pick.image.src), ['jone', 'grappe', 'amado']
  .map(name => '/assets/exhibitions/weekly-020/' + name + '.jpg'));
assert(prior020.picks.every(pick => pick.image.alt.length > 0 && pick.image.caption.startsWith('공식 포스터')));

assert(weeklyIssues.find(i=>i.number==='016').picks.every(p=>p.endDate>='2026-11-01'));
assert(weeklyIssues.find(i=>i.number==='016').picks[0].hours.includes('10/31(토)10:00–19:00/입장18시까지'));
assert(weeklyIssues.find(i=>i.number==='016').picks[0].hours.includes('11/1(일)10:00–18:00/입장17시까지'));
assert(weeklyIssues.find(i=>i.number==='016').picks[1].hours.includes('17:00마감'));
assert(weeklyIssues.find(i=>i.number==='016').picks[1].price.includes('15,000원'));
assert(weeklyIssues.find(i=>i.number==='016').picks[2].hours.includes('월·화휴관'));
assert(weeklyIssues.find(i=>i.number==='016').picks[2].price.includes('갤러리문의'));
assert(weeklyIssues.find(i=>i.number==='016').note.includes('10월 26일 월요일'));
const prior015=weeklyIssues.find(i=>i.number==='015'),prior014=weeklyIssues.find(i=>i.number==='014');
assert(prior015.picks[1].hours.includes('월요일 휴관'));
assert(prior015.picks[0].hours.includes('종료 1시간 전'));
assert(prior015.picks[2].hours.includes('10/25(일) 휴무'));
assert(prior015.picks[2].price.includes('갤러리 문의'));
assert(prior015.note.includes('19일 월요일'));
assert(prior014.picks[0].price.includes('예약 불필요'));
assert(prior014.note.includes('10월 13일'));
assert(episodes.find(e=>e.id==='ep14').image.fit==='contain');
assert(episodes.find(e=>e.id==='ep14').blocks.some(b=>b.caption?.includes('수정 전 이미지가 아닙니다')));
const paths = ['index.html', 'episodes.html', 'exhibitions.html', 'daily.html', 'deep-dives.html', ...deepDives.map(dive => `${dive.id}.html`), ...episodes.map(e => `${e.id}.html`), ...dailyEpisodes.map(e => `${e.id}.html`)];
for (const path of paths) {
  const html = await readFile(resolve(root, path), 'utf8');
  assert.equal((html.match(/<h1[ >]/g) || []).length, 1, `${path}: one h1`);
  assert(!html.includes('undefined'), `${path}: missing data`);
  for (const [, value] of html.matchAll(/(?:src|href)="([^"]+)"/g)) {
    if (/^(https?:|mailto:|#)/.test(value)) continue;
    const local = value.split(/[?#]/)[0].replace(/^\//, '');
    if (local) await access(resolve(root, local));
  }
  for (const [, json] of html.matchAll(/<script type="application\/ld\+json">(.*?)<\/script>/gs)) JSON.parse(json);
}
for (const entry of dailyEpisodes) {
  assert.equal(entry.blocks.filter(b => b.type === 'figure').length, 4);
  assert(entry.blocks.find(b => b.type === 'figure' && b.caption.startsWith('원작 전체')));
  const html = await readFile(resolve(root, `${entry.id}.html`), 'utf8');
  assert(html.includes('https://maily.so/crackers'));
  assert(!html.includes('EP.'));
}
const homeHtml = await readFile(resolve(root, 'index.html'), 'utf8');
const pickupHtml = await readFile(resolve(root, 'exhibitions.html'), 'utf8');
const homeNav = homeHtml.match(/<nav aria-label="주요 메뉴">([\s\S]*?)<\/nav>/)[1];
assert.deepEqual([...homeNav.matchAll(/<a href="([^"]+)"[^>]*>([^<]+)<\/a>/g)].map(([, href, label]) => [label, href]), [
  ['이번 주', '#weekly'],
  ['전시줍줍', 'exhibitions.html'],
  ['명화 에피소드', 'episodes.html'],
  ['그림 속 일상', 'daily.html'],
  ['전시딥다이브', 'deep-dives.html'],
  ['뉴스레터', site.newsletterUrl],
]);
assert(homeHtml.indexOf('id="weekly"') < homeHtml.indexOf('id="deep-dive"'));
assert(homeHtml.indexOf('id="deep-dive"') < homeHtml.indexOf('id="archive"'));
assert.equal(deepDives.length, 8);
assert.equal(deepDives[0].id, 'deep-dive-08');
assert(!latest.picks.some(pick => pick.venue.startsWith(deepDives[0].venue)));
const diveArchive = await readFile(resolve(root, 'deep-dives.html'), 'utf8');
assert.equal((homeHtml.match(/class="weekly-story"/g) || []).length, 4);
assert(homeHtml.includes('href="deep-dives.html"'));
assert(homeHtml.includes('href="deep-dive-08.html"'));
assert(!homeHtml.includes('href="deep-dive-07.html"'));
for (const dive of deepDives) {
  assert(diveArchive.includes(`href="${dive.id}.html"`));
  assert.equal(pickupHtml.includes(`href="${dive.id}.html"`), Boolean(dive.issue));
  const article = await readFile(resolve(root, `${dive.id}.html`), 'utf8');
  if (dive.issue) assert(article.includes(`exhibitions.html#issue-${dive.issue}`));
  else assert(article.includes(dive.visit.url));
  if (dive.id === 'deep-dive-05') {
    for (const floor of ['1f', '3f', '4f']) assert(article.includes(`paradise-${floor}.jpg`));
    assert(article.includes('©안창홍'));
  }
  if (dive.id === 'deep-dive-04') {
    const images = [...new Set([...article.matchAll(/<img src="(\/assets\/deep-dives\/the-seat\/[^"]+)"/g)].map(match => match[1]))];
    assert.equal(images.length, 7, 'Deep Dive 04 includes the full approved image set');
    assert(article.includes('관람 방식 도식'));
  }
  assert(article.includes('deep-dives.html'));
}
const future = renderHome({site, episodes, dailyEpisodes, deepDives, weeklyIssues, today:'2026-09-28'});
assert(!future.includes('LAST CHANCE · 9월 19일 19시까지'));
assert(renderWeeklyArchive({site, weeklyIssues, today:'2026-11-15'}).includes('25개 회차 · 75개 전시'));
const current = renderWeeklyArchive({site, weeklyIssues:weeklyIssues.filter(i=>i.number<='012'), today:'2026-09-25'});
assert(current.includes('9.22–2027.3.7'));
assert(current.includes('9월 25일 추석 당일 휴관'));
assert(!future.includes('LAST CHANCE · 9월 27일까지'));
assert(current.includes('9/26–27 10:00–21:00 · 추석 연휴 특별 운영'));
assert(episodes.find(e=>e.id==='ep13').blocks.some(b=>b.src==='/assets/artworks/night-watch-copy.jpg'));
const ep12 = episodes.find(e => e.id === 'ep12');
assert.deepEqual(ep12.blocks.filter(b => b.type === 'figure').map(b => b.maxWidth), [500,320,260]);
for(const id of ['ep15','daily05','ep16','daily06','ep17','daily07','ep18','daily08','ep19','daily09','ep20','daily10','ep21','daily11','ep22','daily12','ep23','daily13','ep24','daily14','ep25','daily15','ep26','daily16']){const html=await readFile(resolve(root,id+'.html'),'utf8');assert.equal((html.match(/class="newsletter-conversion"/g)||[]).length,1);assert(html.includes('utm_content='+id+'_footer'));assert(!html.includes('<section class="cta">'));assert(!html.includes('매주 한 점씩'));}
for(const id of ['ep14','daily04']){const html=await readFile(resolve(root,id+'.html'),'utf8');assert(!html.includes('class="newsletter-conversion"'));}
assert(episodes.find(e=>e.id==='ep16').blocks.some(b=>b.html?.includes('1838년')));
assert(episodes.find(e=>e.id==='ep16').blocks.some(b=>b.caption?.includes('재현한 이미지가 아닙니다')));
assert(episodes.find(e=>e.id==='ep17').blocks.some(b=>b.html?.includes('약1885년부터')));
assert(episodes.find(e=>e.id==='ep17').blocks.some(b=>b.html?.includes('엑스레이 영상이나 가상의 초기 상태')));
assert(dailyEpisodes.find(e=>e.id==='daily07').credit.includes('1993.15.1'));
const ep26 = await readFile(resolve(root,'ep26.html'),'utf8');
for (const html of [homeHtml,ep26]) {
  assert(html.includes('lee-bull.jpg') && html.includes('wrkinfoSeqno=10755') && html.includes('국립현대미술관 소장'));
}
const deep08 = await readFile(resolve(root,'deep-dive-08.html'),'utf8');
assert.equal((deep08.match(/<img src="\/assets\/deep-dives\/one-work/g)||[]).length,7);
assert(deep08.includes('31일(목)은 예약 필수'));
console.log(`PASS: ${paths.length} pages; local links/assets; JSON-LD; 26 episodes; 25 issues / 75 exhibitions; 16 independent daily stories; 8 deep dives; operating details and article CTA.`);
