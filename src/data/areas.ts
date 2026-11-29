// Pages for the towns most clients come from. One studio, in Fair Oaks; these pages say how to get to it.
// Drive times are typical, town centre to the studio, and rounded. Routes are the main roads people use.
// Veronika should confirm both. Nothing here claims a location in any town but Fair Oaks.

export interface Area {
  slug: string;
  /** Upper end of the drive time, for the dial and for sorting. */
  minutes: number;
  name: string;
  /** "about 15 minutes" */
  drive: string;
  /** Short form for the facts row: "15 min" */
  driveShort: string;
  miles?: string;
  /** One or two sentences on the usual way in. */
  route: string;
  /** One sentence that is only true of this town. */
  note: string;
  /** A third facial to show next to the two starting points. */
  alsoSlug: string;
  /** A journal post written for this town, if there is one. */
  post?: { slug: string; title: string };
}

export const areas: Area[] = [
  {
    slug: "fair-oaks",
    minutes: 3,
    name: "Fair Oaks",
    drive: "a few minutes",
    driveShort: "A few min",
    route:
      "The studio is on California Avenue in Fair Oaks Village, a short drive from anywhere in Fair Oaks.",
    note: "This is where the studio is, so it’s the easiest visit of all.",
    alsoSlug: "chemical-peel",
  },
  {
    slug: "orangevale",
    minutes: 10,
    name: "Orangevale",
    drive: "about 10 minutes",
    driveShort: "10 min",
    miles: "about 3 miles",
    route:
      "Most people come down Hazel Avenue, or take Madison Avenue or Greenback Lane west, then Fair Oaks Boulevard into Fair Oaks Village.",
    note: "Orangevale is right next door, so a facial fits into a lunch break or a school run.",
    alsoSlug: "clear-skin-facial",
  },
  {
    slug: "citrus-heights",
    minutes: 15,
    name: "Citrus Heights",
    drive: "about 10 to 15 minutes",
    driveShort: "10–15 min",
    route:
      "Head south on Sunrise Boulevard or Fair Oaks Boulevard. Both lead straight toward Fair Oaks Village.",
    note: "Citrus Heights borders Fair Oaks to the north, so there’s no freeway involved.",
    alsoSlug: "mens-deep-clean",
  },
  {
    slug: "carmichael",
    minutes: 10,
    name: "Carmichael",
    drive: "about 10 minutes",
    driveShort: "10 min",
    miles: "about 5 miles",
    route: "Take Fair Oaks Boulevard east. It runs from Carmichael straight into Fair Oaks Village.",
    note: "From Carmichael it’s one road most of the way.",
    alsoSlug: "mens-deep-clean",
    post: {
      slug: "mens-facial-shaving-sensitive-carmichael",
      title: "Men’s Facial for Shaving-Sensitive Skin near Carmichael",
    },
  },
  {
    slug: "gold-river",
    minutes: 15,
    name: "Gold River",
    drive: "about 10 to 15 minutes",
    driveShort: "10–15 min",
    route: "Take Sunrise Boulevard north over the American River, then turn toward Fair Oaks Village.",
    note: "Gold River sits just across the river from Fair Oaks.",
    alsoSlug: "facial-sculpting-therapy",
  },
  {
    slug: "rancho-cordova",
    minutes: 15,
    name: "Rancho Cordova",
    drive: "about 10 to 15 minutes",
    driveShort: "10–15 min",
    miles: "about 4 miles",
    route:
      "Take Sunrise Boulevard north over the American River, then turn toward Fair Oaks Village.",
    note: "Rancho Cordova is just across the river, so the drive is mostly one road.",
    alsoSlug: "back-reset",
  },
  {
    slug: "folsom",
    minutes: 15,
    name: "Folsom",
    drive: "about 15 minutes",
    driveShort: "15 min",
    miles: "about 7 miles",
    route:
      "Take Greenback Lane or Madison Avenue west, or Highway 50 to Sunrise Boulevard and head north.",
    note: "From Folsom you can stay on surface streets the whole way.",
    alsoSlug: "korean-glass-skin",
  },
  {
    slug: "granite-bay",
    minutes: 25,
    name: "Granite Bay",
    drive: "about 20 to 25 minutes",
    driveShort: "20–25 min",
    route:
      "Take Sierra College Boulevard or Auburn Folsom Road south. Sierra College becomes Hazel Avenue, which brings you down toward Fair Oaks.",
    note: "Granite Bay is the longest drive on this list, and it’s still under half an hour.",
    alsoSlug: "lift-firm-facial",
  },
  {
    slug: "roseville",
    minutes: 25,
    name: "Roseville",
    drive: "about 20 to 25 minutes",
    driveShort: "20–25 min",
    route: "Head south on Sunrise Avenue, which becomes Sunrise Boulevard, and follow it down through Citrus Heights to Fair Oaks.",
    note: "From Roseville you can skip the freeway and stay on Sunrise the whole way.",
    alsoSlug: "sculpt-drain-facial",
  },
  {
    slug: "sacramento",
    minutes: 25,
    name: "Sacramento",
    drive: "about 25 minutes from downtown",
    driveShort: "25 min",
    miles: "about 15 miles",
    route:
      "Take Highway 50 east to Sunrise Boulevard, then head north over the river to Fair Oaks.",
    note: "From East Sacramento or Arden the drive is shorter than from downtown.",
    alsoSlug: "deep-relax-sleep-ritual",
    post: {
      slug: "first-facial-from-sacramento-fair-oaks",
      title: "First Facial from Sacramento? Where to Start in Fair Oaks",
    },
  },
];

export const areaBySlug = (slug: string) => areas.find((a) => a.slug === slug)!;
