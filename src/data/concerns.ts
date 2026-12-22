// "Which facial for my skin concern": one entry per concern, each pointing at services on the menu.
// The wording comes from each service's own "Best for" line and description in facials.ts.
// Prices and lengths are read from facials.ts on the page, so they can't drift from the menu.
// Microneedling was added in November 2026, once Veronika confirmed it.

export interface Concern {
  id: string;
  /** How the concern reads inside a question: "Which facial do you recommend for ...?" Left off the catch-all entry. */
  ask?: string;
  /** The concern in the visitor's words. */
  title: string;
  /** One or two words for the page's floating bar. Left off the catch-all entry, which has its own banner. */
  short?: string;
  /** One or two plain sentences. */
  text: string;
  /** Service slugs, best match first. */
  services: string[];
  /** Optional: turns one phrase inside text into a link on the page. The FAQ answer and its JSON-LD keep the plain text. */
  link?: { text: string; href: string };
}

export const concerns: Concern[] = [
  {
    id: 'clogged-pores',
    short: 'Clogged pores',
    ask: 'clogged pores and blackheads',
    title: 'Clogged pores and blackheads',
    text: 'The Signature Deep Cleanse is my most thorough clean. Exfoliation loosens what’s sitting in your pores, extractions clear it out, and a mask calms everything down.',
    services: ['signature-deep-cleanse'],
  },
  {
    id: 'breakouts',
    short: 'Breakouts',
    ask: 'breakouts',
    title: 'Breakouts and congested skin',
    text: 'The Clear Skin Facial is built for skin that breaks out. It’s gentler than the deep cleanse and works best as a series.',
    services: ['clear-skin-facial'],
  },
  {
    id: 'back-breakouts',
    short: 'Back',
    ask: 'breakouts on my back',
    title: 'Breakouts on your back',
    text: 'The Back Reset is a back facial: deep cleansing, extractions and a purifying mask for a spot that’s hard to reach yourself.',
    services: ['back-reset'],
  },
  {
    id: 'dull-dry',
    short: 'Dry skin',
    ask: 'dull, dry or dehydrated skin',
    title: 'Dull, dry or dehydrated skin',
    text: 'The Korean Glass Skin Facial layers hydrating serums for smooth, dewy skin. For dry or mature skin that needs moisture put back, look at Facial Sculpting Therapy.',
    services: ['korean-glass-skin', 'facial-sculpting-therapy'],
    link: { text: 'dry or mature skin', href: '/blog/dry-winter-skin-facial-fair-oaks/' },
  },
  {
    id: 'fine-lines',
    short: 'Fine lines',
    ask: 'fine lines',
    title: 'Fine lines and skin that’s lost some bounce',
    text: 'The Lift & Firm Facial pairs peptides and a firming mask with sculpting massage and LED light. No needles, no downtime.',
    services: ['lift-firm-facial'],
  },
  {
    id: 'puffiness',
    short: 'Puffiness',
    ask: 'a puffy face',
    title: 'A puffy face or facial tension',
    text: 'Two massage-led options. The Lymphatic Drainage Facial Massage is hands only. The Sculpt & Drain Facial adds gua sha tools and shoulder massage.',
    services: ['lymphatic-drainage-facial-massage', 'sculpt-drain-facial'],
    link: { text: 'massage-led', href: '/blog/lymphatic-drainage-facial-fair-oaks/' },
  },
  {
    id: 'razor-irritation',
    short: 'For men',
    ask: 'razor irritation',
    title: 'Razor irritation and men’s skin',
    text: 'The Men’s Deep Clean Facial clears clogged pores and gives extra care to the beard and shaving areas. It’s an easy first facial.',
    services: ['mens-deep-clean'],
  },
  {
    id: 'uneven-tone',
    short: 'Uneven tone',
    ask: 'uneven tone or marks left by breakouts',
    title: 'Uneven tone, dullness or marks left by breakouts',
    text: 'A Chemical Peel lifts away dull surface skin. New to peels? I always recommend a facial first: the New Client Signature Facial, or the Men’s Deep Clean Facial for men. Then the peel. For stubborn dark spots or texture, the Advanced Italian Skin Renewal and Exopeel go further.',
    services: ['chemical-peel', 'advanced-italian-skin-renewal', 'exopeel-premium-skin-renewal'],
  },
  {
    id: 'texture-scars',
    short: 'Texture',
    ask: 'rough texture, enlarged pores or fine lines',
    title: 'Rough texture, enlarged pores or fine lines',
    text: 'Microneedling is my full two-hour cosmetic session, with numbing first, for rough texture, enlarged pores and fine lines. Exosome Therapy + Microneedling is the shorter visit, for fine lines, dull or tired-looking skin and uneven texture or tone.',
    services: ['microneedling', 'exosome-therapy-microneedling'],
  },
  {
    id: 'stress',
    short: 'Stress',
    ask: 'stress',
    title: 'Stress, and trouble switching off',
    text: 'The Deep Relax & Sleep Ritual is a relaxation facial with face, scalp, neck and shoulder massage and a guided sleep meditation.',
    services: ['deep-relax-sleep-ritual'],
    link: { text: 'scalp', href: '/blog/facial-scalp-massage-citrus-heights/' },
  },
  {
    id: 'not-sure',
    title: 'Not sure what your skin needs',
    text: 'Start with the New Client Signature Facial. Men start with the Men’s Deep Clean Facial. I look closely at your skin, build the facial around what I find, and tell you what to book next.',
    services: ['new-client-signature'],
  },
];

// The same answers as short questions, for the page's FAQ and for search engines and AI assistants.
// Names, prices and lengths are read from the menu, so they can't go out of date.
import { serviceBySlug } from './facials';
import type { Faq } from './faqs';

const offer = (slug: string) => {
  const s = serviceBySlug(slug);
  return `${s.name} (${s.price}, ${s.time.replace(' min', ' minutes')})`;
};

const cost = (slug: string) => {
  const s = serviceBySlug(slug);
  return `${s.name} is ${s.price} and ${s.time.replace(' min', ' minutes')}.`;
};

export const concernFaqs: Faq[] = concerns
  .filter((c) => c.ask)
  .map((c) => ({
    q: `Which facial do you recommend for ${c.ask}?`,
    a: `${c.text} ${c.services.map(cost).join(' ')}`,
  }));

/** One line per concern for llms.txt. */
export const concernLines = (siteUrl: string) =>
  concerns
    .filter((c) => c.ask)
    .map((c) => `- ${c.title}: ${c.services.map((slug) => `${offer(slug)} ${siteUrl}/services/${slug}/`).join(' or ')}`);
