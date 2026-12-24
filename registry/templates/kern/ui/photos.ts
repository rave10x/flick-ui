// Self-contained artwork for the template. No network requests or image hosting.
function artwork(background: string, drawing: string, view = "0 0 800 560") {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${view}" font-family="Arial,sans-serif">
    <rect width="100%" height="100%" fill="${background}"/>${drawing}</svg>`;
  return "data:image/svg+xml," + encodeURIComponent(svg);
}

function study(title: string, content: string) {
  return artwork("#17191c", `
    <pattern id="grid" width="20" height="20" patternUnits="userSpaceOnUse"><circle r="1.4" cx="2" cy="2" fill="#62656b"/></pattern>
    <rect width="800" height="560" fill="url(#grid)"/>
    <g fill="#f5f4ea" font-family="monospace">
      <text x="100" y="115" font-size="22" letter-spacing="4">${title}</text>
      ${content}
    </g>`);
}
export const PHOTOS = {
  dashboard: study("NORTHWIND / TRANSFER", `
    <text x="100" y="284" font-size="91">$1,260.00</text>
    <rect x="100" y="350" width="580" height="92" rx="46" fill="#ff5724"/>
    <circle cx="632" cy="396" r="37"/><text x="144" y="407" fill="#17191c" font-size="32">Sent ✓</text>`),
  code: study("FIELDNOTE / EDITOR", `
    <rect x="95" y="177" width="600" height="250" rx="24" fill="#31353c"/>
    <text x="145" y="252" font-size="38">Research log</text>
    <path d="M145 307H613M145 350H426" stroke="#999da4" stroke-width="15"/>
    <path d="M440 328v46" stroke="#ff6029" stroke-width="6"/>`),
  swatches: study("MERIDIAN / TOKENS", ["#ff5222","#ffe6c4","#989ffa","#4c77ec","#d0f37a"].map((c,i) =>
    `<rect x="${103+i*120}" y="180" width="111" height="250" rx="14" fill="${c}"/>`).join("")),
  dark: study("MOTION / RESPONSE", '<path d="M100 426Q200 18 285 242T432 254T556 256T702 258" stroke="#ff5526" stroke-width="8" fill="none"/>'),
  tablet: study("MOTION / FRAMES", Array.from({length: 9}, (_,i) =>
    `<rect x="${100+i*60}" y="${320-145*Math.sin(i*.39)}" width="92" height="92" rx="25" fill="#ff5422" opacity="${.12+i/10}"/>`).join("")),
};

function monogram(initials: string, color: string) {
  return artwork(color, `<text x="50" y="64" font-weight="bold" fill="white" text-anchor="middle" font-size="39">${initials}</text>`, "0 0 100 100");
}

export const PEOPLE = {
  a: monogram("MO", "#3152aa"),
  b: monogram("JB", "#794248"),
  c: monogram("PN", "#22645f"),
};
