import type { images } from './images';

// The photo and framing each treatment uses on its menu card (services page and "More from the menu").
export const menuPhoto: Record<string, { image: keyof typeof images; focus: string }> = {
  'korean-glass-skin': { image: 'glowDewy', focus: '50% 28%' },
  'lift-firm-facial': { image: 'glowRoller', focus: '60% 55%' },
  'lymphatic-drainage-facial-massage': { image: 'glowDrain', focus: '55% 50%' },
  'deep-relax-sleep-ritual': { image: 'glowCradle', focus: '50% 45%' },
  'facial-sculpting-therapy': { image: 'glowBrow', focus: '50% 58%' },
  'sculpt-drain-facial': { image: 'glowGuaSha', focus: '55% 62%' },
  'back-reset': { image: 'roomBack', focus: '45% 25%' },
  'advanced-italian-skin-renewal': { image: 'italianPeel', focus: '50% 68%' },
  'signature-skin-refresh': { image: 'hydro', focus: '40% 45%' },
};
