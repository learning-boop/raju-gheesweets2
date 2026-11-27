// ─────────────────────────────────────────────────────────────
//  Words and picture choices for the white-and-gold homepage.
//  Products, prices and shop details stay in data/products.js
//  and config/site.js, so they are shared with every page.
// ─────────────────────────────────────────────────────────────
import { IMAGES } from '../data/images.js'

export const ANNOUNCEMENTS = ['Made fresh every morning', 'Gift boxes & bulk orders for every celebration', 'Open daily · 9 AM – 10 PM']

export const HERO = {
  eyebrow: 'Pure ghee sweets · Vijayawada',
  title: ['A Little Sweetness.', 'A Lasting Tradition.'],
  text: 'Experience the richness of traditional ghee sweets, lovingly prepared to bring sweetness to every celebration.',
  // Hero look: 'film' (gift box filling the right side, video-ready) or
  // 'marble' (the sweet plate on ivory marble). Preview with ?hero=marble.
  style: 'film',
  // The film panel: a muted loop of the gold gift box opening (made from a
  // Gemini-generated clip, played forward then backward so it loops cleanly).
  // `phone` is a lighter copy for small screens, `poster` is its first frame,
  // `still` (the open box) is shown to visitors who prefer reduced motion.
  // Without `video`, `photo` is used with a slow push-in.
  film: {
    video: '/media/hero-giftbox.mp4',
    phone: '/media/hero-giftbox-540.mp4',
    poster: '/media/hero-giftbox-poster.webp',
    still: '/media/hero-giftbox-open.webp',
    alt: 'A gold Raju Ghee Sweets gift box opening on white marble to show kaju katli, dry-fruit sweets and laddus',
    photo: IMAGES.storyGiftBox,
  },
}

export const TRUST = [
  { icon: 'bowl', title: 'Traditional Recipes', text: 'Classic Andhra and Indian sweets, slow-cooked in ghee.' },
  { icon: 'leaves', title: 'Quality Ingredients', text: 'Pure ghee, good nuts and spices chosen with care.' },
  { icon: 'heart', title: 'Crafted with Care', text: 'Prepared fresh every morning in our kitchen.' },
  { icon: 'gift', title: 'Perfect for Gifting', text: 'Elegant boxes for festivals, weddings and thank-yous.' },
]

/*
 * Shop filters. `match` decides which products a filter shows, so a
 * filter can gather products from more than one category in products.js.
 */
export const COLLECTIONS = [
  { id: 'all', label: 'All Sweets', match: () => true },
  { id: 'traditional', label: 'Traditional Ghee Sweets', match: (p) => p.cats.includes('traditional') },
  { id: 'laddus', label: 'Laddus & Specialties', match: (p) => /laddu/i.test(p.name) || p.cats.includes('specials') },
  { id: 'dryfruits', label: 'Dry Fruit Sweets', match: (p) => p.cats.includes('dryfruits') },
  { id: 'gifts', label: 'Gift Collections', match: (p) => p.cats.includes('gifts') },
  { id: 'hots', label: 'Sweets & Hots', match: (p) => p.cats.includes('hots') },
  { id: 'festival', label: 'Festival Specials', match: (p) => p.cats.includes('festival') },
]

export const CATEGORY_CARDS = [
  { id: 'traditional', title: 'Traditional Ghee Sweets', text: 'Kaju katli, barfi, jangiri and more', img: IMAGES.heroAssorted },
  { id: 'laddus', title: 'Laddus & Specialties', text: 'Motichoor, besan, ariselu, bobbatlu', img: IMAGES.motichoorLaddu },
  { id: 'dryfruits', title: 'Dry Fruit Sweets', text: 'Cashew, almond and dry-fruit delights', img: IMAGES.dryFruits },
  { id: 'gifts', title: 'Gift Collections', text: 'Boxes and platters for every occasion', img: IMAGES.rosePlatter },
]

/*
 * Wide video band in the middle of the page (between the shop and gifting):
 * the gold Raju box's lid lifts away to show the sweets (a Gemini-generated
 * clip, audio removed). It plays once each time the band scrolls into view,
 * then rests on the open box (`still`, also shown for reduced motion).
 * Clear `video` to fall back to `photo` with a slow push-in.
 */
export const BOX_FILM = {
  video: '/media/box-film.mp4',
  phone: '/media/box-film-540.mp4',
  poster: '/media/box-film-poster.webp',
  still: '/media/box-film-open.webp',
  once: true,
  photo: IMAGES.storyGiftBox,
  alt: 'A gold Raju Ghee Sweets box opening on white marble beside a plate of kaju katli and laddus',
  title: 'Open a Box of Tradition.',
  text: 'Kaju katli, laddus and dry fruits in our gold gift box, ready for every celebration.',
  cta: 'Explore Gift Boxes',
}

export const GIFTING = {
  eyebrow: 'Luxury gifting',
  title: 'Sweetness, Wrapped in Elegance',
  text: 'From family celebrations to thoughtful gestures, make every occasion unforgettable with beautifully curated sweet boxes.',
  cta: 'Discover Our Gift Collection',
  img: IMAGES.giftIvoryBox,
}

export const STORY_COPY = {
  eyebrow: 'Our Story',
  title: ['Crafted with Tradition.', 'Shared with Love.'],
  paragraphs: [
    'At Raju Ghee Sweets, we bring traditional flavours together with the richness of ghee and the joy of sharing. From motichoor laddu and kaju katli to Andhra favourites like ariselu and bobbatlu, every sweet follows a familiar recipe.',
    'Our sweets are made fresh every morning in our kitchen at Vijayatakies Centre, with pure ghee, good nuts and patient cooking, because good mithai cannot be rushed.',
  ],
  points: ['Pure ghee', 'Made fresh daily', 'Traditional recipes'],
  quote: 'Every sweet has a story.',
}

/*
 * Customer reviews. Add real ones only, word for word, with the customer's
 * permission, e.g.
 *   { quote: 'The ghee laddus taste just like home.', name: 'Lakshmi', place: 'Vijayawada' },
 * While this list is empty the section invites visitors to leave a review.
 */
export const REVIEWS = []

// Light, warm photos only: the brief keeps reds and dark backdrops out.
export const GALLERY = [
  IMAGES.heroWeddingServe,
  IMAGES.besanLaddu,
  IMAGES.cashews,
  IMAGES.rasgulla,
  IMAGES.gheeLaddu,
  IMAGES.milkCake,
]
