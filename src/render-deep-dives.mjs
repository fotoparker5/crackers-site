const esc = (value = '') => String(value)
  .replaceAll('&', '&amp;').replaceAll('<', '&lt;')
  .replaceAll('>', '&gt;').replaceAll('"', '&quot;');

const photograph = (image, { eager = false, linkCredit = false } = {}) => `<figure class="dive-photo">
  <img src="${image.src}" alt="${esc(image.alt)}" loading="${eager ? 'eager' : 'lazy'}"${image.width ? ` width="${image.width}" height="${image.height}"` : ''}>
  <figcaption>${linkCredit && image.creditUrl ? `<a href="${esc(image.creditUrl)}" target="_blank" rel="noopener">${esc(image.caption)}</a>` : esc(image.caption)}</figcaption>
</figure>`;

const pressPhotoLinks = (images) => `<div class="dive-image-links">${images.map(image =>
  `<a href="${esc(image.url)}" target="_blank" rel="noopener">${esc(image.caption)} →</a>`).join('')}</div>`;

const sourcePick = (weeklyIssues, dive) => weeklyIssues
  .find(issue => issue.number === dive.issue)?.picks.find(pick => pick.title === dive.pickTitle);

export function renderDeepDiveArchivePage({ site, deepDives, weeklyIssues, pageHead, header, footer }) {
  return `${pageHead({ site, title: '전시딥다이브 | CRACKERS', description: '크래커스 전시딥다이브를 회차별로 모아봅니다.', path: '/deep-dives', stylesheet: '/assets/home-issue.css', stylesheetVersion: site.homeAssetVersion })}
<body>${header}
<main class="shell episode-archive" id="content">
  <p class="eyebrow">CRACKERS ARCHIVE</p>
  <h1>전시딥다이브</h1>
  <p class="archive-intro">전시장에 가면 어디부터 볼까요? ${deepDives.length}편의 전시 이야기를 모았습니다.</p>
  <div class="dive-grid">
      ${[...deepDives].sort((a, b) => b.number.localeCompare(a.number)).map(dive => {
        const poster = sourcePick(weeklyIssues, dive)?.image;
        const visual = dive.cover.src ? photograph(dive.cover) : poster ? `<div class="dive-poster">${photograph(poster)}</div>` : '';
        return `<article class="dive-card">${visual ? `\n        ${visual}` : ''}
        <p class="eyebrow">${dive.number} <span>${esc(dive.venue)}</span></p>
        <h2><a href="${dive.id}.html">${esc(dive.question)}</a></h2>
        <p class="dive-exhibition">${esc(dive.exhibition)}</p>
        <p class="story-summary">${esc(dive.summary)}</p>
        <span class="text-link" aria-hidden="true">전시딥다이브 읽기</span>
      </article>`;
      }).join('\n')}
  </div>
</main>${footer}</body></html>`;
}

const shortDate = (isoDate) => isoDate.slice(5).split('-').map(Number).join('.');

export function renderDeepDivePage({ site, dive, weeklyIssues, today, pageHead, header, footer }) {
  const pick = dive.visit ?? sourcePick(weeklyIssues, dive);
  const ended = pick.endDate < today;
  const endYear = pick.endDate.slice(0,4) === pick.startDate.slice(0,4) ? "" : pick.endDate.slice(0,4) + ".";
  const period = `${pick.startDate.slice(0,4)}.${shortDate(pick.startDate)}–${endYear}${shortDate(pick.endDate)}`;

  return `${pageHead({
    site,
    title: `${dive.question} | CRACKERS 전시딥다이브`,
    description: dive.summary,
    path: `/${dive.id}`,
    type: 'article',
    stylesheet: '/assets/home-issue.css',
    stylesheetVersion: site.homeAssetVersion,
  })}
<body>
${header}
<main class="shell dive-page" id="content">
  <p class="dive-return"><a class="text-link" href="deep-dives.html">전시딥다이브 모아보기</a></p>
  <article>
    <header class="dive-page-header">
      <p class="eyebrow">전시딥다이브 ${dive.number} <span>${esc(dive.venue)}</span></p>
      <h1>${esc(dive.question)}</h1>
      <p class="dive-exhibition">${esc(dive.exhibition)}</p>
      <p>${esc(dive.summary)}</p>
    </header>
    <div class="dive-lead">${dive.cover.src ? photograph(dive.cover, { eager: true, linkCredit: true }) : pressPhotoLinks([dive.cover])}</div>
    ${dive.scenes.map(scene => `<section class="dive-scene">
      <div class="dive-scene-copy">
        <h2>${esc(scene.heading)}</h2>${scene.text ? `\n        <p>${esc(scene.text)}</p>` : ''}
      </div>
${scene.figures?.length || scene.sources?.length ? '      ' : ''}${!scene.figures?.length ? '' : dive.cover.src ? `<div class="dive-figures${scene.figures.length === 2 ? ' paired' : ''}">
        ${scene.figures.map(figure => photograph(figure, { linkCredit: true })).join('\n')}
      </div>` : pressPhotoLinks(scene.figures)}${scene.sources?.length ? pressPhotoLinks(scene.sources) : ''}
    </section>`).join('\n')}
    <aside class="dive-visit" aria-labelledby="dive-visit-title">
      <h2 id="dive-visit-title">전시 정보</h2>${pick.poster ? `
      <div class="dive-visit-poster">${photograph(pick.poster, { linkCredit: true })}</div>` : ''}
      <p>${esc(pick.venue)}</p>
      <p>${ended ? '전시 종료 · ' : ''}${period}</p>${dive.visit && !ended ? `\n      <p>${esc(pick.hours)} · ${esc(pick.price)} · ${esc(pick.contact)}</p>` : ''}
      <div><a class="text-link" href="${esc(pick.url)}" target="_blank" rel="noopener">공식 전시 안내</a>${dive.issue ? `\n      <a class="text-link" href="exhibitions.html#issue-${dive.issue}">전시줍줍 #${dive.issue}</a>` : ''}</div>
    </aside>
  </article>
</main>
${footer}
</body></html>`;
}
