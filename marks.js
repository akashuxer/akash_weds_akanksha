/* The A+A identity: monogram, emblem and wax seal, drawn as SVG strings. */
const GOLD = '#c89b4a';
const P = (d, f, x = '') => `<path d="${d}" fill="${f}" ${x}/>`;
const S = (d, c, w, x = '') => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${x}/>`;
const C = (x, y, r, f, o = '') => `<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" ${o}/>`;
const E = (x, y, a, b, f, o = '') => `<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${f}" ${o}/>`;
const G = (x, y, s, inner, flip) => `<g transform="translate(${x} ${y}) scale(${flip ? -s : s} ${s})">${inner}</g>`;
const R = (n, f) => Array.from({ length: n }, (_, i) => f(i)).join('');
const mix = (a, b, t) => a + (b - a) * t;

/* ---------- identity ---------- */
/* Two interlaced As sharing one crossbar. Single colour, so it works at any size and in print. */
let uid = 0;
function monogram(color = 'currentColor') {
  const id = 'mg' + (++uid);
  const A = x => `<path d="M${x} 12 L${x + 3} 12 L${x + 31} 86 L${x + 21} 86 L${x - 3} 24 L${x - 25} 86 L${x - 28.5} 86 Z"/>
    <path d="M${x - 35} 86 H${x - 18} V88.6 H${x - 35}Z M${x + 15} 86 H${x + 38} V88.6 H${x + 15}Z"/>`;
  return `<svg viewBox="0 0 120 100" role="img" aria-label="Double A monogram"><defs><mask id="${id}"><rect width="120" height="100" fill="#fff"/><path d="M72 20 L47.5 90" stroke="#000" stroke-width="8.5"/></mask></defs>
  <g fill="${color}"><g mask="url(#${id})">${A(46)}</g>${A(74)}
  <path d="M27 62 Q60 50 93 62 L93 64.6 Q60 53.4 27 64.6Z"/><path d="M60 -1 L64.5 5.5 L60 12 L55.5 5.5Z"/></g></svg>`;
}
const ring = (n, r, f) => R(n, i => `<g transform="rotate(${i * 360 / n}) translate(0 ${-r})">${f(i)}</g>`);
const inlineMono = (size, color) => monogram(color).replace('<svg ', `<svg x="${-size / 2}" y="${-size * .43}" width="${size}" height="${size * .833}" `);

/* Lotus medallion built around the monogram */
function emblem(c = GOLD) {
  const petal = (r, w, h, n, off, sw) => ring(n, r, () => `<g transform="rotate(${off})"></g>` + `<path d="M0 ${h * .5} C${-w} ${h * .2} ${-w} ${-h * .25} 0 ${-h * .5} C${w} ${-h * .25} ${w} ${h * .2} 0 ${h * .5}Z" fill="none" stroke="${c}" stroke-width="${sw}"/>`);
  return `<svg viewBox="-205 -205 410 410" aria-hidden="true">
  <g transform="rotate(7.5)">${petal(160, 24, 66, 24, 0, 1)}</g>${petal(152, 24, 62, 24, 0, 1.5)}${ring(24, 152, () => S('M0 18 V-14', c, .9) + C(0, -18, 1.6, c))}
  ${ring(48, 196, i => C(0, 0, i % 2 ? 1.3 : 2.4, c))}
  <circle r="121" fill="none" stroke="${c}" stroke-width="2.2"/><circle r="115" fill="none" stroke="${c}" stroke-width=".8"/>${ring(36, 107, () => `<path d="M-9 4 A9 9 0 0 1 9 4" fill="none" stroke="${c}" stroke-width="1"/>` + C(0, 1, 1.2, c))}
  <g transform="translate(0 2)">${inlineMono(146, c)}</g></svg>`;
}
/* Wax seal for the envelope */
function seal() {
  let d = '';
  for (let i = 0; i <= 72; i++) { const a = i / 72 * Math.PI * 2, r = 92 + 3.6 * Math.sin(a * 5 + 1) + 2.6 * Math.sin(a * 9) + 1.5 * Math.cos(a * 14); d += (i ? 'L' : 'M') + (Math.cos(a) * r).toFixed(1) + ' ' + (Math.sin(a) * r).toFixed(1); }
  return `<svg viewBox="-104 -104 208 208" aria-hidden="true"><defs><radialGradient id="wax" cx=".36" cy=".3" r=".85"><stop offset="0" stop-color="#a62b3c"/><stop offset=".55" stop-color="#7c1526"/><stop offset="1" stop-color="#520a17"/></radialGradient></defs>
  ${P(d + 'Z', '#2b040b55', 'transform="translate(3 7)"')}${P(d + 'Z', 'url(#wax)')}
  ${C(0, 0, 74, '#6e1120')}<circle r="74" fill="none" stroke="#4a0812" stroke-width="3"/><path d="M-62 43 A75 75 0 0 0 62 43" fill="none" stroke="#c65564" stroke-width="2.4" opacity=".7"/>
  ${ring(36, 66, () => C(0, 0, 1.9, '#d9a25c'))}
  <g transform="translate(1.5 2.5)">${inlineMono(96, '#3f0610')}</g>${inlineMono(96, '#ecc078')}
  <path d="M-70 -42 A82 82 0 0 1 -18 -80" fill="none" stroke="#ffb9b0" stroke-width="6" stroke-linecap="round" opacity=".35"/></svg>`;
}

