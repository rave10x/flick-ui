/** A detailed technical drawing, used as a demo image for Loupe. Built as an inline SVG so no network is needed. */
const W = 960;
const H = 600;

const grid = Array.from({ length: 49 }, (_, i) => {
  const x = i * 20;
  return `<line x1="${x}" y1="0" x2="${x}" y2="${H}" stroke="#2c4a7a" stroke-width="${i % 5 === 0 ? 1 : 0.4}"/>`;
}).join("");

const gridY = Array.from({ length: 31 }, (_, i) => {
  const y = i * 20;
  return `<line x1="0" y1="${y}" x2="${W}" y2="${y}" stroke="#2c4a7a" stroke-width="${i % 5 === 0 ? 1 : 0.4}"/>`;
}).join("");

const rings = [150, 120, 90, 60, 30]
  .map(
    (r) =>
      `<circle cx="480" cy="300" r="${r}" fill="none" stroke="#7fb0ff" stroke-width="${r === 150 ? 2 : 1}" ${r === 90 ? 'stroke-dasharray="6 4"' : ""}/>`
  )
  .join("");

const ticks = Array.from({ length: 72 }, (_, i) => {
  const a = (i * 5 * Math.PI) / 180;
  const r1 = 150;
  const r2 = i % 6 === 0 ? 172 : 162;
  return `<line x1="${480 + Math.cos(a) * r1}" y1="${300 + Math.sin(a) * r1}" x2="${480 + Math.cos(a) * r2}" y2="${300 + Math.sin(a) * r2}" stroke="#9cc4ff" stroke-width="1"/>`;
}).join("");

const labels = Array.from({ length: 12 }, (_, i) => {
  const a = (i * 30 * Math.PI) / 180;
  return `<text x="${480 + Math.cos(a) * 192}" y="${300 + Math.sin(a) * 192 + 4}" fill="#cfe0ff" font-family="monospace" font-size="11" text-anchor="middle">${i * 30}</text>`;
}).join("");

const notes = Array.from({ length: 9 }, (_, i) => {
  const y = 70 + i * 16;
  return `<text x="40" y="${y}" fill="#8fb4f0" font-family="monospace" font-size="9">REF ${String(100 + i * 7).padStart(3, "0")}  TOL +/-0.0${i + 2}  MAT AL-6061  FIN ${i * 4 + 8}</text>`;
}).join("");

const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}"><rect width="${W}" height="${H}" fill="#0c1a33"/>${grid}${gridY}${rings}${ticks}${labels}<line x1="280" y1="300" x2="680" y2="300" stroke="#7fb0ff" stroke-width="1"/><line x1="480" y1="100" x2="480" y2="500" stroke="#7fb0ff" stroke-width="1"/>${notes}<rect x="700" y="470" width="220" height="100" fill="none" stroke="#9cc4ff"/><text x="712" y="494" fill="#cfe0ff" font-family="monospace" font-size="12">ASSEMBLY 14-B</text><text x="712" y="516" fill="#8fb4f0" font-family="monospace" font-size="10">SCALE 1:2  SHEET 3 OF 9</text><text x="712" y="534" fill="#8fb4f0" font-family="monospace" font-size="10">DRAWN R.K.  CHECKED M.O.</text></svg>`;

export const BLUEPRINT_SRC = `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
