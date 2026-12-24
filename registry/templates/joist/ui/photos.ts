// Self-contained artwork for the template. No network requests or image hosting.
function artwork(background: string, drawing: string, view = "0 0 800 560") {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${view}" font-family="Arial,sans-serif">
    <rect width="100%" height="100%" fill="${background}"/>${drawing}</svg>`;
  return "data:image/svg+xml," + encodeURIComponent(svg);
}

// An axonometric room, assembled from the same modular furniture as the plan.
function room(kind: string, furniture: [number, number, number, number, number, string][]) {
  function box(x: number, y: number, w: number, d: number, h: number, color: string) {
    return `<g transform="translate(${400+x-y-d} ${145+(x+y+d)*.5})" fill="${color}">
      <path d="M0 0l${w} ${w/2}v-${h}l-${w} -${w/2}Z"/>
      <path d="M0 0l${d} -${d/2}v-${h}l-${d} ${d/2}Z"/>
      <path d="M0 0l${d} -${d/2}v-${h}l-${d} ${d/2}Z" fill="#000" opacity=".22" stroke="none"/>
      <path d="M0 -${h}l${w} ${w/2}l${d} -${d/2}l-${w} -${w/2}Z"/>
    </g>`;
  }
  return artwork("#ffe1a4", `
    <g stroke="#2d251a" stroke-width="2.6" stroke-linejoin="round">
      <path d="M90 306L400 151L710 306L400 461Z" fill="#d89a36" stroke="none"/>
      <path d="M90 300L400 145L710 300L400 455Z" fill="#fff8df"/>
      <path d="M90 300V170L400 15V145Z" fill="#f8a92d"/>
      <path d="M710 300V170L400 15V145Z" fill="#fff8df"/>
      <path d="M452 64l195 98v85l-195-98Z" fill="#90cff6"/>
      <path d="M517 97v84m65-52v85"/>
      ${furniture.map(args => box(...args)).join("")}
    </g>
    <text x="400" y="520" text-anchor="middle" font-family="monospace" font-size="21" letter-spacing="4">${kind}</text>`);
}

const oak = "#ffbf28";
const ink = "#525054";
const green = "#86be92";
const seats: [number, number, number, number, number, string][] = [40,120,200].map(x => [x,110,43,43,43,ink]);

export const PHOTOS = {
  desks: room("OPEN STUDIO", [[240,35,30,205,42,ink], [180,50,71,224,56,oak], ...seats, [65,45,62,220,54,oak]]),
  quiet: room("QUIET ZONE", [[200,55,44,44,50,green],[100,80,42,42,49,ink],[75,123,140,65,60,oak]]),
  booths: room("CALL BOOTHS", [35,128,221].map(y => [150,y,82,74,132,green])),
  offices: room("PRIVATE OFFICE", [[245,54,31,178,89,green],[104,70,42,42,52,ink],[70,125,150,65,63,oak]]),
  rooms: room("MEETING ROOM", [...seats,[40,125,220,86,59,oak],...[50,125,200].map((x): typeof seats[number] => [x,236,41,41,43,ink])]),
  lounge: room("LOUNGE", [[245,50,33,212,65,green],[180,50,65,212,42,green],[80,107,64,95,32,oak]]),
  events: room("EVENT HALL", [[245,40,45,220,25,ink], ...seats, ...seats.map(([x]): typeof seats[number] => [x,190,43,43,43,oak])]),
  coffee: artwork("#ffbf28", `<circle cx="400" cy="280" r="211" fill="#fffce5"/>
    <path d="M514 280h90" stroke="#231f18" stroke-width="50" stroke-linecap="round"/>
    <circle cx="400" cy="280" r="152" fill="#713825" stroke="#231f18" stroke-width="10"/>
    <path d="M400 370C141 180 383 160 400 239C417 160 659 180 400 370" fill="#ffdf9c"/>`),
  play: artwork("#8ac49e", `<path d="M100 90H700V470H100ZM100 280H700M400 90V470" stroke="white" stroke-width="9" fill="none"/>
    <path d="M272 312L204 399" stroke="#252421" stroke-width="36"/>
    <circle cx="301" cy="267" r="90" fill="#ff5940" stroke="#252421" stroke-width="8"/>
    <circle cx="538" cy="162" r="28" fill="white"/>`),
};

function monogram(initials: string, color: string) {
  return artwork(color, `<text x="50" y="64" font-weight="bold" fill="white" text-anchor="middle" font-size="39">${initials}</text>`, "0 0 100 100");
}

export const PEOPLE = {
  amara: monogram("AO", "#3152aa"),
  tomas: monogram("TH", "#794248"),
  priya: monogram("PN", "#22645f"),
};
