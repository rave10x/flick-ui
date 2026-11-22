// Free-to-use photos from Unsplash (https://unsplash.com/license). Swap for your own.
const u = (id: string, w = 1400) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=80`;

export const PHOTOS = {
  portrait: u("1500648767791-00dcc994a43e", 900), // friendly man, grey sweater
  tablet: u("1558655146-9f40138edfeb", 1200), // tablet with stylus
  swatches: u("1561070791-2526d30994b5", 1200), // colour swatches
  code: u("1498050108023-c5249f4df085", 1200), // desk with laptop and code
  laptop: u("1517694712202-14dd9538aa97", 1200), // laptop with code and a plant
  dark: u("1555066931-4365d14bab8c", 1200), // dark laptop showing code
};

export const PEOPLE = {
  a: u("1494790108377-be9c29b29330", 200),
  b: u("1573496359142-b8d87734a5a2", 200),
  c: u("1519085360753-af0119f7cbe7", 200),
  d: u("1472099645785-5658abf4ff4e", 200),
};
