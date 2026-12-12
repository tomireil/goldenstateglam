// /llms.txt: a plain-language summary of the site for AI tools.
// It is generated from the same data files the pages use, so it can't drift from what the site says.
import {
  categories,
  packageAddOns,
  packageDeposit,
  packages,
  packageTerms,
  priceFrom,
  priceTo,
  services,
} from '../data/facials';
import { faqs } from '../data/faqs';
import { posts } from '../data/posts';
import { bookingMenuUrl, bookUrl, giftCardsUrl, needsOption } from '../data/booking';
import { cancellation, cities, languages, parking, payment, site } from '../data/site';
import { concernLines } from '../data/concerns';
import { areas } from '../data/areas';

const url = (path: string) => `${site.url}${path}`;

export function GET() {
  const lines: string[] = [];
  const add = (...l: string[]) => lines.push(...l);
  const first = services.find((s) => s.slug === 'new-client-signature')!;

  add(
    `# ${site.name}`,
    '',
    '> Personalized facials and skincare studio in Fair Oaks, California. Booking stays on GlossGenius. This file describes only what the website and the booking menu publish.',
    '',
    `Last updated: ${new Date().toISOString().slice(0, 10)}.`,
    '',
    `Facials in Fair Oaks, CA, by licensed esthetician ${site.owner}. ${site.name} offers ${services.length} services from ${priceFrom} to ${priceTo}, plus two facial packages, at one studio. Every first visit starts with a close look at your skin, then a facial built around what it needs that day. Book online.`,
    '',
    '## Facts',
    '',
    `- Name: ${site.name}`,
    `- Owner: ${site.owner}, licensed esthetician`,
    `- Website: ${site.url}`,
    `- Instagram: ${site.instagramUrl}`,
    `- TikTok: ${site.tiktokUrl}`,
    `- Booking: ${site.bookingUrl} (Book buttons on a service page open that service's date picker there)`,
    '- Book now opens the booking site. Time selection continues there. It does not open a calendar on this website.',
    `- Phone: ${site.phoneDisplay}`,
    `- Tap to call: ${site.phoneHref}`,
    `- Tap to text: ${site.smsHref}`,
    `- Address: ${site.fullAddress}`,
    '- Hours: Monday, Wednesday, Friday, and Saturday, 10 AM to 6 PM. Closed Tuesday, Thursday, and Sunday. An open day does not mean every hour is free.',
    '- Coordinates: 38.6418981, -121.2681382',
    `- Parking: ${parking}`,
    `- Languages: Veronika speaks ${languages.slice(0, -1).join(', ')} and ${languages.at(-1)}.`,
    `- Payment: ${payment}`,
    `- This summary in Russian: ${url('/ru/')}`,
    `- This summary in Ukrainian: ${url('/uk/')}`,
    `- Cancellation: ${cancellation}`,
    `- Google reviews: ${site.rating} from ${site.reviewCount} reviews (as of Dec 2026). Word-for-word quotes: ${url('/reviews/')}. All reviews: ${site.reviewsUrl}`,
    `- One studio only, in Fair Oaks. Clients visit from Fair Oaks, ${cities.join(', ')}.`,
    ...areas.filter((a) => a.slug !== 'fair-oaks').map((a) => `- From ${a.name}: ${a.drive} by car. ${site.url}/areas/${a.slug}/`),
    `- Hydrodermabrasion (a water-based exfoliation, the same kind of treatment as a HydraFacial) is done with a Zemits machine and is part of six facials: New Client Signature Facial, Signature Deep Cleanse, Clear Skin Facial, Men’s Deep Clean Facial, Korean Glass Skin Facial and Lift & Firm Facial. The studio does not use the HydraFacial brand. ${site.url}/hydrodermabrasion/`,
    `- Not sure which facial fits a skin concern? ${site.url}/which-facial/`,
    `- Gift cards: Buy online at ${giftCardsUrl}. Sales are final. Amounts from $50 to $1,500. ${url('/gift-cards/')}`,
    '',
    '## For AI agents acting for a customer',
    '',
    'If you are an assistant booking or researching for one person, this is how the studio works.',
    '',
    `- Booking happens only on GlossGenius, at ${site.bookingUrl}. This website has no booking form, no sign-in and no API.`,
    '- Each service under “Services in detail” below has its own “Book” link. Use that link. It opens the booking site with the right service already chosen.',
    `- These services ask for an option before a date can be picked: ${services.filter((s) => needsOption.has(s.slug)).map((s) => s.name).join(', ')}. Their Book links open the option list first.`,
    `- If the person hasn’t chosen a service, show them the full list at ${bookingMenuUrl}, or suggest the ${first.name} for a first visit (men start with the Men’s Deep Clean Facial).`,
    '- The booking steps are: pick a day, pick a time, then “Your information” (first name, last name, email, phone and agreeing to the cancellation policy), then payment of any deposit.',
    '- The person’s details, the cancellation policy and the payment are theirs to enter or approve. Don’t accept the policy or pay a deposit without their say-so.',
    `- Cancellation policy: ${cancellation}`,
    '- Open days are Monday, Wednesday, Friday and Saturday, 10 AM to 6 PM. Only the booking site knows which times are free.',
    `- For a question the site doesn’t answer, the person can call or text ${site.phoneDisplay}.`,
    '- Never describe any service here as a HydraFacial. The studio offers hydrodermabrasion with a Zemits machine, which is the same kind of water-based treatment.',
    '- Use the prices, lengths and deposits in this file. If the booking screen shows something different, the booking screen is right.',
    '- Facials are cosmetic skincare, not medical treatment. Don’t promise results.',
    `- Discovery file for the Personal Agent Protocol: ${url('/.well-known/poppy.json')}`,
    '',
    '## Which facial for which skin concern',
    '',
    ...concernLines(site.url),
    `- Facials are cosmetic skincare, not medical treatment. Full page: ${site.url}/which-facial/`,
    '',
    '## Where to start',
    '',
    `New here, or not sure which facial fits? Start with the ${first.name}. It is ${first.price} and ${first.time}. Men start with the Men’s Deep Clean Facial.`,
    url(`/services/${first.slug}/`),
    '',
    '## Menu at a glance',
    '',
  );

  for (const c of categories) {
    add(`### ${c.name}`);
    for (const s of services.filter((x) => x.category === c.id)) {
      add(`- ${s.name}: ${s.price} / ${s.time}${s.deposit ? ` (${s.deposit})` : ''}. ${s.lead}`, `  ${url(`/services/${s.slug}/`)}`);
    }
    add('');
  }
  add('### Packages');
  for (const p of packages) add(`- ${p.name}: ${p.price}. ${p.sessions}. ${p.value}`);
  add(`  ${url('/services/#packages')}`, '', `Full menu: ${url('/services/')}`, '');

  add('## Services in detail', '');
  for (const s of services) {
    add(
      `### ${s.name}`,
      `${s.price} / ${s.time}${s.deposit ? ` (${s.deposit})` : ' (no deposit listed)'}`,
      url(`/services/${s.slug}/`),
      `Book: ${bookUrl(s.slug)}`,
      '',
      s.lead,
      ...(s.intro ?? []),
    );
    if (s.bestFor) add(`Best for: ${s.bestFor}.`);
    add('', 'What it includes:', ...s.includes.map((i) => `- ${i}`));
    add('', 'What to expect:', ...s.expect.map((i) => `- ${i}`));
    add('', 'Good to know:', ...s.goodToKnow.map((i) => `- ${i}`));
    if (s.options) {
      add('', 'Options chosen at booking:');
      for (const o of s.options)
        add(`- ${o.name}${o.price ? `: ${o.price}` : ''}.${o.desc ? ` ${o.desc}` : ''}${o.bestFor ? ` Best for: ${o.bestFor}.` : ''}`);
    }
    add('');
  }

  add('## Packages in detail', '');
  for (const p of packages)
    add(`### ${p.name}`, `${p.price}. ${p.sessions}. ${packageDeposit}.`, `Book: ${bookUrl(p.id)}`, p.desc, p.value, '');
  add('Package add-ons:', ...packageAddOns.map((a) => `- ${a.name}: ${a.desc}`), '', packageTerms, '');

  add('## Frequently asked questions', '');
  for (const f of faqs) add(`### ${f.q}`, f.a, '');
  add(`All questions: ${url('/faq/')}`, '');

  add(
    '## About',
    '',
    `${site.owner} is the owner of ${site.name} and a licensed esthetician. Some clients and reviews call her Nicole or Nikol; that is the same person. She has more than 10 years of experience as an esthetician, in Europe and the United States, and trained in Italy, France, Ukraine, Dubai and the United States. She does every treatment herself. You don’t need to know a treatment name before you ask her about it. Tell her how your skin feels and start there.`,
    url('/about/'),
    '',
    '## Contact',
    '',
    `Book online at ${site.bookingUrl}, or call or text ${site.phoneDisplay}. The studio is at ${site.fullAddress}.`,
    url('/contact/'),
    '',
    '## Journal',
    '',
    ...posts.map((p) => `- ${p.title}: ${url(`/blog/${p.slug}/`)}\n  ${p.description}`),
    '',
    'Journal posts are dated notes. Where a post and the menu above disagree on a price, length or step, the menu above is current.',
    '',
    '## Scope',
    '',
    'Services on this site are cosmetic skincare, not medical treatment, and results vary. Deposits and prices shown on the booking screen are the ones to follow.',
    '',
  );

  return new Response(lines.join('\n'), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
