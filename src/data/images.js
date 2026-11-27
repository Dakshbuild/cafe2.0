/**
 * Master Image Manifest - ATELIER KŌHĪ
 * 
 * Instructions:
 * To replace any generated image with your real cafe photo, drop your file
 * into /public/images/real/ and update the 'src' path below or set real: true.
 */

export const IMAGES = {
  // Hero & Home
  heroEspresso: {
    id: 'heroEspresso',
    src: '/images/hero-espresso-pour.jpg',
    alt: 'Golden crema espresso extraction pouring into ceramic cup with morning window light',
    aspect: '16/9',
    caption: 'Slow extraction under 9 bars of pressure',
    page: 'home',
    category: 'coffee',
    isAiGenerated: true,
  },
  heroLatteArt: {
    id: 'heroLatteArt',
    src: '/images/latte-art-flatlay.jpg',
    alt: 'Top-down flatlay of swan latte art on textured oak with linen napkin',
    aspect: '1/1',
    caption: 'Steamed micro-foam poured with precision',
    page: 'home',
    category: 'coffee',
    isAiGenerated: true,
  },
  ogBanner: {
    id: 'ogBanner',
    src: '/images/og-cover.jpg',
    alt: 'Artisan brass espresso station with handmade ceramics and natural light',
    aspect: '16/9',
    caption: 'Atelier Kōhī Sanctuary',
    page: 'all',
    category: 'space',
    isAiGenerated: true,
  },

  // Day to Night Ambience Sequence
  interiorDawn: {
    id: 'interiorDawn',
    src: '/images/cafe-interior-dawn.jpg',
    alt: 'Minimalist cafe interior at sunrise dawn with natural morning light streaming through tall windows',
    aspect: '16/9',
    caption: '07:00 — Dawn Stillness & First Pour',
    page: 'ambience',
    timePhase: 'dawn',
    category: 'space',
    isAiGenerated: true,
  },
  interiorMidday: {
    id: 'interiorMidday',
    src: '/images/cafe-interior-midday.jpg',
    alt: 'Sunlit cafe space at bright midday with skylights and oak communal tables',
    aspect: '16/9',
    caption: '12:30 — Diffused Daylight & Quiet Work',
    page: 'ambience',
    timePhase: 'midday',
    category: 'space',
    isAiGenerated: true,
  },
  interiorGolden: {
    id: 'interiorGolden',
    src: '/images/cafe-interior-golden.jpg',
    alt: 'Cafe interior during golden hour sunset with warm amber slanting light',
    aspect: '16/9',
    caption: '17:15 — Golden Slant & Filtered Shadow',
    page: 'ambience',
    timePhase: 'golden',
    category: 'space',
    isAiGenerated: true,
  },
  interiorNight: {
    id: 'interiorNight',
    src: '/images/cafe-interior-night.jpg',
    alt: 'Candlelit kissaten ambiance at night with glowing amber pendant lamps and dark oak bar',
    aspect: '16/9',
    caption: '20:00 — Candlelight & Slow Listening',
    page: 'ambience',
    timePhase: 'night',
    category: 'space',
    isAiGenerated: true,
  },

  // Menu Signature & Categories
  signaturePourover: {
    id: 'signaturePourover',
    src: '/images/signature-pourover.jpg',
    alt: 'Glass pour-over dripper dripping amber single-origin coffee with curling steam',
    aspect: '3/4',
    caption: 'Geisha Lot #14 — Washed Bergamot & Jasmine',
    page: 'menu',
    category: 'coffee',
    isAiGenerated: true,
  },
  matchaWhisk: {
    id: 'matchaWhisk',
    src: '/images/matcha-whisk.jpg',
    alt: 'Ceremonial Uji matcha hand-whisked in speckled wabi-sabi chawan bowl',
    aspect: '1/1',
    caption: 'Single Cultivar Okumidori Matcha',
    page: 'menu',
    category: 'tea',
    isAiGenerated: true,
  },
  pastryPlate: {
    id: 'pastryPlate',
    src: '/images/artisan-pastry-plate.jpg',
    alt: 'Flaky almond croissant and pain au chocolat on handmade ceramic plate',
    aspect: '4/3',
    caption: '72-Hour Laminated French Butter Pastries',
    page: 'menu',
    category: 'bakes',
    isAiGenerated: true,
  },

  // Our Story & Craft
  storyRoaster: {
    id: 'storyRoaster',
    src: '/images/story-roaster-craft.jpg',
    alt: 'Cupping table with raw and roasted coffee beans on copper tray, burlap sack and notebook',
    aspect: '4/3',
    caption: 'Direct ethical trade with micro-lot farmers in Ethiopia & Colombia',
    page: 'story',
    category: 'craft',
    isAiGenerated: true,
  },
  ceramicShelves: {
    id: 'ceramicShelves',
    src: '/images/ceramic-shelves.jpg',
    alt: 'Handmade ceramic drippers and cups lined up on oak floating shelves',
    aspect: '4/3',
    caption: 'Custom pottery crafted in Shigaraki and Kyoto',
    page: 'story',
    category: 'space',
    isAiGenerated: true,
  },
  rainWindow: {
    id: 'rainWindow',
    src: '/images/cafe-rain-window.jpg',
    alt: 'Raindrops on window with glowing city night lights, book and warm ceramic mug',
    aspect: '3/4',
    caption: 'A sensory refuge from the rush of the metropolis',
    page: 'gallery',
    category: 'moments',
    isAiGenerated: true,
  },
}

export const GALLERY_ITEMS = [
  { ...IMAGES.heroEspresso, tag: 'Coffee', title: 'The 9-Bar Extraction' },
  { ...IMAGES.interiorDawn, tag: 'Space', title: 'Dawn Architectural Light' },
  { ...IMAGES.pastryPlate, tag: 'Bakes', title: 'Morning Lamination' },
  { ...IMAGES.rainWindow, tag: 'Moments', title: 'Quiet Rainy Afternoon' },
  { ...IMAGES.signaturePourover, tag: 'Coffee', title: 'Slow Dripper Ritual' },
  { ...IMAGES.interiorGolden, tag: 'Space', title: 'Golden Hour Shadows' },
  { ...IMAGES.matchaWhisk, tag: 'Coffee', title: 'Ceremonial Uji Whisk' },
  { ...IMAGES.ceramicShelves, tag: 'Space', title: 'Hand-thrown Vessels' },
  { ...IMAGES.heroLatteArt, tag: 'Coffee', title: 'Swan Micro-foam' },
  { ...IMAGES.storyRoaster, tag: 'Moments', title: 'Cupping Notebook & Harvest' },
  { ...IMAGES.interiorNight, tag: 'Space', title: 'Candlelit Kissaten Evenings' },
  { ...IMAGES.interiorMidday, tag: 'Space', title: 'Skylit Communal Pavilion' },
]
