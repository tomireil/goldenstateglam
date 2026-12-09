// Book buttons that open GlossGenius with the service already chosen.
//
// GlossGenius can't be embedded in another site (its pages refuse to load in a frame), but its own
// link format takes a service token: /book?service_token=... opens the date picker for that service.
// Tokens come from the booking site's service list. If a token ever stops working, GlossGenius falls
// back to the full service list, so a stale token still lands on a page where the visitor can book.
import { site } from './site';

const tokens: Record<string, string> = {
  // services, by slug
  'new-client-signature': '1000f-8e3797a5-078c-4973-8af4-17d7bfdfe5e9',
  'signature-deep-cleanse': '1000f-00f1cb0a-1a39-4e3d-aec6-1f6bf772dc33',
  'clear-skin-facial': '1000f-a9d7e389-e808-481d-b67f-44d018e7dd3c',
  'mens-deep-clean': '1000f-7fcb1616-a024-4772-8d7c-5bb5c421b4c9',
  'korean-glass-skin': '1000f-6ff68765-56f4-4e76-a6bf-5859530abc42',
  'lift-firm-facial': '1000f-9c77ee96-91f2-4c4d-820c-d2748ee65509',
  // GlossGenius lists this one twice. This is the $110, 70-minute one.
  'lymphatic-drainage-facial-massage': '1000f-677c890e-e11a-4405-860f-e462c463e4de',
  'deep-relax-sleep-ritual': '1000f-4a4180f3-ab00-4551-8080-fc7713249fe8',
  'facial-sculpting-therapy': '1000f-965b254a-1a3d-40be-b933-6011f7ae81a0',
  'sculpt-drain-facial': '1000f-328d1852-3897-4a45-8803-7b48568f82ed',
  'back-reset': '1000f-c582b1e5-78ef-4228-97e3-5e5a5787218d',
  'chemical-peel': '1000f-168f9645-2336-4d8e-8785-e5b03b4d5845',
  'advanced-italian-skin-renewal': '1000f-74b62dfa-8393-4168-975b-317df3a43a0a',
  'exopeel-premium-skin-renewal': '1000f-50f38469-0ab7-430a-8ab6-09ca93b7d283',
  // added December 2026, once Veronika confirmed microneedling
  'microneedling': '1000f-72b16e50-682b-455e-87e0-9e09ce0e1a33',
  'exosome-therapy-microneedling': '1000f-31a4a77a-8721-4107-9276-c62a1d16b641',
  // packages, by id
  'signature-skin-refresh': '1000f-c3b4d589-3da6-4598-9866-4c4c045f1d0f',
  'signature-skin-maintenance': '1000f-37273cd3-edb9-47fe-b2af-7f9d59a77286',
};

// These five are set up on GlossGenius with an option to choose first (the peel has six, microneedling
// has three, the others have one). The date picker won't open until an option is picked, so their links open the
// option sheet for that service.
export const needsOption = new Set([
  'chemical-peel',
  'facial-sculpting-therapy',
  'sculpt-drain-facial',
  'microneedling',
  'exosome-therapy-microneedling',
]);

/** The booking service list. Used by every Book button that isn't about one service. */
export const bookingMenuUrl = `${site.bookingUrl}/services`;

/** The GlossGenius page where clients buy a gift card. */
export const giftCardsUrl = `${site.bookingUrl}/shop/gift-cards`;

/** Where a Book button should go. Pass a service slug or package id to open that service's date picker. */
export function bookUrl(key?: string): string {
  const token = key ? tokens[key] : undefined;
  if (!token) return bookingMenuUrl;
  return `${site.bookingUrl}/${needsOption.has(key!) ? 'services' : 'book'}?service_token=${token}`;
}
