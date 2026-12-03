// Sign drawings for the marketing pages, made at build time from the sketcher's own drawing
// language (src/js/builder/draw.js): ink outlines, flat paint, routed lettering with its cast
// shadow, coursed stone, a hatched grade line and architect's dimension ticks. They read as the
// proof a customer is sent, not as a picture of a place. Pure: no clock, no randomness.
import { geometry, monument, grade, lineWidthEm, ftIn, COLOR } from '../../src/js/builder/draw.js';

const n = (v) => { const r = Math.round(v * 100) / 100; return Object.is(r, -0) ? '0' : String(r); };
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const NSS = 'vector-effect="non-scaling-stroke"';
const stroke = (c, w) => `stroke="${c}" stroke-width="${w}" ${NSS}`;
const SAMPLE = ['Alder Creek'];

// A state's geometry, moved so the drawing is centred on x = cx.
function placed(state, config, cx = 0) {
  const g0 = geometry(state, config, 0);
  return geometry(state, config, cx - (g0.visLeft + g0.visRight) / 2);
}

function svg(box, body, { label = '', cls = 'proof-svg' } = {}) {
  const a11y = label ? `role="img" aria-label="${esc(label)}"` : 'aria-hidden="true" focusable="false"';
  return `<svg xmlns="http://www.w3.org/2000/svg" class="${cls}" viewBox="${n(box.x0)} ${n(box.y0)} ${n(box.x1 - box.x0)} ${n(box.y1 - box.y0)}" ${a11y}>${body}</svg>`;
}

// A frame around drawings up to halfW either side of x = 0 and maxH tall, padded to an aspect.
function frameFor(halfW, maxH, aspect, pad = 0.14) {
  const m = halfW * pad;
  let x0 = -halfW - m, x1 = halfW + m, y0 = -maxH - m * 0.9;
  const step = (x1 - x0) / 26;
  const y1 = step * 0.34 * 1.5 + 0.6;
  const w = x1 - x0, h = y1 - y0;
  if (w / h > aspect) y0 -= w / aspect - h;
  else { const extra = (h * aspect - w) / 2; x0 -= extra; x1 += extra; }
  return { x0, x1, y0, y1 };
}

// The same sign drawn several ways, every drawing in one frame and at one scale.
export function sameSignWays(config, defaults, ways, { aspect = 1.6 } = {}) {
  const states = ways.map((o) => ({ ...defaults, size: '72x42', lines: SAMPLE, lettering: 'routed', ...o }));
  const geos = states.map((s) => placed(s, config));
  const halfW = Math.max(...geos.map((g) => Math.max(-g.visLeft, g.visRight)));
  const maxH = Math.max(...geos.map((g) => -g.top));
  const box = frameFor(halfW, maxH, aspect);
  return states.map((s, i) => (label) => svg(box,
    monument(geos[i], s, config, { simple: false, uid: `way${i}` }) + grade(box.x0, box.x1), { label }));
}

// An architect's scale figure, six feet tall, standing at x with feet on grade.
function figure(x, fs) {
  const body = `M${n(x - 8.4)} -35V-53.6Q${n(x - 8.4)} -59.4 ${n(x - 2.8)} -59.4H${n(x + 2.8)}Q${n(x + 8.4)} -59.4 ${n(x + 8.4)} -53.6V-35Z`;
  const fill = `fill="${COLOR.paper}" ${stroke(COLOR.inkSoft, 1)}`;
  return `<g class="scale-figure">` +
    `<rect x="${n(x - 6.2)}" y="-38" width="5.4" height="38" rx="1" ${fill}/>` +
    `<rect x="${n(x + 0.8)}" y="-38" width="5.4" height="38" rx="1" ${fill}/>` +
    `<path d="${body}" ${fill}/>` +
    `<circle cx="${n(x)}" cy="-66.6" r="5.2" ${fill}/>` +
    `<text class="dim dims" x="${n(x)}" y="${n(-72 - fs * 0.9)}" font-size="${n(fs)}" text-anchor="middle">6 ft</text>` +
    `</g>`;
}

// One dimension line from a to b along one axis, the figure set in a gap at its middle.
function dimLine(axis, a, b, at, text, fs) {
  const ink = `fill="none" ${stroke(COLOR.inkSoft, 1)}`, tick = `fill="none" ${stroke(COLOR.inkSoft, 1.75)}`;
  const t = fs * 0.42, mid = (a + b) / 2;
  if (axis === 'x') {
    const gap = Math.max(fs * 0.36 * text.length, fs * 1.6);
    return `<path d="M${n(a)} ${n(at - fs * 0.9)}V${n(at + fs * 0.9)}M${n(b)} ${n(at - fs * 0.9)}V${n(at + fs * 0.9)}M${n(a)} ${n(at)}H${n(mid - gap)}M${n(mid + gap)} ${n(at)}H${n(b)}" ${ink}/>` +
      `<path d="M${n(a - t)} ${n(at + t)}l${n(2 * t)} ${n(-2 * t)}M${n(b - t)} ${n(at + t)}l${n(2 * t)} ${n(-2 * t)}" ${tick}/>` +
      `<text class="dim" x="${n(mid)}" y="${n(at + fs * 0.36)}" font-size="${n(fs)}" text-anchor="middle">${esc(text)}</text>`;
  }
  const gap = fs * 1.1;
  return `<path d="M${n(at - fs * 0.9)} ${n(a)}H${n(at + fs * 0.9)}M${n(at - fs * 0.9)} ${n(b)}H${n(at + fs * 0.9)}M${n(at)} ${n(a)}V${n(mid - gap)}M${n(at)} ${n(mid + gap)}V${n(b)}" ${ink}/>` +
    `<path d="M${n(at - t)} ${n(a + t)}l${n(2 * t)} ${n(-2 * t)}M${n(at - t)} ${n(b + t)}l${n(2 * t)} ${n(-2 * t)}" ${tick}/>` +
    `<text class="dim" x="${n(at + fs * 0.7)}" y="${n(mid + fs * 0.36)}" font-size="${n(fs)}">${esc(text)}</text>`;
}

// Every standard size in one frame at one scale, each beside the six-foot figure, with the face
// dimensioned. Returns one drawing per size.
export function sizeProofs(config, defaults, label) {
  const sizes = config.pricing.sizes;
  const stateOf = (id) => ({ ...defaults, size: id, lines: SAMPLE, lettering: 'routed', pillars: 'none', base: 'stone', shape: 'arch' });
  const gap = 26, figX = 0;
  const geos = sizes.map((s) => { const g0 = geometry(stateOf(s.id), config, 0); return geometry(stateOf(s.id), config, figX + 10 + gap - g0.visLeft); });
  const maxRight = Math.max(...geos.map((g) => g.visRight));
  const maxH = Math.max(...geos.map((g) => -g.top), 72);
  const W = maxRight + 24;
  const fs = W * 0.03;
  const box = { x0: figX - 14, x1: maxRight + fs * 6, y0: -maxH - fs * 4.4 };
  box.y1 = ((box.x1 - box.x0) / 26) * 0.34 * 1.5 + 0.6;
  return sizes.map((s, i) => {
    const g = geos[i], st = stateOf(s.id);
    const dims = `<g class="dims">` +
      dimLine('x', g.x, g.x + g.w, g.top - fs * 2.2, ftIn(g.w), fs) +
      dimLine('y', g.T, g.T + g.h, g.visRight + fs * 1.6, ftIn(g.h), fs) + `</g>`;
    return svg(box, figure(figX, fs) + monument(g, st, config, { simple: false, uid: `z${i}` }) + dims + grade(box.x0, box.x1), { label: label(s) });
  });
}

// A face lit from inside: a pale face that gives off a warm light, dark lettering, a dark frame.
export function litProof(config, defaults, label) {
  const cfg = { ...config, paints: [...config.paints, { id: 'lamp', hex: '#FFF4D2' }] };
  const st = { ...defaults, size: '72x42', shape: 'arch', base: 'stone', pillars: 'none', lines: SAMPLE, lettering: 'routed', field: 'lamp', raised: 'navy' };
  const g = placed(st, cfg);
  const box = frameFor(Math.max(-g.visLeft, g.visRight), -g.top, 4 / 3, 0.3);
  const cy = g.T + g.h / 2 - g.rise / 2;
  const glow = `<defs><radialGradient id="lit-glow"><stop offset="0" class="lit-glow-0"/><stop offset="1" class="lit-glow-1"/></radialGradient></defs>` +
    `<ellipse cx="${n(g.x + g.w / 2)}" cy="${n(cy)}" rx="${n(g.w * 0.86)}" ry="${n(g.h * 1.15)}" fill="url(#lit-glow)"/>`;
  return svg(box, glow + monument(g, st, cfg, { simple: false, uid: 'lit' }) + grade(box.x0, box.x1), { label });
}

// A name panel over a message board whose lit dots spell a message that drifts across it.
export function ledProof(config, defaults, label, messages) {
  const cfg = { ...config, pricing: { ...config.pricing, sizes: [{ id: 'led', face_w: 72, face_h: 30, base_h: 30 }] } };
  const st = { ...defaults, size: 'led', shape: 'arch', base: 'plain', pillars: 'none', lines: SAMPLE, lettering: 'routed' };
  const g = placed(st, cfg);
  const box = frameFor(Math.max(-g.visLeft, g.visRight), -g.top, 4 / 3, 0.3);
  // the screen sits in the base
  const sx = g.x + 2, sw = g.w - 4, sy = -g.baseH + 5, sh = g.baseH - 10;
  const fs = sh * 0.56, gapEm = 2.2;
  const line = messages.join('   ');
  const span = (lineWidthEm(line, true) + gapEm) * fs;
  const copy = (k) => `<text x="${n(sx + 3 + k * span)}" y="${n(sy + sh / 2 + fs * 0.36)}" font-size="${n(fs)}">${esc(line)}</text>`;
  const screen = `<defs><clipPath id="led-clip"><rect x="${n(sx)}" y="${n(sy)}" width="${n(sw)}" height="${n(sh)}"/></clipPath>` +
    `<pattern id="led-dots" width="0.9" height="0.9" patternUnits="userSpaceOnUse"><circle cx="0.45" cy="0.45" r="0.34" class="led-dot"/></pattern></defs>` +
    `<rect x="${n(sx)}" y="${n(sy)}" width="${n(sw)}" height="${n(sh)}" class="led-screen" ${stroke(COLOR.ink, 1.25)}/>` +
    `<g clip-path="url(#led-clip)"><g class="led-msg" data-strip><rect x="${n(sx + 3)}" y="${n(sy)}" width="${n(span * 2)}" height="1" fill="none"/>` +
    `<g class="led-type" fill="url(#led-dots)">${copy(0)}${copy(1)}</g></g></g>`;
  return svg(box, monument(g, st, cfg, { simple: false, uid: 'led' }) + screen + grade(box.x0, box.x1), { label });
}
