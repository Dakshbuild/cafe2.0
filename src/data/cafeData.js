/**
 * CAFE DETAILS & EDITORIAL COPY CONFIGURATION
 * 
 * TODO FOR CLIENT:
 * Replace any placeholder value below marked with [TODO: ...] with your exact cafe details.
 */

export const CAFE_CONFIG = {
  // Brand Identity
  name: "ATELIER KŌHĪ", // [TODO: Cafe name]
  subtitle: "2026 Architectural Coffee Sanctuary",
  tagline: "Slow mornings, poured with intent.", // [TODO: Brand vibe in one line]
  
  // Location & Contact
  address: "74 Rue de la Verrerie / 42 Toranomon Lane", // [TODO: City and address]
  neighborhood: "Design District, Metropolis",
  googleMapsUrl: "https://maps.google.com/?q=Atelier+Kohi",
  instagram: "@atelier.kohi", // [TODO: Instagram]
  instagramUrl: "https://instagram.com",
  phone: "+1 (555) 839-2041", // [TODO: Phone]
  email: "atelier@kohi-sanctuary.com", // [TODO: Email]

  // Hours of Operation
  hours: {
    weekdays: "07:00 — 19:00", // [TODO: Weekday Hours]
    weekends: "08:00 — 20:00", // [TODO: Weekend Hours]
    openHour: 7,
    closeHour: 20,
    timeZone: "UTC+1",
    statusNote: "Walk-ins welcomed daily. Reservable afternoon tea & cupping tables.",
  },

  // Brand Story (2-3 sentences)
  story: {
    lead: "Born from the quiet reverence of Kyoto's traditional kissaten and Scandinavian minimalism, Atelier Kōhī is an intentional refuge built around ritual, craftsmanship, and single-origin perfection.", // [TODO: Story]
    body: "We source our harvests exclusively through direct partnerships with multi-generational growers across Yirgacheffe and Huila. Every cup is weighed to the tenth of a gram, poured through custom Shigaraki ceramic drippers, and served in spaces designed for unhurried contemplation.",
    founderNote: "“Coffee is not a rush; it is the single deliberate punctuation mark of your morning.”",
    founderAuthor: "Kenji & Astrid — Co-founders & Roasters",
  },

  // Interior Description
  interior: {
    materials: "Honed Greek travertine, wire-brushed charred cedar, fluted acoustic glass, and raw linen upholstery.", // [TODO: Interior materials]
    lighting: "Morning sunbeams through 6-meter steel frame windows, transition to honey amber candlelight at dusk.",
    seating: "Sunken communal oak tables, private window banquettes, and an espresso omakase bar.",
    views: "Inner meditative pebble garden and the tree-lined avenue.",
  },

  // Sensory Soundscape
  audioTrack: {
    title: "Atelier Ambient Tape #04",
    description: "Soft analog hum, vinyl tape warmth, gentle ceramic resonance (synthesized live Web Audio).",
  }
}

export const MENU_DATA = [
  {
    category: "Coffee",
    subtitle: "Precision Extractions & Filter Rituals",
    image: "/images/signature-pourover.jpg",
    items: [
      {
        name: "Geisha Lot #14 Pour-Over",
        origin: "Finca El Paraíso, Colombia — 1,950m",
        notes: "Bergamot, white peach, jasmine blossom, wild honey",
        price: "$14",
        dietary: ["Single Origin", "Washed"],
        highlight: true,
      },
      {
        name: "Ceramic Double Espresso",
        origin: "Yirgacheffe Misty Valley, Ethiopia",
        notes: "Meyer lemon zest, lavender, dark cacao nibs",
        price: "$6.50",
        dietary: ["Direct Trade"],
      },
      {
        name: "Oat Cortado 1:1",
        origin: "Signature House Roasting Blend",
        notes: "Hazelnut cream, toffee praline, smooth velvety body",
        price: "$7",
        dietary: ["Plant Based", "Vegan"],
      },
      {
        name: "Kyoto Style 16-Hour Cold Drip",
        origin: "Antigua Slow Extraction, Guatemala",
        notes: "Whiskey barrel oak, dried dark fig, molasses",
        price: "$9.50",
        dietary: ["Zero Sugar", "Cold Extraction"],
        highlight: true,
      },
      {
        name: "Velvet Flat White",
        origin: "Heirloom Bourbon Blend",
        notes: "Brown butter, salted caramel, silk micro-texture",
        price: "$7.50",
        dietary: ["Whole or Oat"],
      }
    ]
  },
  {
    category: "Tea & Botanicals",
    subtitle: "Direct From Heritage Gardens",
    image: "/images/matcha-whisk.jpg",
    items: [
      {
        name: "Ceremonial Uji Matcha Bowl",
        origin: "Okumidori Single Cultivar, Kyoto",
        notes: "Umami richness, vibrant marine sweet finish, hand-whisked",
        price: "$11",
        dietary: ["Organic", "Stone Ground"],
        highlight: true,
      },
      {
        name: "Smoked Hojicha Latte",
        origin: "Roasted Charcoal Twigs, Kagoshima",
        notes: "Toasted chestnut, woodsmoke, roasted barley cream",
        price: "$8.50",
        dietary: ["Low Caffeine", "Vegan"],
      },
      {
        name: "Wild Mountain Oolong",
        origin: "Ali Shan High Mountain, Taiwan",
        notes: "Gardenia petal, golden pear, mountain spring minerality",
        price: "$9",
        dietary: ["Multi-Steep"],
      },
      {
        name: "Botanical Cascara Infusion",
        origin: "Sun-dried Organic Coffee Cherries, Huila",
        notes: "Hibiscus tartness, rosehip, dried red currant",
        price: "$8",
        dietary: ["Antioxidant Rich"],
      }
    ]
  },
  {
    category: "Bakery & Viennoiserie",
    subtitle: "72-Hour Fermented Artisan Bakes",
    image: "/images/artisan-pastry-plate.jpg",
    items: [
      {
        name: "Cardamom Orange Knot",
        origin: "Nordic Sourdough Lamination",
        notes: "Fresh crushed green cardamom, Valencia orange zest glaze",
        price: "$7.50",
        dietary: ["Artisan Daily"],
        highlight: true,
      },
      {
        name: "Valrhona Pain au Chocolat",
        origin: "Normandy Cultured Butter, 84 Layers",
        notes: "70% Guanaja dark chocolate batons, flaky honeycomb crumb",
        price: "$8",
        dietary: ["French Butter"],
      },
      {
        name: "Matcha Almond Frangipane Tart",
        origin: "Buckwheat Tart Shell",
        notes: "Uji matcha cream, toasted almond slivers, sea salt",
        price: "$9.50",
        dietary: ["Gluten-Friendly"],
        highlight: true,
      },
      {
        name: "Warmed Spelt Sourdough Tartine",
        origin: "Cultured Butter & Wild Honeycomb",
        notes: "Whipped fermented Normandy butter, Maldon flaky salt",
        price: "$10",
        dietary: ["Vegetarian"],
      }
    ]
  },
  {
    category: "Seasonal Micro-Lots",
    subtitle: "Limited Autumn Extractions",
    image: "/images/hero-espresso-pour.jpg",
    items: [
      {
        name: "Kōhī Smoked Maple Affogato",
        origin: "House-churned Hokkaido milk gelato",
        notes: "Drowned in double ristretto, cedar smoke, barrel maple",
        price: "$12",
        dietary: ["Signature Dessert"],
        highlight: true,
      },
      {
        name: "Yuzu Espresso Tonic",
        origin: "Co-fermented Pink Bourbon + Citrus",
        notes: "Fresh Kochi yuzu juice, handcrafted botanical tonic water",
        price: "$9.50",
        dietary: ["Refreshing", "Vegan"],
      }
    ]
  }
]

export const JOURNAL_POSTS = [
  {
    slug: "yirgacheffe-misty-valley-harvest",
    title: "In Pursuit of Mist: The 2026 Yirgacheffe Harvest",
    date: "OCTOBER 2026",
    readingTime: "4 MIN READ",
    category: "Harvest & Origin",
    excerpt: "Traveling to 2,100 meters above sea level to source the delicate jasmine blossoms and meyer lemon notes of Lot #09.",
    image: "/images/story-roaster-craft.jpg",
    fullContent: [
      "High above the Great Rift Valley, where early morning mist blankets ancient forested hillsides, the coffee trees of Yirgacheffe ripen at a glacial pace. Here, cold mountain nights concentrate natural fruit sugars into high-density cherries.",
      "During our harvest journey in early 2026, we spent two weeks cupping table-side with smallholder cooperatives in Misty Valley. Lot #09 captivated us immediately: an unmistakable fragrance of fresh crushed jasmine blossom, Bergamot citrus oil, and a clean, lingering wildflower honey finish.",
      "By roasting this lot on our custom cast-iron drum with gentle convective airflow, we preserve the delicate organic acids that make Ethiopian coffees world-renowned. Every batch is rested for 14 days before introduction to our pour-over bar.",
      "“When you brew this coffee, do not rush the pour. Give the coffee bed 45 seconds of quiet bloom to awaken its volatile floral aromatics.” — Kenji, Head Roaster"
    ]
  },
  {
    slug: "slow-water-science",
    title: "Mineral Architecture: The Exact Water Chemistry of Kōhī",
    date: "SEPTEMBER 2026",
    readingTime: "6 MIN READ",
    category: "Craft Science",
    excerpt: "Why custom remineralized magnesium-calcium ratios unlock floral aromatics that ordinary tap water crushes.",
    image: "/images/signature-pourover.jpg",
    fullContent: [
      "Water constitutes 98.6% of your cup of filter coffee. Yet it remains the most misunderstood variable in specialty coffee extraction.",
      "Standard municipal tap water contains bicarbonate buffers that neutralize delicate fruit acids, flattening complex Geshas into dull, muted brews. To counteract this, our sanctuary employs a two-stage reverse osmosis filtration system combined with custom remineralization dosing.",
      "We balance our water chemistry to precisely 110ppm total dissolved solids, featuring a 2.5:1 magnesium-to-calcium ratio. Magnesium acts as a molecular magnet for aromatic compounds like linalool and beta-damascenone, lifting peach and jasmine notes directly onto your palate.",
      "The result is a tactile clarity that allows the geographic terroir of each micro-lot to express itself unhindered."
    ]
  },
  {
    slug: "kyoto-kissaten-sanctuary",
    title: "The Architecture of Silence: Inside Our 2026 Redesign",
    date: "AUGUST 2026",
    readingTime: "5 MIN READ",
    category: "Architecture & Space",
    excerpt: "How sound-dampening fluted glass and hand-hewn travertine create a temple of sensory calm amid the urban rush.",
    image: "/images/cafe-interior-dawn.jpg",
    fullContent: [
      "In modern cities, true silence has become a luxury item. Our intention with Atelier Kōhī was to design a spatial filter: an architectural threshold that slows your pulse the moment you step off the street.",
      "Drawing inspiration from historical Kyoto kissaten like Meikyoku Kissa Lion, we prioritized acoustic comfort. Walls lined with sound-dampening charred cedar and double-glazed fluted acoustic glass drop interior reverberation by over 60%.",
      "Combined with morning sunlight pouring across hone-finished Greek travertine, the space feels timeless, tactile, and grounded.",
      "Take your seat. Unplug your device. Allow the slow warmth of ceramic stoneware to restore your morning."
    ]
  }
]

export const UPCOMING_EVENTS = [
  {
    id: "cupping-masterclass-nov",
    title: "Sensory Cupping & Flavor Wheel Masterclass",
    date: "THU, NOV 05",
    time: "18:30 — 20:30",
    capacity: "Limited to 10 Seats",
    price: "$65 per guest",
    description: "Taste 8 rare Gesha & Pink Bourbon micro-lots alongside our head roaster Kenji. Includes custom ceramic tasting spoon.",
    image: "/images/story-roaster-craft.jpg"
  },
  {
    id: "acoustic-kissaten-mornings",
    title: "Slow Sunday Vinyl & Pour-Over Ritual",
    date: "EVERY SUNDAY",
    time: "09:00 — 12:00",
    capacity: "Open Seating",
    price: "Free with drink order",
    description: "Analog vinyl selections on vintage Tannoy dual concentric monitors paired with single origin filter flights.",
    image: "/images/cafe-rain-window.jpg"
  },
  {
    id: "latte-art-microfoam-workshop",
    title: "Microfoam Physics & Latte Art Atelier",
    date: "SAT, NOV 14",
    time: "16:00 — 18:00",
    capacity: "6 Barista Stations",
    price: "$85 per guest",
    description: "Hands-on calibration of milk steaming angles, surface tension physics, and rosetta pouring mechanics.",
    image: "/images/latte-art-flatlay.jpg"
  }
]

export const TESTIMONIALS = [
  {
    quote: "The most intentional coffee sanctuary built this decade. An unhurried celebration of light, acoustics, and single-origin craftsmanship.",
    author: "Monocle Hospitality Review",
    location: "Global Edition · 2026",
    badge: "Critic's Choice"
  },
  {
    quote: "Where Kyoto kissaten reverence meets Danish brutalism. The Geisha Lot #14 pour-over is quite simply extraordinary.",
    author: "Wallpaper* Architecture & Living",
    location: "Design Digest",
    badge: "Space of the Year"
  },
  {
    quote: "Every morning here feels like an intentional meditation. The travertine bar and warm stoneware cups ground the entire day.",
    author: "Evelyn & Marcus V.",
    location: "Neighborhood Regulars",
    badge: "Sanctuary Patron"
  }
]

export const GIFT_CARD_INFO = {
  title: "The Atelier Sanctuary Pass",
  subtitle: "Gift an unhurried morning of single-origin discovery",
  tiers: [
    { name: "Morning Ritual", value: "$35", desc: "Two signature pour-overs & artisan laminated pastries" },
    { name: "Origin Tasting Flight", value: "$75", desc: "Private 4-course micro-lot cupping for two guests" },
    { name: "Sanctuary Membership", value: "$150", desc: "Monthly roast reserve box + VIP cupping masterclasses" }
  ]
}
