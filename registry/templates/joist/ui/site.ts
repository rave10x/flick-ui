import { PEOPLE, PHOTOS } from "./photos";

/** Everything specific to your space lives here. Edit this file and the whole page follows. */
export const SITE = {
  name: "Joist",
  description:
    "Joist is a coworking space with hot desks, dedicated desks, private offices and bookable meeting rooms. Members get 24/7 access, fast fibre and free coffee.",
  email: "rahulwebjs@gmail.com",
  address: "42 Mill Street, floors 1 to 3",
  city: "Bristol BS1 4DJ",
  hours: "Members 24/7. Front desk 8:00 to 19:00, Monday to Friday.",
  transit: "4 minute walk from the central station. Secure bike storage on the ground floor.",
};

export const NAV = [
  { label: "Spaces", href: "#spaces" },
  { label: "Rooms", href: "#rooms" },
  { label: "Pricing", href: "#pricing" },
  { label: "Events", href: "#events" },
  { label: "Visit", href: "#visit" },
];

export const MEMBERS = [
  { name: "Ironwood", mark: "I", shape: "rounded-full" },
  { name: "Paperlane", mark: "P", shape: "rounded-lg" },
  { name: "Northgate Labs", mark: "N", shape: "rounded-full" },
  { name: "Kestrel Bikes", mark: "K", shape: "rounded-lg" },
  { name: "Fernhill", mark: "F", shape: "rounded-full" },
  { name: "Lumos Studio", mark: "L", shape: "rounded-lg" },
];

export const STATS = [
  { value: 184, suffix: "", label: "desks and offices" },
  { value: 24, suffix: "/7", label: "member access" },
  { value: 1, suffix: " Gbps", label: "symmetric fibre" },
  { value: 6, suffix: "", label: "bookable meeting rooms" },
];

/** Hero booking panel. Free = seats still open per weekday. */
export const DESK_TYPES = [
  { id: "hot", label: "Hot desk", total: 60, price: 24, unit: "day", free: [31, 22, 18, 26, 44] },
  { id: "dedicated", label: "Dedicated", total: 40, price: 329, unit: "month", free: [6, 6, 5, 6, 7] },
  { id: "office", label: "Office", total: 12, price: 890, unit: "month", free: [2, 2, 2, 2, 2] },
] as const;
export const DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri"] as const;

/** Floor plan zones. x, y, w, h are in a 800 by 520 drawing. */
export const ZONES = [
  { id: "open", name: "Open desks", x: 30, y: 30, w: 390, h: 230, img: PHOTOS.desks, seats: "60 seats", text: "Long shared tables with power, monitor arms and a locker at every seat. The social heart of the floor." },
  { id: "quiet", name: "Quiet zone", x: 440, y: 30, w: 330, h: 120, img: PHOTOS.quiet, seats: "24 seats", text: "A phone-free room for deep work. No calls, no meetings, soft acoustic panels." },
  { id: "booths", name: "Phone booths", x: 440, y: 165, w: 160, h: 95, img: PHOTOS.booths, seats: "8 booths", text: "Sound-proof booths for calls and video meetings. First come, first served." },
  { id: "offices", name: "Private offices", x: 615, y: 165, w: 155, h: 95, img: PHOTOS.offices, seats: "12 offices", text: "Lockable offices for 2 to 10 people, with your own furniture and a door sign." },
  { id: "rooms", name: "Meeting rooms", x: 30, y: 280, w: 260, h: 210, img: PHOTOS.rooms, seats: "6 rooms", text: "Rooms for 2 to 14 people with screens, whiteboards and video-call kit. Book by the hour." },
  { id: "lounge", name: "Kitchen and lounge", x: 310, y: 280, w: 300, h: 210, img: PHOTOS.lounge, seats: "Free coffee", text: "Filter coffee, tea and fruit all day, a long kitchen table and soft seating for a proper break." },
  { id: "events", name: "Event space", x: 630, y: 280, w: 140, h: 210, img: PHOTOS.events, seats: "80 people", text: "A flexible room for talks, workshops and member events. Members book it at a discount." },
];

export const ROOMS = [
  { id: "atlas", name: "Atlas", seats: 4, rate: 18 },
  { id: "birch", name: "Birch", seats: 6, rate: 24 },
  { id: "cedar", name: "Cedar", seats: 8, rate: 32 },
  { id: "boardroom", name: "Boardroom", seats: 14, rate: 55 },
];
export const HOURS = [9, 10, 11, 12, 13, 14, 15, 16, 17];

export const PLANS = {
  featured: {
    name: "Dedicated desk",
    monthly: 329,
    blurb: "Your own desk, left exactly how you like it.",
    items: ["Fixed desk and lockable drawer", "24/7 access and a mailing address", "8 hours of meeting rooms a month", "Free coffee, tea and fruit", "Guest passes for clients"],
  },
  rows: [
    { name: "Day pass", price: 24, unit: "day", blurb: "Any open desk, any day. No commitment." },
    { name: "Hot desk", price: 189, unit: "month", blurb: "Open desks whenever you need them, 24/7." },
    { name: "Private office", price: 890, unit: "month", blurb: "A lockable room for 2 to 10 people." },
  ],
};

export const EVENTS = [
  { day: "12", dow: "Mon", title: "Founders breakfast", time: "8:30 to 10:00", place: "Kitchen and lounge", text: "Coffee, pastries and honest conversation about the week ahead." },
  { day: "14", dow: "Wed", title: "Figma for developers", time: "17:30 to 19:00", place: "Event space", text: "A hands-on session on turning design files into clean components." },
  { day: "22", dow: "Thu", title: "Open studio night", time: "18:00 to 21:00", place: "Whole building", text: "Meet the other teams, see what they are building and stay for supper." },
  { day: "30", dow: "Fri", title: "Quarterly demo day", time: "16:00 to 17:30", place: "Event space", text: "Members show off what they shipped this quarter. Five minutes each." },
];

export const QUOTES = [
  { q: "I moved my whole studio in on a Monday. By Friday the neighbours were sending us clients.", name: "Amara Osei", role: "Founder, Paperlane", img: PEOPLE.amara, big: true },
  { q: "Fibre that never drops and a boardroom I can book in two clicks. Nothing else to think about.", name: "Tomas Herrera", role: "Engineering lead, Northgate Labs", img: PEOPLE.tomas, big: false },
  { q: "After years at home, the quiet zone gave me my focus back.", name: "Priya Nair", role: "Freelance illustrator", img: PEOPLE.priya, big: false },
];

export const FAQ = [
  ["Can I try it before I commit?", "Yes. Book a tour and your first day pass is on us. You can work from any open desk for the day."],
  ["Is there a long contract?", "No. Desks and offices run month to month after the first month, with 30 days notice."],
  ["Can I have visitors?", "Members get guest passes every month. Visitors sign in at the front desk and can use meeting rooms."],
  ["What about after hours?", "Members have 24/7 access with a key fob. The building is camera monitored and always staffed during the day."],
  ["Do you offer team plans?", "Yes. Teams of 2 to 10 usually take a private office. Tell us your size on the tour and we will suggest a fit."],
];
