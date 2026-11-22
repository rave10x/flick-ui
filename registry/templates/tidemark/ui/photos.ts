// Free-to-use photos from Unsplash (https://unsplash.com/license). Swap for your own.
const u = (id: string, w = 1400) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=80`;

export const PHOTOS = {
  social: u("1563986768609-322da13575f3", 1600), // laptop and phone at a cafe table
  sketch: u("1432888498266-38ffec3eaf0a", 1600), // wireframe sketches with a phone
  team: u("1522071820081-009f0129c71c", 1600), // team working together on laptops
  office: u("1504384308090-c894fdcc538d", 1600), // open-plan office
  desk: u("1519389950473-47ba0277781c", 1600), // top-down desk with laptops
  coffee: u("1495474472287-4d71bcdd2085"), // latte art coffees
  hotel: u("1571896349842-33c89424de2d"), // hotel pool at dusk
  home: u("1524758631624-e2822e304c36"), // airy living room
  city: u("1477959858617-67f85cf4f1df"), // city skyline
};

export const PEOPLE = {
  maya: u("1494790108377-be9c29b29330", 300),
  jon: u("1507003211169-0a1dd7228f2d", 300),
  priya: u("1573496359142-b8d87734a5a2", 300),
  sam: u("1547425260-76bcadfb4f2c", 300),
  lena: u("1580489944761-15a19d654956", 300),
};
