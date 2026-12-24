// Self-contained artwork for the template. No network requests or image hosting.
function artwork(background: string, drawing: string, view = "0 0 800 560") {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${view}" font-family="Arial,sans-serif">
    <rect width="100%" height="100%" fill="${background}"/>${drawing}</svg>`;
  return "data:image/svg+xml," + encodeURIComponent(svg);
}

export const PHOTOS = {
  tablet: artwork("#15234f", `
    <circle cx="670" cy="460" r="380" fill="#3258fe"/>
    <g transform="rotate(-12 400 280)">
      <rect x="132" y="116" width="540" height="330" rx="28" fill="#080e27" opacity=".32"/>
      <rect x="130" y="98" width="540" height="330" rx="28" fill="#b7f3fc"/>
      <text x="170" y="168" font-size="32" font-weight="bold">↗ Northwind</text>
      <rect x="175" y="222" width="66" height="50" rx="10" fill="#d8aa60"/>
      <path d="M175 247h66m-45-25v50m24-50v50" stroke="#705222"/>
      <text x="170" y="375" font-size="30" letter-spacing="5">••••  8134</text>
      <circle cx="545" cy="340" r="50" fill="#2450fb"/><circle cx="589" cy="340" r="50" fill="#ff6839"/>
    </g>`),
  code: artwork("#336458", `
    <rect x="135" y="76" width="530" height="425" rx="16" fill="#173b30"/>
    <rect x="135" y="60" width="530" height="425" rx="16" fill="#faf7e6"/>
    <text x="191" y="142" font-size="40" font-family="serif">Fieldnote</text>
    <text x="191" y="190" font-size="17" letter-spacing="3">EXPEDITION  /  018</text>
    <path d="M190 370l80-110 60 60 110-99 150 149Z" fill="#c2cfa6"/>
    <path d="M190 370l149-60 89 35 80-45 82 70Z" fill="#28594e"/>
    <text x="191" y="432" font-size="20">✓ Saved offline</text>`),
  swatches: artwork("#efe4ce", `
    <path d="M140 450V120l180 180 180-180v330H390V305l-70 80-70-80v145Z" fill="#20241c"/>
    <path d="M530 120h120v330H530z" fill="#d84221"/>`),
  dark: artwork("#171526", `
    <text x="116" y="142" fill="white" font-size="38">Orbit  /  Sessions</text>
    ${[4,7,5,9,12,6,8,13,11,16,15,19].map((v,i) => `<rect x="${120+i*47}" y="${442-v*14}" width="32" rx="8" height="${v*14}" fill="${i===11?"#c5ff77":"#9079ff"}"/>`).join("")}`),
  laptop: artwork("#facbbb", `
    <path d="M335 95h130v70c0 81 123 77 123 188q0 74-77 112H289q-77-38-77-112c0-111 123-107 123-188Z" fill="#a94323"/>
    <text x="400" y="363" text-anchor="middle" fill="#ffe5be" font-family="serif" font-size="64">Kiln &amp; Co</text>`),
};

function monogram(initials: string, color: string) {
  return artwork(color, `<text x="50" y="64" font-weight="bold" fill="white" text-anchor="middle" font-size="39">${initials}</text>`, "0 0 100 100");
}

export const PEOPLE = {
  a: monogram("MO", "#3152aa"),
  b: monogram("PN", "#794248"),
  c: monogram("DR", "#22645f"),
  d: monogram("JB", "#5e437f"),
};
