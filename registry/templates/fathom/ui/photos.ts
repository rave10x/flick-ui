// Free-to-use photos from Unsplash (https://unsplash.com/license). Swap for your own.
const u = (id: string, w = 1600) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=80`;

export const PHOTOS = {
  hero: u("1454496522488-7a8e488e8606", 2200), // snowy mountain peaks
  phone: u("1501785888041-af3ef285b470", 800), // turquoise lake
  hotel: u("1571896349842-33c89424de2d"), // hotel pool at dusk
  home: u("1524758631624-e2822e304c36"), // airy living room
  cafe: u("1554118811-1e0d58224f24"), // bright cafe interior
  city: u("1477959858617-67f85cf4f1df"), // city skyline
};
