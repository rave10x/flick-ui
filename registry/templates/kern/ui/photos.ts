// Free-to-use photos from Unsplash (https://unsplash.com/license). Swap for your own.
const u = (id: string, w = 1400) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=80`;

export const PHOTOS = {
  dashboard: u("1551288049-bebda4e38f71", 1600), // analytics dashboard on a monitor
  code: u("1498050108023-c5249f4df085", 1600), // desk with laptop and code
  dark: u("1555066931-4365d14bab8c", 1600), // dark laptop showing code
  tablet: u("1558655146-9f40138edfeb", 1600), // tablet with stylus
  swatches: u("1561070791-2526d30994b5", 1600), // colour swatches
  workspace: u("1519389950473-47ba0277781c", 1600), // laptops on a shared table
};

export const PEOPLE = {
  a: u("1494790108377-be9c29b29330", 200),
  b: u("1507003211169-0a1dd7228f2d", 200),
  c: u("1573496359142-b8d87734a5a2", 200),
};
