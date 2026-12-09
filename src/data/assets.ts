// Asset registry. Every path was copied from the original /assets folder (originals untouched).
// Only images with confirmed content are listed.
// heroMatchaPour and cottonCandyCup show third-party products on the tray; the client chose to keep them.
export const images = {
  heroStaffTray: '/images/hero-staff-tray.jpg', // staff with tray of four drinks
  icedTrio: '/images/iced-trio.jpg', // three iced drinks in a row
  icedLatteHand: '/images/iced-latte-hand.jpg', // iced latte held in pink glove
  matchaGloveIce: '/images/matcha-glove-ice.jpg', // iced matcha held in glove
  icedCoffeeTop: '/images/iced-coffee-top.jpg', // top-down iced coffee
  icedMatchaTop: '/images/iced-matcha-top.jpg', // top-down iced matcha
  coffeePour: '/images/coffee-pour.jpg', // coffee pour into iced cup
  eventGuestsMatcha: '/images/event-guests-matcha.jpg', // guests holding matcha cups
  cocoCatcha: '/images/coco-catcha.jpg', // engraved coconut drink
  coconutDrop: '/images/coconut-drop.jpg', // coconut detail with drip
  honeySpoon: '/images/honey-spoon.jpg', // honey macro
  picnicStill: '/images/picnic-still.jpg', // picnic setting
  signWithLove: '/images/sign-with-love-by-catcha.jpg', // "With love by Catcha" counter sign
  doorHanger: '/images/door-hanger-passed-by.jpg',
  thirdTimeCharm: '/images/third-time-charm.jpg',
  posterCreamyMatcha: '/images/poster-creamy-matcha.jpg',
  posterHoneyAmericano: '/images/poster-honey-americano.jpg',
  posterCottonCandyPink: '/images/poster-cotton-candy-pink-matcha.jpg',
  posterCoconutMatcha: '/images/poster-coconut-matcha.jpg',
  posterRingRing: '/images/poster-ring-ring.jpg',
  posterWhichMood: '/images/poster-which-mood.jpg',
  posterOkayFirst: '/images/poster-okay-but-first.jpg',
  posterCloudy: '/images/poster-cloudy.jpg',
  ramadanHospitality: '/images/ramadan-hospitality.jpg',
  ramadanDateMatcha: '/images/ramadan-date-matcha.jpg',
  ramadanTeapot: '/images/ramadan-teapot.jpg',
  // Added for the Home page reference design
  heroMatchaPour: '/images/hero-matcha-pour.jpg', // matcha poured into a Catcha cup, cotton candy tray
  dateMatchaLatte: '/images/date-matcha-latte.jpg', // date matcha latte on pink, dates in front
  creamyMatchaCup: '/images/creamy-matcha-cup.jpg', // layered creamy matcha in a Catcha cup
  icedMatchaGarden: '/images/iced-matcha-garden.jpg', // iced matcha held in glove, greenery behind
  coffeeTexture: '/images/coffee-texture.jpg', // iced coffee macro texture
  matchaTexture: '/images/matcha-texture.jpg', // matcha swirl macro texture
  coconutMatchaPour: '/images/coconut-matcha-pour.jpg', // matcha poured over coconut halves
  pinkCupGlove: '/images/pink-cup-glove.jpg', // matcha in pink-lid cup held in glove
  cottonCandyCup: '/images/cotton-candy-cup.jpg', // pink cotton candy matcha cup
  staffApronTray: '/images/staff-apron-tray.jpg', // Catcha team member in apron with a tray of drinks
  icedCoffeeGlove: '/images/iced-coffee-glove.jpg', // iced coffee latte held in a pink glove
  // Note: despite their keys, icedLatteHand shows three Catcha cups (coffee, matcha, latte) with green straws,
  // heroStaffTray shows a team member serving at the counter, and icedTrio shows a team member at the cart.
} as const;

export type ImageKey = keyof typeof images;
