// Free-to-use photos from Unsplash (https://unsplash.com/license). Swap for your own.
const u = (id: string, w = 1400) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=80`;

export const PHOTOS = {
  hero: u("1527192491265-7e15c55b1ed2", 1600), // long shared desks under string lights
  desks: u("1519389950473-47ba0277781c", 1200), // laptops on a shared table
  quiet: u("1604328698692-f76ea9498e76", 1200), // bright lounge with plants
  booths: u("1497366216548-37526070297c", 1200), // glass-walled corridor
  rooms: u("1462826303086-329426d1aef5", 1200), // boardroom with a window wall
  lounge: u("1524758631624-e2822e304c36", 1200), // lounge chairs and a floor lamp
  events: u("1556761175-5973dc0f32e7", 1200), // talk with an audience
  offices: u("1497366811353-6870744d04b2", 1200), // meeting table by big windows
  coffee: u("1495474472287-4d71bcdd2085", 1200), // two coffees
  play: u("1572025442646-866d16c84a54", 1200), // colourful break area with a ping-pong table
  team: u("1521737604893-d14cc237f11d", 1200), // team around a table
};

const p = (id: string) => u(id, 240);
export const PEOPLE = {
  amara: p("1494790108377-be9c29b29330"),
  tomas: p("1507003211169-0a1dd7228f2d"),
  priya: p("1573496359142-b8d87734a5a2"),
  daniel: p("1500648767791-00dcc994a43e"),
  lena: p("1580489944761-15a19d654956"),
};
