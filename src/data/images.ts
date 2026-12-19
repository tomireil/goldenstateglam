import type { ImageMetadata } from 'astro';
import type { ImageKey } from './facials';
import facialHands from '../assets/facial-hands.jpg';
import facialMask from '../assets/room-clay-brush.jpg';
import glassSkin from '../assets/room-dewy-skin.jpg';
import mensFacial from '../assets/mens-facial.jpg';
import stillLife from '../assets/still-life.jpg';
import facialSculpt from '../assets/room-head-massage.jpg';
import facialMassage from '../assets/facial-massage.jpg';
import glowHands from '../assets/room-lift-hands.jpg';
import studioCover from '../assets/studio-cover.jpg';
import firstVisit from '../assets/room-jar-brush.jpg';
import deepCleanseFoam from '../assets/room-cleanser-hands.jpg';
import guaSha from '../assets/room-face-massage.jpg';
import backTreatment from '../assets/back-treatment.jpg';
import peelBrush from '../assets/room-mask-rest.jpg';
import goldMask from '../assets/gold-mask.jpg';
import serumBottle from '../assets/serum-bottle.jpg';
import serumDropper from '../assets/serum-dropper.jpg';
import microneedling from '../assets/microneedling.jpg';
import maskApply from '../assets/mask-apply.jpg';
import rolledTowels from '../assets/rolled-towels.jpg';
import shoulderMassage from '../assets/room-shoulder-massage.jpg';
import maskClose from '../assets/room-mask-close.jpg';
import hydroHandpiece from '../assets/hydro-handpiece.jpg';
import glowDewy from '../assets/glow-dewy-skin.jpg';
import glowRoller from '../assets/glow-jaw-lift.jpg';
import glowDrain from '../assets/glow-jaw-cradle.jpg';
import glowCradle from '../assets/glow-scalp.jpg';
import glowBrow from '../assets/glow-jaw-sculpt.jpg';
import glowGuaSha from '../assets/glow-temple.jpg';
import roomBack from '../assets/room-neck-back.jpg';
import heroClayMask from '../assets/hero-clay-mask.jpg';

// studio-cover.jpg is Veronika's own portrait. Every other photo here is a stock photo, and the alt text says so.
// Swap in real photos of the studio and of Veronika at work when they exist: replace the file, then fix the alt text.
//
// Credits (Unsplash License, free for commercial use, no attribution required):
//   still-life.jpg        Mediamodifier     https://unsplash.com/photos/reed-diffuser-with-candles-and-towel-W7AyAs7azHc
//   facial-massage.jpg    Anna Keibalo      photo-1706795033728-9232ef548a16
//   gold-mask.jpg         kimia kazemi      https://unsplash.com/photos/beautician-applying-facial-mask-to-womans-face-2OVrIfOXDDY
//   mask-apply.jpg        kimia kazemi      https://unsplash.com/photos/a-person-receiving-a-facial-treatment-RbIcMsh0NSk
//   mens-facial.jpg       Emiliano Vittoriosi https://unsplash.com/photos/sleeping-man-while-having-massage-qTu9DppC3mM
//   facial-hands.jpg      Angélica Echeverry https://unsplash.com/photos/person-with-gold-ring-on-neck-5KY5LP_zc44
//   back-treatment.jpg    Jakub Klucký      https://unsplash.com/photos/massage-therapist-giving-a-back-massage-7yeqemd-p90
//   serum-bottle.jpg      Avtar Singh       https://unsplash.com/photos/amber-glass-dropper-bottle-with-blank-label-on-concrete-block-MkuwnDkT1s0
//   serum-dropper.jpg     Mathilde Langevin https://unsplash.com/photos/person-holding-black-glass-bottle-FDRaYqiTY1k
//   microneedling.jpg     Patient Perfect   https://unsplash.com/photos/woman-receiving-microneedling-facial-treatment-2LxO1Wef8wQ
//                         (glove colour toned down from bright pink to match the site)
//   hero-clay-mask.jpg    Midtrack (Pexels License, free for commercial use)  https://www.pexels.com/photo/14996838/  (original 1668px wide, enlarged to 2400px)
//   room-*.jpg            Arina Krasnikova (Pexels License, free for commercial use): one shoot, so the treatment photos match.
//                         jar-brush 6663373, clay-brush 6663374, cleanser-hands 6663368, dewy-skin 6663359, lift-hands 6663361,
//                         head-massage 6663371, mask-rest 6663369, face-massage 6663367, mask-close 6663382, shoulder-massage 6663372,
//                         neck-back 6663378 (cropped to its lower part)
//   glow-*.jpg            Hands-only facial massage with hydrated skin, no stones or rollers (Tomislav's picks).
//                         dewy-skin: Dominique Rivas, Unsplash photo-1643684391140-c5056cfd3436 (Unsplash License)
//                         jaw-lift 5240817, jaw-cradle 5240834, jaw-sculpt 5240816, temple 5240820: Anete Lusina (Pexels License)
//                         scalp: Pexels 6629547 (Pexels License)
//                         (https://www.pexels.com/photo/<id>/)
//   rolled-towels.jpg     iridial           https://unsplash.com/photos/stack-of-white-rolled-towels-0Qv4fUvlSrI
const reference = 'Reference photo, not the Fair Oaks studio.';

// quality is optional. Set it on a photo with a lot of fine detail to keep its file size down.
export const images: Record<ImageKey, { src: ImageMetadata; alt: string; quality?: number }> = {
  facialHands: {
    src: facialHands,
    alt: `Fingertips rest along a person’s jaw, with glowing skin on the neck and collarbone. ${reference}`,
  },
  facialMask: {
    src: facialMask,
    alt: `A clay mask is brushed onto a person’s cheek with a flat wooden brush. ${reference}`,
  },
  glassSkin: {
    src: glassSkin,
    alt: `A person lies with eyes closed and bare, dewy skin while a hand rests on the forehead. ${reference}`,
  },
  mensFacial: {
    src: mensFacial,
    // A beard is fine detail, which makes this the heaviest photo on the site. 60 looks the same and is about half the size.
    quality: 60,
    alt: `A bearded man lies back with his eyes closed while hands massage his forehead. ${reference}`,
  },
  stillLife: {
    src: stillLife,
    alt: `A rolled white towel, two lit candles and a reed diffuser on a pale surface. ${reference}`,
  },
  facialSculpt: { src: facialSculpt, alt: `A person lies back with eyes closed while hands massage the neck and scalp. ${reference}` },
  facialMassage: {
    src: facialMassage,
    alt: `A person lies under a blanket with eyes closed while hands massage their temples. ${reference}`,
  },
  glowHands: {
    src: glowHands,
    alt: `Two hands lift along a person’s brow and jaw during a facial massage. ${reference}`,
  },
  studioCover: {
    src: studioCover,
    alt: 'Veronika Reil, licensed esthetician and owner of Golden State Glam in Fair Oaks.',
  },
  newClient: {
    src: firstVisit,
    alt: `An esthetician leans over a client and brushes on a mask from a small jar. ${reference}`,
  },
  clearSkin: {
    src: deepCleanseFoam,
    alt: `Fingertips work a creamy cleanser into a person’s forehead and cheeks. ${reference}`,
  },
  sculptDrain: {
    src: guaSha,
    alt: `Hands cradle a person’s head and jaw during a facial massage. ${reference}`,
  },
  backReset: { src: backTreatment, alt: `Two hands press into a person’s upper back in warm light. ${reference}` },
  chemicalPeel: {
    src: peelBrush,
    alt: `A person rests with eyes closed under an even pale mask and a soft headband. ${reference}`,
  },
  italianPeel: {
    src: goldMask,
    alt: `A golden treatment is smoothed along a person’s jaw and chin from a small bowl. ${reference}`,
  },
  exopeel: {
    src: serumBottle,
    alt: `An amber glass dropper bottle with a blank label on a pale stone block. ${reference}`,
  },
  exosome: {
    src: serumDropper,
    alt: `A hand lifts a dropper of serum from a small dark glass bottle. ${reference}`,
  },
  microneedling: {
    src: microneedling,
    alt: `A microneedling pen is held against a person’s cheek by gloved hands. ${reference}`,
  },
  package3: {
    src: maskApply,
    alt: `Gloved hands smooth a cream mask over a person’s chin and jaw. ${reference}`,
  },
  package6: { src: rolledTowels, alt: `A stack of rolled white towels on a wooden surface. ${reference}` },
  massageGroup: {
    src: shoulderMassage,
    alt: `A person lies with eyes closed while one hand rests on the forehead and another presses the shoulder. ${reference}`,
  },
  // Unsplash photo-1713085085470-fba013d67e65, Look Studio. A hydrodermabrasion handpiece on the forehead.
  hydroHandpiece: {
    src: hydroHandpiece,
    alt: `A gloved hand glides a hydrodermabrasion handpiece across a person’s forehead as they rest with eyes closed. ${reference}`,
  },
  hydro: {
    src: maskClose,
    alt: `Close view of a person resting with eyes closed under a pale clay mask. ${reference}`,
  },
  roomBack: {
    src: roomBack,
    alt: `Two hands work on the upper back and neck of a person lying face down with eyes closed. ${reference}`,
  },
  glowDewy: {
    src: glowDewy,
    alt: `Close view of a person’s lips, chin and neck with dewy, glistening skin. ${reference}`,
  },
  glowRoller: {
    src: glowRoller,
    alt: `Two hands lift along a person’s jaw and cheek during a facial massage in warm light. ${reference}`,
  },
  glowDrain: {
    src: glowDrain,
    alt: `A hand cradles a person’s jaw and neck as she rests with eyes closed. ${reference}`,
  },
  glowCradle: {
    src: glowCradle,
    alt: `Hands massage a person’s scalp as she lies back with eyes closed in soft, warm light. ${reference}`,
  },
  glowBrow: {
    src: glowBrow,
    alt: `Hands sculpt along a person’s jaw and cheek during a facial massage. ${reference}`,
  },
  glowGuaSha: {
    src: glowGuaSha,
    alt: `Fingertips press at a person’s temple during a facial massage in warm light. ${reference}`,
  },
  hero: {
    src: heroClayMask,
    alt: `An esthetician brushes a green clay mask onto a client’s face with a fan brush. ${reference}`,
  },
};
