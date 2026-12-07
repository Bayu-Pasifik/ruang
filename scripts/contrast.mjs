// Memeriksa kontras pasangan warna desain (WCAG 2.x).
const hex = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
const lin = (c) => ((c /= 255) <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4);
const lum = ([r, g, b]) => 0.2126 * lin(r) + 0.7152 * lin(g) + 0.0722 * lin(b);
const ratio = (a, b) => {
  const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p);
  return (x + 0.05) / (y + 0.05);
};
const mix = (fg, bg, a) => fg.map((v, i) => Math.round(v * a + bg[i] * (1 - a)));
const C = { paper: '#f1eee8', paper2: '#e7e2d9', ink: '#1b1a18', ink2: '#5c5850', line: '#c9c3b7', clay: '#a64a24', night: '#14130f' };
const rgb = Object.fromEntries(Object.entries(C).map(([k, v]) => [k, hex(v)]));
const pairs = [
  ['ink / paper', rgb.ink, rgb.paper, 4.5],
  ['ink-2 / paper', rgb.ink2, rgb.paper, 4.5],
  ['ink-2 / paper-2', rgb.ink2, rgb.paper2, 4.5],
  ['clay / paper (teks kecil)', rgb.clay, rgb.paper, 4.5],
  ['clay / paper (teks besar)', rgb.clay, rgb.paper, 3],
  ['paper / night', rgb.paper, rgb.night, 4.5],
  ['paper 60% / night', mix(rgb.paper, rgb.night, 0.6), rgb.night, 4.5],
  ['clay / night (teks besar saja)', rgb.clay, rgb.night, 3],
  ['line / paper (garis dekoratif)', rgb.line, rgb.paper, 1.4],
  ['ink / paper-2', rgb.ink, rgb.paper2, 4.5],
];
// Mode gelap
const D = { paper: '#14130f', paper2: '#1d1b17', ink: '#f1eee8', ink2: '#a8a398', clay: '#d9794e', night: '#0a0a08' };
const d = Object.fromEntries(Object.entries(D).map(([k, v]) => [k, hex(v)]));
pairs.push(
  ['[gelap] ink / paper', d.ink, d.paper, 4.5],
  ['[gelap] ink-2 / paper', d.ink2, d.paper, 4.5],
  ['[gelap] ink-2 / paper-2', d.ink2, d.paper2, 4.5],
  ['[gelap] clay / paper (teks kecil)', d.clay, d.paper, 4.5],
  ['[gelap] clay / paper-2', d.clay, d.paper2, 4.5],
);
let bad = 0;
for (const [name, a, b, min] of pairs) {
  const r = ratio(a, b);
  const ok = r >= min;
  if (!ok) bad++;
  console.log(`${ok ? 'OK  ' : 'GAGAL'} ${r.toFixed(2)}:1 (min ${min}) ${name}`);
}
process.exit(bad ? 1 : 0);
