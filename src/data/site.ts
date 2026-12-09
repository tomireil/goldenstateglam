// Business facts used across the site. Change them here, not in the pages.

export const site = {
  legalName: 'Glam Glow Beauty, LLC',
  name: 'Golden State Glam',
  url: 'https://goldenstateglam.com',
  owner: 'Veronika Reil',
  ownerTitle: 'Licensed esthetician',
  bookingUrl: 'https://goldenstateglam.glossgenius.com',
  phoneDisplay: '(916) 304-3810',
  phoneHref: 'tel:+19163043810',
  smsHref: 'sms:+19163043810',
  instagramUrl: 'https://www.instagram.com/goldenstateglam_',
  instagramHandle: '@goldenstateglam_',
  tiktokUrl: 'https://www.tiktok.com/@goldenstateglam.ca',
  tiktokHandle: '@goldenstateglam.ca',
  reviewsUrl: 'https://share.google/g26GFPJJW9PTZ9sUn',
  mapsUrl:
    'https://www.google.com/maps/search/?api=1&query=7996%20California%20Ave%2C%20Suite%20A%2C%20Fair%20Oaks%2C%20CA%2095628',
  osmUrl:
    'https://www.openstreetmap.org/?mlat=38.6418981&mlon=-121.2681382#map=17/38.6418981/-121.2681382',
  osmEmbed:
    'https://www.openstreetmap.org/export/embed.html?bbox=-121.2781382%2C38.6358981%2C-121.25813819999999%2C38.6478981&layer=mapnik&marker=38.6418981%2C-121.2681382',
  street: '7996 California Ave, Suite A',
  cityLine: 'Fair Oaks, CA 95628',
  fullAddress: '7996 California Ave, Suite A, Fair Oaks, CA 95628',
  hoursShort: 'Mon, Wed, Fri and Sat, 10 AM to 6 PM',
  hoursLong: 'Monday, Wednesday, Friday and Saturday, 10 AM to 6 PM',
  rating: '5.0',
  reviewCount: 26,
  // Google Tag Manager container, from Tomislav, November 2026. It holds the Google Analytics tag below.
  // Empty the container ID and no tracking code is added to the site.
  analyticsId: 'GTM-M5XJ2D36',
  // The Google Analytics property inside that container. Click events are sent to it.
  analyticsProperty: 'G-JZPCNHVWM1',
};

export const nav = [
  { label: 'Services', href: '/services/' },
  { label: 'About', href: '/about/' },
  { label: 'FAQ', href: '/faq/' },
  { label: 'Journal', href: '/blog/' },
  { label: 'Gift cards', href: '/gift-cards/' },
  { label: 'Contact', href: '/contact/' },
];

export const hours = [
  { day: 'Monday', time: '10 AM to 6 PM' },
  { day: 'Tuesday', time: 'Closed' },
  { day: 'Wednesday', time: '10 AM to 6 PM' },
  { day: 'Thursday', time: 'Closed' },
  { day: 'Friday', time: '10 AM to 6 PM' },
  { day: 'Saturday', time: '10 AM to 6 PM' },
  { day: 'Sunday', time: 'Closed' },
];

// Surrounding towns clients visit from. Shown low on the page, on purpose.
// The towns most clients come from, besides Fair Oaks. Each has a page under /areas/.
export const cities = [
  'Citrus Heights',
  'Orangevale',
  'Carmichael',
  'Folsom',
  'Gold River',
  'Rancho Cordova',
  'Granite Bay',
  'Roseville',
  'Sacramento',
];
/** The one sentence about nearby towns. Use it everywhere so the list never differs from page to page. */
// From Veronika. Used on the About page, the homepage, the FAQ and llms.txt.
// Years as an esthetician. Change it here and it changes on every English page. The Russian and Ukrainian pages
// write it out in their own words, so update src/pages/ru.astro and src/pages/uk.astro too.
export const years = '10+';
export const experience = 'I’ve worked as an esthetician for more than 10 years, in Europe and the United States.';
// Some clients and several Google reviews call Veronika "Nicole".
export const alsoKnownAs = 'Some clients know me as Nicole, or Nikol.';
export const training = 'I trained in Italy, France, Ukraine, Dubai and the United States.';

// From Tomislav, November 2026.
export const languages = ['English', 'Russian', 'Ukrainian'];
export const languagesLine = 'I speak English, Russian and Ukrainian.';
export const payment = 'I take cash and credit cards.';

export const parking = 'Parking is free. There’s plenty on site, and street parking too.';
export const cancellation =
  'Please give me at least 24 hours’ notice to cancel or reschedule. With less notice, a 50% cancellation fee applies.';

export const visitFrom = `Clients visit from ${cities.slice(0, -1).join(', ')} and ${cities.at(-1)}.`;

// Real Google reviews, quoted as published on the live site.
// Real Google reviews, quoted exactly. "…" marks a cut. Leave `name` off when I don't have the reviewer's name.
export const reviews: { name?: string; text: string }[] = [
  {
    name: 'Hannah',
    text: 'I had an exceptional spa treatment here. Nicole did far better than what I expected of a hydration treatment. My skin was glowing, hydrated and plumped and I am definitely going back to Nicole again.',
  },
  {
    name: "Karen O'Connor",
    text: 'She genuinely cares about me and takes the time to understand my skin concerns.',
  },
  {
    name: 'Daniel M',
    text: 'The location and studio is very cozy and clean. Veronika is very professional and knowledgeable. I would highly recommend her services!',
  },
  {
    name: 'Robert Viera',
    text: 'Veronika was very attentive to my service, which left me very pleased. … Very professional, great environment. I highly recommend.',
  },
  {
    name: 'Kristina Bobylieva',
    text: 'I came in for a facial and left with such glowy skin … Also gave me a neck, face, and head massage. … Very caring, a true skin fairy!',
  },
  {
    name: 'Yuliya Muslimova',
    text: 'I was truly amazed that in just one appointment I was able to receive so many different treatments … I am so impressed by Nicole’s professionalism and the care and passion she puts into every treatment.',
  },
  {
    name: 'Anastasia Generalova',
    text: 'Hands down 5 star service. … you can tell she knows what she is doing and a master in her work.',
  },
  {
    name: 'Arina Paramonova',
    text: 'Esthetician Nikol is a sweetheart that truly cares for your skin and results. Offers so many amazing procedures and she 100% knows what she’s doing. Her office is so cozy as well. 10/10 experience, absolutely love going to her!',
  },
  {
    text: 'The space is beautiful, cozy, and has such a calming, harmonious atmosphere. … My skin looked noticeably fresher and more radiant right away.',
  },
  {
    text: 'It was very relaxing and rejuvenating, and I really enjoyed the masks and light therapy. … I left feeling refreshed.',
  },
  {
    text: 'She is a very professional, attentive, and gentle specialist. … After the treatment, my skin looked cleaner, healthier, and felt much better.',
  },
];

export const visitSteps = [
  { label: 'Consult', text: 'We start with a short consultation and a close look at your skin.' },
  { label: 'Cleanse', text: 'Cleansing and exfoliation, with extractions only when they suit your skin.' },
  { label: 'Treatment', text: 'Then a full facial built around what your skin needs that day.' },
  { label: 'Finish', text: 'We finish with hydration and SPF.' },
];
