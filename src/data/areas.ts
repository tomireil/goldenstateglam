// Pages for the towns most clients come from. One studio, in Fair Oaks; these pages say how to get to it.
// Drive times are typical, town centre to the studio, and rounded. Routes are the main roads people use.
// Nothing here claims a location in any town but Fair Oaks.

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
  /** Last sentences of the meta description, after "Golden State Glam is ... in Fair Oaks." Keep the whole description under 160 characters. */
  metaTail?: string;
  /** One question that is only about this town. It replaces the shared "Which facial should I book first?" on the page. */
  faq?: { q: string; a: string };
}

export const areas: Area[] = [
  {
    slug: "fair-oaks",
    minutes: 3,
    name: "Fair Oaks",
    drive: "a few minutes",
    driveShort: "A few min",
    route:
      "The studio is on California Avenue in Fair Oaks, a short drive from anywhere in Fair Oaks.",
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
      "Most people come down Hazel Avenue, or take Madison Avenue or Greenback Lane west, then Fair Oaks Boulevard to the studio.",
    note: "Orangevale is right next door, so a facial fits into a lunch break or a school run.",
    alsoSlug: "clear-skin-facial",
    metaTail: "Plan it around a lunch break. Free parking.",
    faq: {
      q: "How long should I plan for a visit from Orangevale?",
      a: "Plan about 10 minutes each way, plus the facial. The New Client Signature Facial is 80 minutes, and the Signature Deep Cleanse is 90 minutes. Check the length on the booking screen before you pick a time.",
    },
  },
  {
    slug: "citrus-heights",
    minutes: 15,
    name: "Citrus Heights",
    drive: "about 10 to 15 minutes",
    driveShort: "10-15 min",
    route:
      "Head south on Sunrise Boulevard or Fair Oaks Boulevard. Both lead straight toward Fair Oaks.",
    note: "Citrus Heights borders Fair Oaks to the north, so there’s no freeway involved.",
    alsoSlug: "mens-deep-clean",
    metaTail: "No freeway needed. Free parking.",
    faq: {
      q: "Can I take Sunrise Boulevard from Citrus Heights?",
      a: "Yes. Sunrise Boulevard and Fair Oaks Boulevard both head south toward the studio. The drive is about 10 to 15 minutes, and no freeway is involved.",
    },
  },
  {
    slug: "carmichael",
    minutes: 10,
    name: "Carmichael",
    drive: "about 10 minutes",
    driveShort: "10 min",
    miles: "about 5 miles",
    route: "Take Fair Oaks Boulevard east. It runs from Carmichael straight to the studio.",
    note: "From Carmichael it’s one road most of the way.",
    alsoSlug: "mens-deep-clean",
    metaTail: "Fair Oaks Boulevard leads straight here. Free parking.",
    faq: {
      q: "Is it an easy drive from Carmichael?",
      a: "Yes. Fair Oaks Boulevard east takes you most of the way, and the drive is about 10 minutes. Parking is free when you arrive.",
    },
  },
  {
    slug: "gold-river",
    minutes: 15,
    name: "Gold River",
    drive: "about 10 to 15 minutes",
    driveShort: "10-15 min",
    route: "Take Gold Country Boulevard to Sunrise Boulevard, then turn north and cross the American River. Fair Oaks Boulevard comes up soon after.",
    note: "Gold River sits just across the river from Fair Oaks.",
    alsoSlug: "facial-sculpting-therapy",
    metaTail: "It’s just across the American River. Free parking.",
    faq: {
      q: "Do I cross the American River to get here from Gold River?",
      a: "Yes. The studio is in Fair Oaks, on the other side of the river from Gold River. Cars cross on the Sunrise Boulevard Bridge, and the drive is about 10 to 15 minutes.",
    },
  },
  {
    slug: "rancho-cordova",
    minutes: 15,
    name: "Rancho Cordova",
    drive: "about 10 to 15 minutes",
    driveShort: "10-15 min",
    miles: "about 4 miles",
    route:
      "Take Folsom Boulevard to Sunrise Boulevard, then keep heading north across the American River. Fair Oaks Boulevard is just past the river.",
    note: "Rancho Cordova is just across the river, and two main roads get you here.",
    alsoSlug: "back-reset",
    metaTail: "Take Sunrise Boulevard north. Free parking.",
    faq: {
      q: "Do I need the freeway from Rancho Cordova?",
      a: "No. Folsom Boulevard and Sunrise Boulevard are city streets, so you can skip the freeway. The drive is about 10 to 15 minutes.",
    },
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
    metaTail: "You can stay on surface streets. Free parking.",
    faq: {
      q: "Can I get here from Folsom without Highway 50?",
      a: "Yes. Take Greenback Lane or Madison Avenue west and you can stay on surface streets the whole way. The drive is about 15 minutes.",
    },
  },
  {
    slug: "granite-bay",
    minutes: 25,
    name: "Granite Bay",
    drive: "about 20 to 25 minutes",
    driveShort: "20-25 min",
    route:
      "Take Sierra College Boulevard or Auburn Folsom Road south. Sierra College becomes Hazel Avenue, which brings you down toward Fair Oaks.",
    note: "Granite Bay is the longest drive on this list, and it’s still under half an hour.",
    alsoSlug: "lift-firm-facial",
    metaTail: "Still under half an hour. Free parking.",
    faq: {
      q: "Is Granite Bay too far for a facial?",
      a: "No. It’s about 20 to 25 minutes by car, the longest drive on my list, and still under half an hour. Please keep my 24-hour cancellation notice in mind when you book.",
    },
  },
  {
    slug: "roseville",
    minutes: 25,
    name: "Roseville",
    drive: "about 20 to 25 minutes",
    driveShort: "20-25 min",
    route: "Head south on Sunrise Avenue, which becomes Sunrise Boulevard, and follow it down through Citrus Heights to Fair Oaks.",
    note: "From Roseville you can skip the freeway and stay on Sunrise most of the way.",
    alsoSlug: "sculpt-drain-facial",
    metaTail: "Follow Sunrise south. Free parking.",
    faq: {
      q: "Do I need the freeway from Roseville?",
      a: "No. Sunrise Avenue becomes Sunrise Boulevard, and it runs south through Citrus Heights to Fair Oaks. The drive is about 20 to 25 minutes.",
    },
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
    metaTail: "Take Highway 50 east. Free parking.",
    faq: {
      q: "Do I take Highway 50 from Sacramento?",
      a: "Yes. Highway 50 east is the usual way, and you leave it at Sunrise Boulevard. From downtown the drive is about 25 minutes.",
    },
  },
];

export const areaBySlug = (slug: string) => areas.find((a) => a.slug === slug)!;
