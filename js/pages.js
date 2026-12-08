import { ACTIVITIES, COURSE, PROFILE, REFLECTION, SNAPSHOTS } from './data.js';
import { iconArrowRight, iconExternal } from './icons.js';
import { openLightbox, renderActivityMedia } from './viewers.js';

function el(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
}

function getActivityCategory(activity) {
  const type = activity.media?.type;
  if (type === 'gallery') return 'photos';
  if (type === 'pdf' || type === 'slides') return 'docs';
  return 'digital';
}

function buildCatalogThumb(activity) {
  const { media } = activity;
  const wrap = el('div', 'cat-thumb');
  if (media?.type === 'gallery' && media.items?.length) {
    const img = el('img', `cat-thumb__img${media.contain ? ' is-contain' : ''}`);
    img.src = media.items[0].src;
    img.alt = media.items[0].alt || activity.title;
    img.loading = 'lazy';
    wrap.appendChild(img);
    return wrap;
  }
  if (media?.type === 'pdf' && media.pages?.length) {
    const img = el('img', 'cat-thumb__img is-contain');
    img.src = media.pages[0].src;
    img.alt = media.pages[0].alt || activity.title;
    img.loading = 'lazy';
    wrap.appendChild(img);
    return wrap;
  }
  if (media?.type === 'slides' && media.slides?.length) {
    const img = el('img', 'cat-thumb__img');
    img.src = media.slides[0].src;
    img.alt = media.slides[0].alt || activity.title;
    img.loading = 'lazy';
    wrap.appendChild(img);
    return wrap;
  }
  wrap.classList.add('cat-thumb--code');
  wrap.appendChild(el('span', 'mono-meta', media?.type === 'link' ? 'APP' : 'VID'));
  return wrap;
}

function buildPageTitleBlock(indexLabel, title, subtitle = '') {
  const header = el('header', 'mono-page-head');
  header.append(el('span', 'mono-meta', indexLabel), el('h1', 'mono-page-title', title));
  if (subtitle) {
    header.appendChild(el('p', 'mono-page-sub', subtitle));
  }
  return header;
}

function createLeafIcon(size = 16) {
  const ns = 'http://www.w3.org/2000/svg';
  const svg = document.createElementNS(ns, 'svg');
  svg.setAttribute('width', String(size));
  svg.setAttribute('height', String(size));
  svg.setAttribute('viewBox', '0 0 24 24');
  svg.setAttribute('fill', 'none');
  svg.setAttribute('stroke', 'currentColor');
  svg.setAttribute('stroke-width', '1.8');
  svg.setAttribute('stroke-linecap', 'round');
  svg.setAttribute('stroke-linejoin', 'round');
  svg.setAttribute('aria-hidden', 'true');
  const leaf = document.createElementNS(ns, 'path');
  leaf.setAttribute('d', 'M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z');
  const vein = document.createElementNS(ns, 'path');
  vein.setAttribute('d', 'M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12');
  svg.append(leaf, vein);
  return svg;
}

function createProfileLeaves() {
  const ns = 'http://www.w3.org/2000/svg';
  const svg = document.createElementNS(ns, 'svg');
  svg.setAttribute('class', 'profile-leaves');
  svg.setAttribute('viewBox', '0 0 420 320');
  svg.setAttribute('fill', 'none');
  svg.setAttribute('aria-hidden', 'true');

  const items = [
    // Left stems
    { tag: 'path', d: 'M 105,318 C 82,250 56,195 26,135', stroke: '#3F8A2C', strokeWidth: '2.2', strokeLinecap: 'round' },
    { tag: 'path', d: 'M 122,318 C 100,268 78,225 46,192', stroke: '#6FB33A', strokeWidth: '1.8', strokeLinecap: 'round' },
    // Left leaves
    { tag: 'path', d: 'M 64,210 C 32,196 14,172 14,142 C 44,152 62,178 64,210 Z', fill: '#3F8A2C', opacity: '0.88' },
    { tag: 'path', d: 'M 88,264 C 48,258 22,238 14,208 C 50,214 78,236 88,264 Z', fill: '#6FB33A', opacity: '0.85' },
    { tag: 'path', d: 'M 42,162 C 18,144 8,120 12,92 C 36,110 46,134 42,162 Z', fill: '#A9C934', opacity: '0.82' },
    { tag: 'path', d: 'M 102,296 C 68,300 42,288 26,268 C 56,266 84,276 102,296 Z', fill: '#2B6B22', opacity: '0.78' },
    { tag: 'path', d: 'M 78,182 C 62,150 62,118 76,88 C 92,116 92,148 78,182 Z', fill: '#75B822', opacity: '0.72' },
    // Right stems
    { tag: 'path', d: 'M 315,318 C 338,248 362,192 392,130', stroke: '#3F8A2C', strokeWidth: '2.2', strokeLinecap: 'round' },
    { tag: 'path', d: 'M 298,318 C 320,266 342,222 374,188', stroke: '#6FB33A', strokeWidth: '1.8', strokeLinecap: 'round' },
    // Right leaves
    { tag: 'path', d: 'M 356,208 C 388,194 406,170 406,140 C 376,150 358,176 356,208 Z', fill: '#3F8A2C', opacity: '0.88' },
    { tag: 'path', d: 'M 332,262 C 372,256 398,236 406,206 C 370,212 342,234 332,262 Z', fill: '#6FB33A', opacity: '0.85' },
    { tag: 'path', d: 'M 378,158 C 402,140 412,116 408,88 C 384,106 374,130 378,158 Z', fill: '#A9C934', opacity: '0.82' },
    { tag: 'path', d: 'M 318,296 C 352,300 378,288 394,268 C 364,266 336,276 318,296 Z', fill: '#2B6B22', opacity: '0.78' },
    { tag: 'path', d: 'M 342,180 C 358,148 358,116 344,86 C 328,114 328,146 342,180 Z', fill: '#75B822', opacity: '0.72' },
    // Subtle leaf veins
    { tag: 'path', d: 'M 62,206 C 44,186 30,168 20,150', stroke: '#E8F1DF', strokeWidth: '1.1', strokeLinecap: 'round', opacity: '0.75' },
    { tag: 'path', d: 'M 358,204 C 376,184 390,166 400,148', stroke: '#E8F1DF', strokeWidth: '1.1', strokeLinecap: 'round', opacity: '0.75' },
  ];

  for (const item of items) {
    const node = document.createElementNS(ns, item.tag);
    node.setAttribute('d', item.d);
    if (item.fill) node.setAttribute('fill', item.fill);
    if (item.stroke) node.setAttribute('stroke', item.stroke);
    if (item.strokeWidth) node.setAttribute('stroke-width', item.strokeWidth);
    if (item.strokeLinecap) node.setAttribute('stroke-linecap', item.strokeLinecap);
    if (item.opacity) node.setAttribute('opacity', item.opacity);
    svg.appendChild(node);
  }
  return svg;
}

function buildCatalogRow(activity) {
  const row = el('a', 'catalog-row');
  row.href = `#activity/${activity.id}`;
  row.dataset.category = getActivityCategory(activity);

  const colId = el('span', 'catalog-id', `No. ${activity.id}`);
  const colTitle = el('div', 'catalog-title-col');
  colTitle.append(
    el('strong', 'catalog-title', activity.title),
    el('span', 'catalog-sub', activity.subtitle)
  );
  const colFormat = el('span', 'catalog-format', activity.mediaLabel);
  const colDate = el('span', 'catalog-date', activity.date || '');
  const colThumb = buildCatalogThumb(activity);

  row.append(colId, colTitle, colFormat, colDate, colThumb);
  return row;
}

export function renderHomePage() {
  const view = el('div', 'page-view');

  // 1. Forest Canopy Hero
  const hero = el('section', 'museum-hero');

  const eyebrow = el('span', 'mono-meta museum-eyebrow enter-item enter-d1', 'E-PORTFOLIO · TTL 1 · 2026');
  hero.appendChild(eyebrow);

  const displayName = el('h1', 'museum-display-name enter-item enter-d2');
  displayName.append(document.createTextNode('MARIA DIVINE '), el('em', '', 'RARO ASIS'));
  hero.appendChild(displayName);

  const lower = el('div', 'museum-hero-lower');

  const colMeta = el('div', 'museum-col-meta enter-item enter-d3');
  const metaPairs = [
    { k: 'PROGRAM', v: PROFILE.courseSection },
    { k: 'COURSE', v: 'Technology for Teaching & Learning 1' },
    { k: 'CODE', v: 'PCK2 · 2026' },
    { k: 'INDEX', v: `${ACTIVITIES.length} Activities` },
  ];
  for (const pair of metaPairs) {
    const item = el('div', 'museum-meta-item');
    item.append(el('span', 'mono-meta', pair.k), el('span', 'museum-meta-val', pair.v));
    colMeta.appendChild(item);
  }

  const colBio = el('div', 'museum-col-bio enter-item enter-d3');
  colBio.appendChild(el('p', 'mono-copy', PROFILE.shortIntro));
  const ctas = el('div', 'museum-ctas');
  const actCta = el('a', 'btn btn--black', 'View Activities');
  actCta.appendChild(iconArrowRight(15));
  actCta.href = '#activities';
  const reflCta = el('a', 'text-link', 'Read Reflection');
  reflCta.href = '#reflection';
  ctas.append(actCta, reflCta);
  colBio.appendChild(ctas);

  const colPhoto = el('figure', 'museum-col-photo enter-item enter-d4');
  const img = el('img', 'museum-portrait');
  img.src = PROFILE.avatar;
  img.alt = `${PROFILE.fullName} portrait`;
  img.fetchPriority = 'high';
  img.decoding = 'async';
  colPhoto.append(createProfileLeaves(), img);

  lower.append(colMeta, colBio, colPhoto);
  hero.appendChild(lower);
  view.appendChild(hero);

  // 2. Selected Works Index Table (01-04)
  const worksSec = el('section', 'mono-section');
  const worksHead = el('div', 'mono-section-head');
  worksHead.append(
    el('span', 'mono-meta', 'SELECTED ACTIVITIES // 01–04'),
    (() => {
      const link = el('a', 'text-link', `View All (${ACTIVITIES.length}) →`);
      link.href = '#activities';
      return link;
    })()
  );
  worksSec.appendChild(worksHead);

  const table = el('div', 'catalog-table');
  for (const act of ACTIVITIES.slice(0, 4)) {
    table.appendChild(buildCatalogRow(act));
  }
  worksSec.appendChild(table);
  view.appendChild(worksSec);

  // 3. Directory
  const dirSec = el('section', 'mono-section');
  const dirHead = el('div', 'mono-section-head');
  dirHead.append(el('span', 'mono-meta', 'EXPLORE'), el('span', 'mono-meta', 'SECTIONS 01–04'));
  dirSec.appendChild(dirHead);

  const dirGrid = el('div', 'mono-dir-grid');
  const items = [
    { num: '01', name: 'About the Course', href: '#subject' },
    { num: '02', name: 'Activities', href: '#activities' },
    { num: '03', name: 'Reflection', href: '#reflection' },
    { num: '04', name: 'About the Author', href: '#about' },
  ];
  for (const item of items) {
    const link = el('a', 'mono-dir-item');
    link.href = item.href;
    link.append(el('span', 'mono-meta', item.num), el('strong', 'mono-dir-title', item.name));
    dirGrid.appendChild(link);
  }
  dirSec.appendChild(dirGrid);
  view.appendChild(dirSec);

  // 4. Media Disclaimer Note
  const noteSec = el('section', 'mono-section');
  const disclaimerBox = el('aside', 'disclaimer-note');
  const noteHead = el('div', 'disclaimer-note__head');
  noteHead.append(createLeafIcon(16), el('span', 'mono-meta', 'IMPORTANT DISCLAIMER · A NOTE ON MEDIA'));
  disclaimerBox.append(noteHead, el('p', 'disclaimer-note__copy', PROFILE.disclaimer));
  noteSec.appendChild(disclaimerBox);
  view.appendChild(noteSec);

  return view;
}

export function renderCoursePage() {
  const view = el('div', 'page-view');
  view.appendChild(buildPageTitleBlock('SECTION 01 · COURSE MONOGRAPH', COURSE.tabTitle, COURSE.title));

  const split = el('section', 'mono-monograph-split');
  const metaCol = el('aside', 'mono-meta-col');
  const list = el('ul', 'mono-meta-list');
  for (const row of COURSE.metadata) {
    const li = el('li', 'mono-meta-row');
    const icon = el('img', 'mono-meta-icon');
    icon.src = row.icon;
    icon.alt = '';
    icon.setAttribute('aria-hidden', 'true');
    li.append(icon, el('span', '', row.text));
    list.appendChild(li);
  }
  metaCol.appendChild(list);

  const cta = el('a', 'btn btn--black mono-full-btn', `Open ${ACTIVITIES.length} Activities`);
  cta.href = '#activities';
  metaCol.appendChild(cta);

  const bodyCol = el('article', 'mono-body-col');
  bodyCol.appendChild(el('h2', 'mono-subhead', COURSE.title));
  for (const para of COURSE.paragraphs) {
    bodyCol.appendChild(el('p', 'mono-copy', para));
  }

  split.append(metaCol, bodyCol);
  view.appendChild(split);
  return view;
}

export function renderActivitiesPage() {
  const view = el('div', 'page-view');
  view.appendChild(
    buildPageTitleBlock(
      `SECTION 02 · ACTIVITY ARCHIVE (${ACTIVITIES.length} ENTRIES)`,
      'Activities',
      `Complete archive of documented coursework outputs in ${COURSE.title}.`
    )
  );

  const filters = [
    { key: 'all', label: `All (${ACTIVITIES.length})` },
    { key: 'photos', label: `Photos (${ACTIVITIES.filter((a) => getActivityCategory(a) === 'photos').length})` },
    { key: 'docs', label: `Docs (${ACTIVITIES.filter((a) => getActivityCategory(a) === 'docs').length})` },
    { key: 'digital', label: `Digital (${ACTIVITIES.filter((a) => getActivityCategory(a) === 'digital').length})` },
  ];

  const toolbar = el('div', 'mono-toolbar');
  const bar = el('div', 'mono-filter-bar');
  bar.setAttribute('role', 'group');
  bar.setAttribute('aria-label', 'Filter catalog works');

  const countLabel = el('span', 'mono-meta', `${ACTIVITIES.length} / ${ACTIVITIES.length} WORKS`);
  countLabel.setAttribute('aria-live', 'polite');

  const rows = ACTIVITIES.map((act) => buildCatalogRow(act));
  const btns = [];

  function applyFilter(key) {
    let shown = 0;
    rows.forEach((r) => {
      const match = key === 'all' || r.dataset.category === key;
      r.hidden = !match;
      if (match) shown += 1;
    });
    btns.forEach((b) => {
      const active = b.dataset.filter === key;
      b.classList.toggle('is-active', active);
      b.setAttribute('aria-pressed', String(active));
    });
    countLabel.textContent = `${shown} / ${ACTIVITIES.length} WORKS`;
  }

  for (const f of filters) {
    const btn = el('button', `mono-filter-tab${f.key === 'all' ? ' is-active' : ''}`, f.label);
    btn.type = 'button';
    btn.dataset.filter = f.key;
    btn.setAttribute('aria-pressed', String(f.key === 'all'));
    btn.addEventListener('click', () => applyFilter(f.key));
    btns.push(btn);
    bar.appendChild(btn);
  }

  toolbar.append(bar, countLabel);
  view.appendChild(toolbar);

  const table = el('section', 'catalog-table');
  rows.forEach((r) => table.appendChild(r));
  view.appendChild(table);

  return view;
}

export function renderActivityDetailPage(id) {
  const index = ACTIVITIES.findIndex((a) => a.id === id);
  const activity = index >= 0 ? ACTIVITIES[index] : ACTIVITIES[0];
  const currentIdx = index >= 0 ? index : 0;

  const view = el('div', 'page-view');

  const topBar = el('div', 'detail-top-bar');
  const backLink = el('a', 'text-link', '← Back to Activities');
  backLink.href = '#activities';
  topBar.append(backLink, el('span', 'mono-meta', `ENTRY ${currentIdx + 1} OF ${ACTIVITIES.length}`));
  view.appendChild(topBar);

  view.appendChild(
    buildPageTitleBlock(
      `ACTIVITY ${activity.id} · ${activity.mediaLabel}`,
      activity.title,
      activity.subtitle
    )
  );

  const plateGrid = el('section', 'mono-plate-grid');
  const plateMedia = el('div', 'mono-plate-media');
  plateMedia.appendChild(renderActivityMedia(activity));

  const placard = el('aside', 'mono-wall-placard');
  const hasDesc = Boolean(activity.description && activity.description.trim());
  placard.append(
    el('span', 'mono-meta', hasDesc ? 'ABOUT THIS ACTIVITY' : 'SUBMISSION NOTE'),
    el(
      'p',
      'mono-copy',
      hasDesc ? activity.description : `${activity.subtitle}. Submitted via Google Drive for ${COURSE.title}.`
    )
  );

  const specs = el('dl', 'mono-spec-dl');
  const rows = [
    { k: 'FORMAT', v: activity.mediaLabel },
    ...(activity.date ? [{ k: 'DATE', v: activity.date }] : []),
    { k: 'COURSE', v: 'PCK2 · TTL 1' },
  ];
  for (const r of rows) {
    const row = el('div', 'mono-spec-row');
    row.append(el('dt', 'mono-meta', r.k), el('dd', 'mono-spec-val', r.v));
    specs.appendChild(row);
  }
  placard.appendChild(specs);

  if (activity.media?.type === 'link' && activity.media.url) {
    const launch = el('a', 'btn btn--black mono-full-btn', activity.media.buttonLabel || 'Open Web App');
    launch.href = activity.media.url;
    launch.target = '_blank';
    launch.rel = 'noopener noreferrer';
    launch.appendChild(iconExternal(15));
    placard.appendChild(launch);
  }

  plateGrid.append(plateMedia, placard);
  view.appendChild(plateGrid);

  const pager = el('nav', 'pager-row');
  pager.setAttribute('aria-label', 'Activity pagination');

  const prev = ACTIVITIES[currentIdx - 1];
  const next = ACTIVITIES[currentIdx + 1];

  if (prev) {
    const prevLink = el('a', 'btn btn--outline', `← Previous: ${prev.title}`);
    prevLink.href = `#activity/${prev.id}`;
    pager.appendChild(prevLink);
  } else {
    pager.appendChild(el('span'));
  }

  if (next) {
    const nextLink = el('a', 'btn btn--black', `Next: ${next.title} →`);
    nextLink.href = `#activity/${next.id}`;
    pager.appendChild(nextLink);
  }

  view.appendChild(pager);
  return view;
}

export function renderReflectionPage() {
  const view = el('div', 'page-view');
  view.appendChild(buildPageTitleBlock('SECTION 03 · REFLECTION', 'Reflection', 'Overall synthesis of learning and growth.'));

  const layout = el('section', 'mono-monograph-split');
  const side = el('aside', 'mono-meta-col');
  side.append(
    el('span', 'mono-meta', 'REFLECTION / 2026'),
    el('h2', 'mono-subhead', REFLECTION.title),
    el('span', 'mono-meta', PROFILE.fullName),
    el('span', 'mono-meta', PROFILE.courseSection)
  );

  const essay = el('article', 'mono-body-col');
  for (const para of REFLECTION.paragraphs) {
    essay.appendChild(el('p', 'mono-copy', para));
  }

  const signoff = el('div', 'mono-signoff');
  const actLink = el('a', 'text-link', 'Open Activities Catalog');
  actLink.href = '#activities';
  const authLink = el('a', 'btn btn--black', 'About the Author →');
  authLink.href = '#about';
  signoff.append(actLink, authLink);
  essay.appendChild(signoff);

  layout.append(side, essay);
  view.appendChild(layout);
  return view;
}

export function renderAboutPage() {
  const view = el('div', 'page-view');
  view.appendChild(buildPageTitleBlock('SECTION 04 · BIOGRAPHY & MOMENTS', 'About the Author', `${PROFILE.fullName} · ${PROFILE.courseSection}`));

  const bioSplit = el('section', 'mono-author-split');
  const photo = el('figure', 'mono-author-photo');
  const img = el('img', 'mono-author-img');
  img.src = PROFILE.avatar;
  img.alt = `${PROFILE.fullName} portrait`;
  photo.append(createProfileLeaves(), img);

  const info = el('div', 'mono-author-info');
  info.append(
    el('span', 'mono-meta', 'STUDENT PROFILE'),
    el('h2', 'mono-subhead', PROFILE.fullName),
    el('p', 'mono-copy', PROFILE.authorBio)
  );
  const cta = el('a', 'btn btn--black', 'View Activities →');
  cta.href = '#activities';
  info.appendChild(cta);

  bioSplit.append(photo, info);
  view.appendChild(bioSplit);

  if (SNAPSHOTS.length) {
    const wallSec = el('section', 'mono-section');
    const wallHead = el('div', 'mono-section-head');
    wallHead.append(el('span', 'mono-meta', 'MOMENTS // FIELD & CAMPUS'), el('span', 'mono-meta', `${SNAPSHOTS.length} PHOTOS`));
    wallSec.appendChild(wallHead);

    const wall = el('div', 'museum-wall');
    SNAPSHOTS.forEach((snap, idx) => {
      const isWide = idx % 3 === 0;
      const tile = el(
        'button',
        `wall-tile${isWide ? ' wall-tile--wide' : ''}${snap.focusRight ? ' wall-tile--focus-right' : ''}`
      );
      tile.type = 'button';
      tile.setAttribute('aria-label', `Inspect plate ${idx + 1} of ${SNAPSHOTS.length}: ${snap.alt}`);

      const sImg = el('img', 'wall-img');
      sImg.src = snap.src;
      sImg.alt = snap.alt;
      sImg.loading = 'lazy';
      tile.appendChild(sImg);

      tile.addEventListener('click', () => openLightbox(SNAPSHOTS, idx));
      wall.appendChild(tile);
    });
    wallSec.appendChild(wall);
    view.appendChild(wallSec);
  }

  return view;
}
