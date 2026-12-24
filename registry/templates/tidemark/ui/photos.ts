// Self-contained artwork for the template. No network requests or image hosting.
function artwork(background: string, drawing: string, view = "0 0 800 560") {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${view}" font-family="Arial,sans-serif">
    <rect width="100%" height="100%" fill="${background}"/>${drawing}</svg>`;
  return "data:image/svg+xml," + encodeURIComponent(svg);
}

function report(title: string, values: number[], accent: string) {
  return artwork("#142824", `
    <text x="106" y="139" font-size="40" font-weight="700" fill="white">${title}</text>
    <path d="M110 230H690M110 310H690M110 390H690" stroke="#426360" stroke-dasharray="6 6"/>
    ${values.map((h, i) => `<rect x="${110+i*65}" width="49" y="${445-h}" height="${h}" rx="7" fill="${accent}" opacity="${.48+i*.065}"/>`).join("")}`);
}

export const PHOTOS = {
  social: artwork("#f6a369", `
    <g fill="#442119" text-anchor="middle">
      <text x="400" y="128" font-size="28" letter-spacing="8">KILN COFFEE</text>
      <text x="400" y="242" font-family="serif" font-style="italic" font-size="92">Wake up to</text>
      <text x="400" y="330" font-family="serif" font-style="italic" font-size="92">a better brew.</text>
      <g transform="rotate(-12 400 540)">
        <path d="M278 402L531 402L556 676L257 676Z"/>
        <path d="M280 423H529" stroke="#f6a369" stroke-width="4"/>
        <text x="402" y="566" fill="#ffe8c9" font-size="90" font-weight="bold">Kiln</text>
      </g>
      <circle cx="535" cy="628" r="86" fill="#d6ff6a"/>
      <text x="535" y="643" font-size="40" font-weight="bold">−20%</text>
      <rect x="207" y="781" width="386" height="86" rx="43"/>
      <text x="400" y="836" font-size="31" fill="#fff5e7">Start a subscription</text>
    </g>`, "0 0 800 1000"),
  desk: artwork("#d7ebfd", `
    <rect x="80" y="100" width="640" height="88" rx="44" fill="white"/>
    <circle cx="136" cy="141" r="16" fill="none" stroke="#193958" stroke-width="5"/>
    <path d="M148 153l15 15" stroke="#193958" stroke-width="5"/>
    <text x="192" y="155" font-size="32">where to stay in Lisbon</text>
    <text x="102" y="287" font-size="23">marlow.example / lisbon</text>
    <text x="102" y="350" fill="#184ad2" font-size="39">A weekend in Lisbon | Marlow</text>
    <path d="M102 401H688M102 442H531" stroke="#92b6d8" stroke-width="17"/>`),
  sketch: artwork("#fdebd6", `
    <text x="95" y="202" font-family="serif" font-size="128" letter-spacing="-8">Hearth</text>
    <text x="375" y="284" font-family="serif" font-style="italic" font-size="78">&amp; Form</text>
    ${["#502b21","#b95027","#e99d68","#eacc96","#799579"].map((fill,i) =>
      `<circle cx="${146+127*i}" cy="399" r="68" fill="${fill}"/>`).join("")}`),
  office: artwork("#dcd7ff", `
    <path d="M400 148V426" stroke="#493f79" stroke-width="4" stroke-dasharray="8"/>
    ${["First order","Send brewing guide","Refill reminder"].map((label,i) =>
      `<rect x="161" y="${65+i*162}" width="478" height="100" rx="22" fill="${i===0?"#352468":"white"}"/>
      <text x="400" y="${126+i*162}" font-size="32" text-anchor="middle" fill="${i===0?"white":"#352468"}">${label}</text>`).join("")}`),
  coffee: report("Kiln Coffee", [75,95,120,105,145,173,214,225,234], "#fcb584"),
  hotel: report("Marlow Resorts", [162,180,175,192,182,181,198,212,224], "#78c4ff"),
  home: report("Hearth &amp; Form", [102,120,115,129,194,205,218,233,245], "#d7fa67"),
  city: report("Meridian Cities", [27,56,42,96,163,205,188,219,248], "#afaaff"),
};

function monogram(initials: string, color: string) {
  return artwork(color, `<text x="50" y="64" font-weight="bold" fill="white" text-anchor="middle" font-size="39">${initials}</text>`, "0 0 100 100");
}

export const PEOPLE = {
  maya: monogram("MO", "#3152aa"),
  jon: monogram("JR", "#794248"),
  priya: monogram("PN", "#22645f"),
};
