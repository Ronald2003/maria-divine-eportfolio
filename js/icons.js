const SVG_NS = 'http://www.w3.org/2000/svg';

function buildSvg(paths, size = 18) {
  const svg = document.createElementNS(SVG_NS, 'svg');
  svg.setAttribute('width', String(size));
  svg.setAttribute('height', String(size));
  svg.setAttribute('viewBox', '0 0 24 24');
  svg.setAttribute('fill', 'none');
  svg.setAttribute('stroke', 'currentColor');
  svg.setAttribute('stroke-width', '2');
  svg.setAttribute('stroke-linecap', 'round');
  svg.setAttribute('stroke-linejoin', 'round');
  svg.setAttribute('aria-hidden', 'true');

  for (const def of paths) {
    const el = document.createElementNS(SVG_NS, def.tag);
    for (const [k, v] of Object.entries(def.attrs)) {
      el.setAttribute(k, v);
    }
    svg.appendChild(el);
  }
  return svg;
}

export function iconArrowLeft(size = 18) {
  return buildSvg([{ tag: 'polyline', attrs: { points: '15 18 9 12 15 6' } }], size);
}

export function iconArrowRight(size = 18) {
  return buildSvg([{ tag: 'polyline', attrs: { points: '9 18 15 12 9 6' } }], size);
}

export function iconClose(size = 20) {
  return buildSvg(
    [
      { tag: 'line', attrs: { x1: '18', y1: '6', x2: '6', y2: '18' } },
      { tag: 'line', attrs: { x1: '6', y1: '6', x2: '18', y2: '18' } },
    ],
    size
  );
}

export function iconExternal(size = 17) {
  return buildSvg(
    [
      { tag: 'path', attrs: { d: 'M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6' } },
      { tag: 'polyline', attrs: { points: '15 3 21 3 21 9' } },
      { tag: 'line', attrs: { x1: '10', y1: '14', x2: '21', y2: '3' } },
    ],
    size
  );
}

export function iconDownload(size = 17) {
  return buildSvg(
    [
      { tag: 'path', attrs: { d: 'M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4' } },
      { tag: 'polyline', attrs: { points: '7 10 12 15 17 10' } },
      { tag: 'line', attrs: { x1: '12', y1: '15', x2: '12', y2: '3' } },
    ],
    size
  );
}

export function iconPlay(size = 13) {
  return buildSvg(
    [{ tag: 'polygon', attrs: { points: '6 3 20 12 6 21 6 3', fill: 'currentColor', stroke: 'none' } }],
    size
  );
}

export function iconPause(size = 13) {
  return buildSvg(
    [
      { tag: 'rect', attrs: { x: '6', y: '4', width: '4', height: '16', fill: 'currentColor', stroke: 'none' } },
      { tag: 'rect', attrs: { x: '14', y: '4', width: '4', height: '16', fill: 'currentColor', stroke: 'none' } },
    ],
    size
  );
}
