// For the "Everything in your visit" cards on treatment pages: an icon and one line on what
// each step does for the client. Steps come from `includes` in facials.ts; the first rule that
// matches a step wins. DRAFT lines, cosmetic wording only (no medical claims).

export type StepIcon = 'search' | 'drop' | 'spark' | 'wave' | 'dot' | 'leaf' | 'sun' | 'home' | 'heart' | 'shield' | 'check';

const rules: [RegExp, StepIcon, string][] = [
  [/consultation/i, 'search', 'We talk through your skin and your goals before I start.'],
  [/skin assessment/i, 'search', 'I look closely at your skin first, so the treatment fits what it needs that day.'],
  [/numbing/i, 'drop', 'A numbing cream, to keep you comfortable throughout.'],
  [/exosome infusion/i, 'drop', 'An exosome serum is worked into the skin as part of the treatment.'],
  [/microneedling treatment/i, 'dot', 'Depth and passes are set for your skin and your goals.'],
  [/hydro or deep pore/i, 'wave', 'Added when your pores need a deeper clean first.'],
  [/hydroderm/i, 'wave', 'A gentle, water-based deep clean for clogged pores.'],
  [/cleanse and prep|cleansing and skin prep/i, 'drop', 'Clean, prepared skin, so the treatment works evenly.'],
  [/cleanse and gentle exfoliation/i, 'drop', 'Clears the surface, so what follows works evenly.'],
  [/double cleanse/i, 'drop', 'The first cleanse lifts sunscreen and makeup, the second cleans the skin itself.'],
  [/deep cleanse/i, 'drop', 'Lifts oil and build-up, so everything after it works better.'],
  [/cleans/i, 'drop', 'A soft cleanse, so I start with clean, comfortable skin.'],
  [/peel formula|peel chosen|exopeel protocol/i, 'spark', 'I choose the peel and its strength for your skin, not from a set list.'],
  [/enzyme or light peel/i, 'spark', 'Loosens dead skin and clogged pores across the back.'],
  [/exfoliat/i, 'spark', 'Clears dull surface cells, so your skin feels smoother straight away.'],
  [/steam/i, 'wave', 'Softens the skin, so extractions are easier and gentler.'],
  [/beard|shaving/i, 'dot', 'Care where you shave, for ingrown hairs and irritation.'],
  [/extraction/i, 'dot', 'Blackheads and congestion cleared by hand, carefully.'],
  [/high frequency or led/i, 'sun', 'Chosen on the day, to settle the skin after extractions.'],
  [/led.*appropriate/i, 'sun', 'Added when it suits your skin on the day.'],
  [/led/i, 'sun', 'A quiet few minutes under the light, while your skin rests.'],
  [/serums/i, 'drop', 'Light layers of hydration, one over another, for that glassy look.'],
  [/peptide/i, 'drop', 'Peptide skincare, worked in for a firmer, smoother look.'],
  [/meditation/i, 'leaf', 'You drift off while the mask does its work.'],
  [/warm towels/i, 'wave', 'Warmth that eases tension and helps you settle.'],
  [/gua sha/i, 'heart', 'Slow strokes with a smooth stone, to ease puffiness and tension.'],
  [/mask with facial massage/i, 'leaf', 'Cools and comforts your skin after the treatment.'],
  [/scalp/i, 'heart', 'Releases tension you didn’t know you were holding.'],
  [/neck and shoulder/i, 'heart', 'Because tension doesn’t stop at the face.'],
  [/hand and ear/i, 'heart', 'Small, slow touches that help your whole body let go.'],
  [/lymphatic/i, 'heart', 'Light, slow strokes that help ease puffiness.'],
  [/sculpting techniques/i, 'heart', 'Hands-on work chosen for your face, to relax tight muscles.'],
  [/massage/i, 'heart', 'Relaxes the face and leaves your skin looking brighter.'],
  [/^a calming mask$/i, 'leaf', 'Soothes your skin and settles redness after extractions.'],
  [/purifying mask/i, 'leaf', 'Draws out oil and calms the skin on your back.'],
  [/firming.*mask/i, 'leaf', 'Leaves your skin feeling firmer and smooth.'],
  [/cooling mask/i, 'leaf', 'Cools the skin and calms any flush from the massage.'],
  [/mask/i, 'leaf', 'Chosen for what your skin needs that day.'],
  [/calming finish$/i, 'leaf', 'Cools and settles your skin after the peel.'],
  [/soothing treatment|calming finishing/i, 'leaf', 'Settles your skin, so you leave comfortable.'],
  [/aftercare/i, 'home', 'Clear steps for the days after, so your skin recovers well.'],
  [/home care plan|home routine/i, 'home', 'You leave knowing what to use at home, and what to skip.'],
  [/spf|hydrat|moistur|finishing/i, 'shield', 'Your skin leaves hydrated and protected for the day.'],
];

export function stepNote(step: string): { icon: StepIcon; note: string } {
  const hit = rules.find(([re]) => re.test(step));
  return hit ? { icon: hit[1], note: hit[2] } : { icon: 'check', note: '' };
}

// 24x24 line icons, drawn with stroke only.
export const stepIcons: Record<StepIcon, string> = {
  search: '<circle cx="11" cy="11" r="6.5"/><path d="M16 16l4.5 4.5"/>',
  drop: '<path d="M12 3.5c3 3.6 5.5 6.5 5.5 10a5.5 5.5 0 0 1-11 0c0-3.5 2.5-6.4 5.5-10z"/>',
  spark: '<path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5L18 18M18 6l-2.5 2.5M8.5 15.5L6 18"/>',
  wave: '<path d="M3 8c2-2 4-2 6 0s4 2 6 0 4-2 6 0M3 13c2-2 4-2 6 0s4 2 6 0 4-2 6 0M3 18c2-2 4-2 6 0s4 2 6 0 4-2 6 0"/>',
  dot: '<circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="12" r="2.5"/>',
  leaf: '<path d="M5 19c0-8 5-13 14-14 0 9-5 14-14 14zM5 19l8-8"/>',
  sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2.5V5M12 19v2.5M2.5 12H5M19 12h2.5M5.3 5.3l1.8 1.8M16.900 16.900l1.800 1.800M18.700 5.300l-1.800 1.800M7.100 16.900l-1.800 1.800"/>',
  home: '<path d="M4 11l8-7 8 7v8.500a.5.5 0 0 1-.5.500H14v-6h-4v6H4.500a.5.5 0 0 1-.5-.500z"/>',
  heart: '<path d="M12 20s-7.500-4.600-7.500-10.200A4.300 4.300 0 0 1 12 7.200a4.300 4.300 0 0 1 7.500 2.600C19.500 15.400 12 20 12 20z"/>',
  shield: '<path d="M12 3l7 3v5c0 4.500-3 8-7 10-4-2-7-5.500-7-10V6z"/>',
  check: '<path d="M5 12.500l4.500 4.500L19 7"/>',
};
