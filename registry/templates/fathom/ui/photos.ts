// Self-contained artwork for the template. No network requests or image hosting.
function artwork(background: string, drawing: string, view = "0 0 800 560") {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${view}" font-family="Arial,sans-serif">
    <rect width="100%" height="100%" fill="${background}"/>${drawing}</svg>`;
  return "data:image/svg+xml," + encodeURIComponent(svg);
}

function site(paper: string, ink: string, name: string, drawing: string) {
  return artwork(paper, `
    <g fill="${ink}">
      <text x="74" y="98" font-size="24" font-weight="bold">${name}</text>
      <path d="M666 77h60m-60 15h60M74 125H726" stroke="${ink}" stroke-width="3"/>
      ${drawing}
    </g>`);
}

export const PHOTOS = {
  phone: artwork("#132a79", Array.from({length: 34}, (_, i) =>
    `<circle cx="400" cy="480" r="${i*12}" stroke="#53b6ff" fill="none" stroke-width="4"/>`).join("")),
  hotel: site("#ffdb9a", "#123c49", "Marlow Resorts", `
    <circle cx="400" cy="298" r="131" fill="#f56535"/>
    <path d="M0 340Q180 215 400 340T800 340V560H0Z"/>
    <text x="400" y="447" text-anchor="middle" font-size="66" font-family="serif" fill="#ffe0ad">Stay by the sea</text>`),
  home: site("#332822", "#f1d6b0", "Hearth &amp; Form", `
    <path d="M245 355V241q0-73 75-73h160q75 0 75 73v114Z"/>
    <rect x="182" y="305" width="436" height="115" rx="44" fill="#d77c4d"/>
    <path d="M230 420v61m340-61v61" stroke="#f1d6b0" stroke-width="18"/>`),
  cafe: site("#ff6941", "#451915", "Daybreak Café", `
    <circle cx="552" cy="285" r="74" stroke="#fff1d7" stroke-width="34" fill="none"/>
    <path d="M220 192h330v140q0 125-165 125T220 332Z" fill="#fff1d7"/>
    <text x="385" y="337" text-anchor="middle" font-family="serif" font-style="italic" font-size="55">Daybreak</text>`),
  city: site("#c8c7ff", "#241959", "Meridian Cities", `
    <text x="68" y="237" font-size="107" letter-spacing="-7">Chicago</text>
    <path d="M0 560V410h115V310h91v60h80v-87h80v180h80v-95h87V232h35v-50h10v50h35v192h80v-80h80v110h27v106Z"/>`),
};
