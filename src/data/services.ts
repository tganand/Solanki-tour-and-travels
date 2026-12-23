export type CategoryId =
  | 'camel-safari'
  | 'desert-camp'
  | 'sightseeing'
  | 'adventure'
  | 'exotic-tours'
  | 'special-events'
  | 'hotel'
  | 'taxi';

export interface CategoryMeta {
  id: CategoryId;
  number: string;
  name: string;
  shortLabel: string;
  headline: string;
  description: string;
  locationNote: string;
  image: string;
  accentTone: string;
}

export interface ServiceItem {
  id: string;
  categoryId: CategoryId;
  subCategory: string;
  badgeLabel: string;
  title: string;
  tagline: string;
  description: string;
  duration: string;
  timings: string;
  bestTime: string;
  highlightsText: string;
  highlights: string[];
  insiderTip: string;
  location: string;
  inclusions: string[];
  image: string;
  photos: string[];
  fallbackImage?: string;
  featured?: boolean;
}

export const BUSINESS_INFO = {
  name: 'Shekhawat Tours and Travels',
  shortName: 'Shekhawat Tours & Travels',
  city: 'Jaisalmer, Rajasthan',
  phoneDisplay: '+91 63679 31284',
  phoneRaw: '+916367931284',
  whatsappNumber: '916367931284',
  email: 'desk@shekhawattoursjaisalmer.com',
  address: 'Near Fort First Gate, Hanuman Circle, Jaisalmer, Rajasthan 345001',
  hours: 'Open Daily · 6:00 AM – 11:00 PM IST',
} as const;

export const IMAGES = {
  hero: '/src/assets/images/hero_jaisalmer_dunes_1796797033232.jpg',
  camelSafari: '/src/assets/images/service_camel_safari_1796797034298.jpg',
  desertCamp: '/src/assets/images/service_desert_camp_1796797034499.jpg',
  sightseeing: '/src/assets/images/service_sightseeing_fort_1796797036512.jpg',
  adventure: '/src/assets/images/service_adventure_jeep_1796797036371.jpg',
  heritage: '/src/assets/images/service_heritage_hospitality_1796797037098.jpg',
} as const;

export const CATEGORIES: CategoryMeta[] = [
  {
    id: 'camel-safari',
    number: '01',
    name: 'Camel Safari',
    shortLabel: 'Camel Safari',
    headline: 'Unhurried rides across golden Thar ridges',
    description:
      'From tranquil sunset rides over Sam and Khuri dunes to overnight stargazing trails far from tourist crowds, led by third-generation desert cameleers.',
    locationNote: 'Sam Sand Dunes & Quiet Khuri Trails',
    image: IMAGES.camelSafari,
    accentTone: 'from-amber-900/75 via-amber-950/35 to-transparent',
  },
  {
    id: 'desert-camp',
    number: '02',
    name: 'Desert Camp',
    shortLabel: 'Desert Camp',
    headline: 'Lantern-lit luxury tents on private dunes',
    description:
      'Handpicked Swiss canvas tents, family desert retreats, and Maharaja glamping suites with attached baths, live Manganiyar folk music, Kalbeliya dance, and slow-cooked Rajasthani dinners.',
    locationNote: 'Sam & Khuri Desert Camps',
    image: '/assets/places/thar-1-1.jpg',
    accentTone: 'from-stone-950/80 via-stone-900/40 to-transparent',
  },
  {
    id: 'sightseeing',
    number: '03',
    name: 'Sightseeing',
    shortLabel: 'Sightseeing',
    headline: 'All 15 iconic Jaisalmer forts, havelis, lakes & border landmarks',
    description:
      'Walk through nine centuries of Sonar Quila, Patwon Ki Haveli, Gadisar Lake, Kuldhara, Khaba Fort, Tanot Mata, and the 1971 Longewala War Memorial with licensed Jaisalmer guides.',
    locationNote: 'Jaisalmer City, Kuldhara, Tanot & Longewala',
    image: '/assets/places/jsm-0-1.jpg',
    accentTone: 'from-stone-900/75 via-stone-900/35 to-transparent',
  },
  {
    id: 'adventure',
    number: '04',
    name: 'Adventure',
    shortLabel: 'Adventure',
    headline: 'High-ridge 4x4 dune bashing, quad biking & desert skies',
    description:
      'Feel the raw sweep of the Thar in open-top 4x4 safari jeeps, guided ATV quad bikes, dune parasailing, and steep slip-face sandboarding with certified local operators.',
    locationNote: 'Sam Adventure Zone & Deep Dunes',
    image: '/assets/places/thar-2-1.jpg',
    accentTone: 'from-amber-950/80 via-stone-900/35 to-transparent',
  },
  {
    id: 'exotic-tours',
    number: '05',
    name: 'Exotic Tours',
    shortLabel: 'Exotic Tours',
    headline: 'Pan-Rajasthan royal circuits & deep Thar immersions',
    description:
      'Seamless multi-city road trips across Jaipur, Udaipur, Jodhpur, Bikaner, Pushkar & Ajmer, and Mount Abu with one trusted chauffeur, plus dark-sky stargazing and artisan village immersions.',
    locationNote: 'All Rajasthan Royal Circuits & Thar Hinterland',
    image: IMAGES.hero,
    accentTone: 'from-stone-950/80 via-amber-950/35 to-transparent',
  },
  {
    id: 'special-events',
    number: '06',
    name: 'Special Events',
    shortLabel: 'Special Events',
    headline: 'Private candlelight dunes, royal weddings & desert galas',
    description:
      'Intimate lantern-lit dune dinners for couples, grand sandstone palace weddings, Desert Festival front-row hospitality, and executive retreats managed end-to-end in Jaisalmer.',
    locationNote: 'Private Dunes & Heritage Haveli Courtyards',
    image: '/assets/places/thar-0-1.jpg',
    accentTone: 'from-stone-950/80 via-stone-900/35 to-transparent',
  },
  {
    id: 'hotel',
    number: '07',
    name: 'Hotel',
    shortLabel: 'Hotel',
    headline: 'Carved sandstone havelis and serene desert resorts',
    description:
      'Personally inspected Jaisalmer fort-view havelis, courtyard resorts with pools, and spotless family hotels with direct local coordination on call or WhatsApp.',
    locationNote: 'Fort Precinct, Hanuman Circle & Sam Road',
    image: IMAGES.heritage,
    accentTone: 'from-stone-900/75 via-stone-900/35 to-transparent',
  },
  {
    id: 'taxi',
    number: '08',
    name: 'Taxi',
    shortLabel: 'Taxi',
    headline: 'Premium chauffeur-driven AC fleet for city, dunes & Rajasthan',
    description:
      'Spotless sedans, Toyota Innova Crysta, Ertiga MPVs, luxury Fortuner SUVs, Maharaja Tempo Travellers, and 4x4 open desert safari jeeps with English & Hindi speaking drivers.',
    locationNote: 'Jaisalmer · Jodhpur · Jaipur · Udaipur · Bikaner',
    image: '/assets/places/fleet-5-1.jpg',
    accentTone: 'from-stone-950/80 via-stone-900/40 to-transparent',
  },
];

export const SERVICES: ServiceItem[] = [
  // =========================================================================
  // 03. SIGHTSEEING — ALL 15 ICONIC JAISALMER LANDMARKS
  // =========================================================================
  {
    id: 'jsm-fort-sonar-quila',
    categoryId: 'sightseeing',
    subCategory: 'Fort & Havelis',
    badgeLabel: 'UNESCO Living Fort',
    title: 'Jaisalmer Fort (Sonar Quila)',
    tagline: '“Where Golden Sandstone Meets the Sky — A Living Castle of Kings.”',
    description:
      "Built in 1156 AD by Rawal Jaisal atop Trikuta Hill, Sonar Quila is one of the very few living forts in the world. Nearly a quarter of the old city's population still resides inside its massive yellow sandstone walls, which glow like molten gold at sunset.",
    duration: '2.5 – 3 Hours',
    timings: 'Open 24 Hours (Palace Museum: 9:00 AM – 6:00 PM) • Best at Sunrise & Sunset',
    bestTime: 'Sunrise & Sunset',
    highlightsText: 'Raj Mahal Palace, 7 Carved Jain Temples, Laxminath Temple & Cannon Point View',
    highlights: [
      'Raj Mahal Palace & Heritage Museum',
      '7 intricately carved 12th–15th century Jain Temples',
      'Laxminath Temple & living fort market lanes',
      '360° golden city panorama from Cannon Point',
    ],
    insiderTip:
      'Wear comfortable walking shoes for stone-paved lanes and visit Cannon Point at dusk for a 360° golden city panorama.',
    location: 'Heart of Jaisalmer City',
    inclusions: ['Licensed local heritage storyteller', 'Curated fort walking circuit', 'Zero-commission local guidance'],
    image: '/assets/places/jsm-0-1.jpg',
    photos: [
      '/assets/places/jsm-0-1.jpg',
      '/assets/places/jsm-0-2.jpg',
      '/assets/places/jsm-0-3.jpg',
      '/assets/places/jsm-0-4.jpg',
    ],
    fallbackImage: IMAGES.sightseeing,
    featured: true,
  },
  {
    id: 'jsm-patwon-ki-haveli',
    categoryId: 'sightseeing',
    subCategory: 'Fort & Havelis',
    badgeLabel: 'Masterpiece Architecture',
    title: 'Patwon Ki Haveli',
    tagline: '“Stone Carved Like Delicate Lace — The Crown Jewel of Desert Mansions.”',
    description:
      'Constructed in 1805 by wealthy brocade and opium merchant Guman Chand Patwa for his five sons, this cluster of five interconnected five-storey havelis features over 60 intricately carved jharokhas (balconies), mirror work, and historic frescoes.',
    duration: '1 – 1.5 Hours',
    timings: '9:00 AM – 5:30 PM Daily • Best morning sunlight on the front facade',
    bestTime: 'Morning Sunlight',
    highlightsText: '60+ Sandstone Jharokhas, Kothari Museum, Royal Courtyards & Wall Paintings',
    highlights: [
      'Over 60 lace-carved yellow sandstone jharokhas',
      'Kothari Patwa Haveli Heritage Museum',
      'Royal inner courtyards and historic wall frescoes',
      'Upper terrace framing Sonar Quila fort behind the balconies',
    ],
    insiderTip:
      'Step onto the upper terrace of the first haveli for a breathtaking frame of Jaisalmer Fort rising behind the carved balconies.',
    location: 'Old City Lanes, Jaisalmer',
    inclusions: ['Guided architectural walk', 'Old city drop & pickup coordination', 'Photography vantage guidance'],
    image: '/assets/places/jsm-1-1.jpg',
    photos: [
      '/assets/places/jsm-1-1.jpg',
      '/assets/places/jsm-1-2.jpg',
      '/assets/places/jsm-1-3.jpg',
    ],
    fallbackImage: IMAGES.sightseeing,
    featured: true,
  },
  {
    id: 'jsm-nathmal-ki-haveli',
    categoryId: 'sightseeing',
    subCategory: 'Fort & Havelis',
    badgeLabel: 'Twin-Brother Craftsmanship',
    title: 'Nathmal Ki Haveli',
    tagline: '“Two Brothers, Two Wings & Two Stone Elephants Guarding Royal Artistry.”',
    description:
      "Built in the late 19th century as the residence of Jaisalmer's Prime Minister Diwan Mohata Nathmal, its left and right wings were carved simultaneously by two brothers — Hathi and Lulu — creating subtle, mesmerizing variations in floral, horse, and bird motifs.",
    duration: '45 Minutes',
    timings: '8:00 AM – 7:00 PM Daily • Easily covered on a heritage walking tour',
    bestTime: 'Morning or Late Afternoon',
    highlightsText: 'Twin Carved Stone Elephants, Miniature Paintings, Asymmetric Jharokhas',
    highlights: [
      'Life-sized twin carved yellow sandstone elephants at the entrance',
      'Left & right wings sculpted separately by brothers Hathi and Lulu',
      'Rare 19th-century wall carvings of horses, cattle, and early steam engines',
    ],
    insiderTip:
      'Look closely at the walls for rare 19th-century carvings of horses, cattle, and early steam engines imagined by desert artisans.',
    location: 'Sadar Bazaar Area, Jaisalmer',
    inclusions: ['Heritage walking tour stop', 'Architectural storytelling by local guide'],
    image: '/assets/places/hd-jsm-2.jpg',
    photos: [
      '/assets/places/hd-jsm-2.jpg',
      '/assets/places/jsm-2-1.jpg',
      '/assets/places/jsm-2-2.jpg',
      '/assets/places/jsm-2-3.jpg',
      '/assets/places/jsm-2-4.jpg',
    ],
    fallbackImage: IMAGES.sightseeing,
  },
  {
    id: 'jsm-salim-singh-haveli',
    categoryId: 'sightseeing',
    subCategory: 'Fort & Havelis',
    badgeLabel: 'Peacock-Arched Marvel',
    title: 'Salim Singh Ki Haveli (Jahaz Mahal)',
    tagline: '“A Ship-Shaped Palace Crowned with 38 Dancing Peacock Balconies.”',
    description:
      'Built in 1815 without using any cement or mortar — held together purely by interlocking stone brackets — this distinctive mansion widens as it rises, featuring a blue-domed roof shaped like a dancing peacock and 38 uniquely designed balconies.',
    duration: '45 Minutes',
    timings: '8:00 AM – 6:00 PM Daily • Just a 5-minute walk from Jaisalmer Fort gate',
    bestTime: 'Morning or Golden Hour',
    highlightsText: 'Mortar-Free Stone Interlocking, Peacock-Shaped Roof, 38 Distinct Balconies',
    highlights: [
      'Ingenious mortar-free interlocking sandstone engineering',
      'Iconic ship-prow silhouette with 38 individually designed balconies',
      'Distinctive blue-domed Moti Mahal roof shaped like a dancing peacock',
    ],
    insiderTip:
      'Stand at the corner of the narrow lane below to capture the dramatic ship-prow silhouette against the deep blue desert sky.',
    location: 'Near Jaisalmer Fort Foothills',
    inclusions: ['Guided heritage stop', 'Combined fort & haveli walking route'],
    image: '/assets/places/hd-jsm-3.jpg',
    photos: [
      '/assets/places/hd-jsm-3.jpg',
      '/assets/places/jsm-3-1.jpg',
      '/assets/places/jsm-3-2.jpg',
      '/assets/places/jsm-3-3.jpg',
    ],
    fallbackImage: IMAGES.sightseeing,
  },
  {
    id: 'jsm-gadisar-lake',
    categoryId: 'sightseeing',
    subCategory: 'Lakes, Sunsets & Bazaars',
    badgeLabel: 'Historic Royal Oasis',
    title: 'Gadisar Lake',
    tagline: '“A Golden Oasis Mirroring Centuries of Royal Tranquility.”',
    description:
      "Originally excavated in 1156 AD and rebuilt in 1367 AD by Maharawal Gadsi Singh as Jaisalmer's lifeline water reservoir, Gadisar Lake is surrounded by carved sandstone chhatris, shrines, ghats, and the iconic Tilon Ki Pol gateway.",
    duration: '1 – 1.5 Hours',
    timings: '7:00 AM – 8:00 PM (Laser Show at 7:30 PM) • Best at Sunrise & Dusk',
    bestTime: 'Sunrise & 7:30 PM Laser Show',
    highlightsText: 'Tilon Ki Pol Archway, Sunrise Pedal/Row Boating, Evening Musical Laser Show',
    highlights: [
      'Iconic yellow-sandstone Tilon Ki Pol entrance archway',
      'Serene sunrise pedal and row boating among lake pavilions',
      'Evening musical fountain and Jaisalmer heritage laser show',
    ],
    insiderTip:
      'Arrive just before sunrise when migratory birds circle above the central chhatri and the water turns pure gold.',
    location: '1.5 km from Jaisalmer Fort',
    inclusions: ['Private AC cab transfer', 'Flexible sunrise or evening laser show halt'],
    image: '/assets/places/hd-jsm-4.jpg',
    photos: [
      '/assets/places/hd-jsm-4.jpg',
      '/assets/places/jsm-4-1.jpg',
      '/assets/places/jsm-4-2.jpg',
      '/assets/places/jsm-4-3.jpg',
      '/assets/places/jsm-4-4.jpg',
    ],
    fallbackImage: IMAGES.sightseeing,
    featured: true,
  },
  {
    id: 'jsm-bada-bagh',
    categoryId: 'sightseeing',
    subCategory: 'Lakes, Sunsets & Bazaars',
    badgeLabel: 'Royal Cenotaphs',
    title: 'Bada Bagh Ki Chhatriyan',
    tagline: '“Golden Sandstone Domes Standing Guard Over the Eternal Desert Sunset.”',
    description:
      'Set on a serene hillside 6 km north of Jaisalmer, Bada Bagh houses a majestic array of intricately carved royal cenotaphs (chhatris) built in memory of the Bhati rulers of Jaisalmer from the 16th to the 20th century.',
    duration: '1 – 1.5 Hours',
    timings: '8:00 AM – 6:00 PM Daily • Magical golden glow 45 minutes before sunset',
    bestTime: '45 mins before Sunset',
    highlightsText: 'Carved Royal Domes, Inscribed Memorial Pillars, Desert Windmill Horizon',
    highlights: [
      'Tiered golden sandstone royal domes of the Bhati Maharawals',
      'Inscribed marble memorial tablets and carved ceiling pillars',
      'Sweeping desert horizon glowing orange at sunset',
    ],
    insiderTip:
      'One of the finest spots in Rajasthan for pre-wedding, couple, and architectural photography during late afternoon.',
    location: '6 km North of Jaisalmer',
    inclusions: ['Private AC cab transfer', 'Flexible sunset photo stop', 'Combinable with Amar Sagar & Lodurva'],
    image: '/assets/places/hd-jsm-5.jpg',
    photos: [
      '/assets/places/hd-jsm-5.jpg',
      '/assets/places/jsm-5-1.jpg',
      '/assets/places/jsm-5-2.jpg',
      '/assets/places/jsm-5-3.jpg',
      '/assets/places/jsm-5-4.jpg',
    ],
    fallbackImage: IMAGES.sightseeing,
  },
  {
    id: 'jsm-beautiful-markets',
    categoryId: 'sightseeing',
    subCategory: 'Lakes, Sunsets & Bazaars',
    badgeLabel: 'Vibrant Craft Bazaars',
    title: 'Jaisalmer Beautiful Markets',
    tagline: '“A Kaleidoscope of Mirror Work, Camel Leather, Puppets & Royal Textiles.”',
    description:
      'Strolling through Sadar Bazaar, Pansari Bazaar, and the lanes inside Sonar Quila is a sensory feast. Discover authentic Barmeri mirror-work jackets, embroidered tote bags, silver tribal jewellery, wooden puppets (Kathputli), and yellow sandstone souvenirs.',
    duration: '2 Hours',
    timings: '10:00 AM – 9:00 PM Daily • Evening lights bring the bazaars to life',
    bestTime: 'Evening Stroll (5:00 PM – 8:30 PM)',
    highlightsText: 'Mirror-Work Jackets & Bags, Kathputli Puppets, Camel Leather & Silver Jewellery',
    highlights: [
      'Authentic Barmeri mirror-work textiles & hand-embroidered bags',
      'Traditional Kathputli wooden puppets and camel-leather craft',
      'Zero-pressure artisan introductions with no middleman commissions',
    ],
    insiderTip:
      'With Shekhawat Tours, you shop directly from authentic local artisans with zero middleman or driver commissions.',
    location: 'Sadar Bazaar & Fort Lanes',
    inclusions: ['Local artisan introductions', 'Zero-commission honest guidance', 'City cab drop & pickup'],
    image: '/assets/places/jsm-6-1.jpg',
    photos: [
      '/assets/places/jsm-6-1.jpg',
      '/assets/places/jsm-6-2.jpg',
      '/assets/places/jsm-6-3.jpg',
      '/assets/places/jsm-6-4.jpg',
    ],
    fallbackImage: IMAGES.heritage,
  },
  {
    id: 'jsm-vyas-chhatri',
    categoryId: 'sightseeing',
    subCategory: 'Lakes, Sunsets & Bazaars',
    badgeLabel: 'Iconic Sunset Point',
    title: 'Vyas Chhatri',
    tagline: '“Sacred Domes Framing the Golden City at Twilight.”',
    description:
      'Dedicated to Sage Veda Vyasa, the author of the Mahabharata, this cluster of exquisitely carved golden sandstone cenotaphs sits on a hilltop offering one of the most celebrated sunset views of Jaisalmer Fort.',
    duration: '1 Hour',
    timings: '8:00 AM – 7:00 PM Daily • Arrive by 5:15 PM for sunset photography',
    bestTime: '5:15 PM – 6:45 PM',
    highlightsText: 'Rajasthani Dome Carvings, Uninterrupted View of Sonar Quila, Sunset Glow',
    highlights: [
      'Intricately carved Rajasthani sandstone domes on a quiet ridge',
      'Direct uninterrupted view of illuminated Jaisalmer Fort',
      'Effortless 10-minute drive from city hotels',
    ],
    insiderTip:
      'Just 2 km from the city center — an effortless 10-minute drive for unforgettable evening photos.',
    location: 'Bada Bagh Road, Jaisalmer',
    inclusions: ['Quick sunset cab transfer', 'Flexible twilight photo halt'],
    image: '/assets/places/jsm-9-1.jpg',
    photos: ['/assets/places/jsm-9-1.jpg', '/assets/places/jsm-9-2.jpg'],
    fallbackImage: IMAGES.sightseeing,
  },
  {
    id: 'jsm-kuldhara-village',
    categoryId: 'sightseeing',
    subCategory: 'Ancient Ruins & Temples',
    badgeLabel: '200-Year-Old Mystery',
    title: 'Kuldhara Heritage Village',
    tagline: '“Whispers of a Vanished Civilization Frozen in Desert Time.”',
    description:
      'Established in the 13th century by prosperous Paliwal Brahmins who mastered desert agriculture, Kuldhara and 83 surrounding villages were mysteriously abandoned overnight in 1825 to protect a village maiden from a tyrannical minister.',
    duration: '1 – 1.5 Hours',
    timings: '8:00 AM – 6:00 PM Daily • Ideal afternoon stop en route to Sam Sand Dunes',
    bestTime: 'Afternoon en route to Sam Dunes',
    highlightsText: 'Ancient Grid-Planned Stone Houses, Old Stepwell, Restored Heritage Dwellings',
    highlights: [
      'Remarkably well-planned 13th-century stone street grid',
      'Restored Paliwal courtyard homes and ancient stepwell',
      'Seamless en-route stop before evening Sam Sand Dunes safari',
    ],
    insiderTip:
      'Climb onto the elevated ruins near the temple for a sweeping view of the entire ancient township.',
    location: '18 km West of Jaisalmer',
    inclusions: ['Private AC cab en route to Sam Dunes', 'Historical storytelling & photo halt'],
    image: '/assets/places/hd-jsm-7.jpg',
    photos: [
      '/assets/places/hd-jsm-7.jpg',
      '/assets/places/jsm-7-1.jpg',
      '/assets/places/jsm-7-2.jpg',
      '/assets/places/jsm-7-3.jpg',
      '/assets/places/jsm-7-4.jpg',
    ],
    fallbackImage: IMAGES.sightseeing,
  },
  {
    id: 'jsm-khaba-fort',
    categoryId: 'sightseeing',
    subCategory: 'Ancient Ruins & Temples',
    badgeLabel: 'Offbeat Desert Citadel',
    title: 'Khaba Fort',
    tagline: '“A Solitary Sandstone Fortress Watching Over Peacock-Filled Desert Plains.”',
    description:
      'Once inhabited by the Paliwal Brahmins alongside Kuldhara, this 13th-century hilltop fortress stands dramatically over rocky desert plains. Today, its restored courtyard houses a fascinating geological museum with marine fossils proving the Thar was once an ancient sea.',
    duration: '1 Hour',
    timings: '9:00 AM – 5:30 PM Daily • Peaceful, crowd-free heritage experience',
    bestTime: 'Late Afternoon',
    highlightsText: 'Ancient Marine Fossil Museum, Panoramic Rooftop Ramparts, Wild Peacocks',
    highlights: [
      'Geological marine fossil museum from the ancient Tethys Sea',
      'Quiet 360° hilltop ramparts overlooking abandoned desert plains',
      'Flocks of wild Indian peacocks around the fort base',
    ],
    insiderTip:
      'Spot dozens of wild Indian peacocks gathering around the fort base during late afternoon.',
    location: '32 km from Jaisalmer (Near Sam)',
    inclusions: ['Private AC cab transfer', 'Seamless pairing with Kuldhara & Sam Dunes'],
    image: '/assets/places/hd-jsm-8.jpg',
    photos: [
      '/assets/places/hd-jsm-8.jpg',
      '/assets/places/jsm-8-1.jpg',
      '/assets/places/jsm-8-2.jpg',
      '/assets/places/jsm-8-3.jpg',
    ],
    fallbackImage: IMAGES.sightseeing,
  },
  {
    id: 'jsm-amar-sagar',
    categoryId: 'sightseeing',
    subCategory: 'Ancient Ruins & Temples',
    badgeLabel: '17th-Century Lake Temple',
    title: 'Amar Sagar Jain Temple',
    tagline: '“Intricate Golden Stone Poetry Beside a Tranquil Royal Oasis.”',
    description:
      'Situated beside the historic Amar Sagar Lake built by Maharawal Amar Singh in 1688 AD, this magnificent Jain temple dedicated to Lord Parshwanath showcases towering carved shikharas, sculpted elephants, and serene courtyards.',
    duration: '45 Minutes',
    timings: '7:00 AM – 6:00 PM Daily • Easily combined with Bada Bagh & Lodurva',
    bestTime: 'Morning or Late Afternoon',
    highlightsText: 'Carved Sandstone Shikhara, Sculpted Stone Elephants, Amar Sagar Palace Ruins',
    highlights: [
      'Delicately carved golden sandstone Parshwanath Jain Temple',
      'Sculpted stone elephants and peaceful pillared courtyard',
      'Historic 17th-century Amar Sagar Lake & palace ruins',
    ],
    insiderTip:
      'Dress modestly (shoulders & knees covered) and remove leather items before entering the inner temple sanctum.',
    location: '7 km West of Jaisalmer',
    inclusions: ['Private AC cab transfer', 'Combined Bada Bagh & Lodurva loop'],
    image: '/assets/places/jsm-10-1.jpg',
    photos: ['/assets/places/jsm-10-1.jpg', '/assets/places/jsm-10-2.jpg'],
    fallbackImage: IMAGES.heritage,
  },
  {
    id: 'jsm-lodurva-temple',
    categoryId: 'sightseeing',
    subCategory: 'Ancient Ruins & Temples',
    badgeLabel: 'Ancient Capital Heritage',
    title: 'Lodurva Jain Temple',
    tagline: '“Where Ancient Capital Ruins Guard a Masterpiece of Carved Stone.”',
    description:
      'Before Jaisalmer was founded in 1156 AD, Lodurva was the ancient Bhati capital. Its famed Parshwanath Jain Temple is renowned across India for its breathtakingly ornate Toran (entrance arch), perforated stone lattice screens, and the sacred Kalpavriksha tree.',
    duration: '1 Hour',
    timings: '6:30 AM – 7:00 PM Daily • Best visited in the morning',
    bestTime: 'Morning (8:00 AM – 11:30 AM)',
    highlightsText: 'Ornate Stone Toran Archway, Lattice Stone Carvings, Sacred Kalpavriksha',
    highlights: [
      'Masterpiece hanging stone Toran entrance arch',
      'Perforated sandstone latticework and ancient Bhati capital ruins',
      'Sacred metallic Kalpavriksha wish-fulfilling tree inside the temple',
    ],
    insiderTip:
      'Notice the hanging stone Toran arch at the entrance — every millimeter is carved from solid yellow sandstone.',
    location: '15 km Northwest of Jaisalmer',
    inclusions: ['Private AC cab transfer', 'Combinable with Amar Sagar & Bada Bagh'],
    image: '/assets/places/hd-jsm-11.jpg',
    photos: [
      '/assets/places/hd-jsm-11.jpg',
      '/assets/places/jsm-11-1.jpg',
      '/assets/places/jsm-11-2.jpg',
      '/assets/places/jsm-11-3.jpg',
      '/assets/places/jsm-11-4.jpg',
    ],
    fallbackImage: IMAGES.heritage,
  },
  {
    id: 'jsm-tanot-mata',
    categoryId: 'sightseeing',
    subCategory: 'Border & War Heritage',
    badgeLabel: 'Sacred Miracle Shrine',
    title: 'Tanot Mata Temple',
    tagline: '“The Divine Shield of the Thar — Where Faith Stopped 3,000 Bombs.”',
    description:
      'Located close to the Indo-Pak border, Shri Mateshwari Tanot Rai Temple is revered by soldiers and devotees alike. During the 1965 and 1971 wars, hundreds of shells fell near the temple without exploding. Today, the temple is proudly maintained by the Border Security Force (BSF).',
    duration: 'Full-Day Border Circuit (8–9 Hours)',
    timings: '6:00 AM – 8:00 PM Daily • Morning & Evening Aarti by BSF Jawans',
    bestTime: '7:30 AM Departure from Jaisalmer',
    highlightsText: 'BSF-Maintained Shrine, Unexploded 1965 War Shells Museum, Vijay Stambh',
    highlights: [
      'Sacred shrine maintained and served by BSF soldiers',
      'Museum displaying live unexploded 1965 war shells',
      'Vijay Stambh victory pillar & serene Thar highway drive',
    ],
    insiderTip:
      'Start early from Jaisalmer (around 7:30 AM) so you can comfortably cover Tanot Mata, Border Zero Line, and Longewala in one smooth day trip.',
    location: '120 km from Jaisalmer',
    inclusions: ['Private AC sedan or Innova Crysta', 'Experienced border highway driver', 'Fuel & tolls'],
    image: '/assets/places/jsm-12-1.jpg',
    photos: [
      '/assets/places/jsm-12-1.jpg',
      '/assets/places/jsm-12-2.jpg',
      '/assets/places/jsm-12-3.jpg',
    ],
    fallbackImage: IMAGES.hero,
  },
  {
    id: 'jsm-longewala-memorial',
    categoryId: 'sightseeing',
    subCategory: 'Border & War Heritage',
    badgeLabel: '1971 War Heroism',
    title: 'Longewala War Memorial',
    tagline: '“Saluting the 120 Bravehearts Who Rewrote History in the Thar Desert.”',
    description:
      'Site of the legendary December 1971 Battle of Longewala where 120 Indian soldiers led by Major Kuldip Singh Chandpuri held off a massive armoured tank regiment overnight. Walk through real desert bunkers, captured enemy tanks, and the Army museum.',
    duration: 'Full-Day Border Circuit (8–9 Hours)',
    timings: '8:00 AM – 6:00 PM Daily • Patriotic experience for all ages',
    bestTime: 'Combined with Tanot Mata Day Trip',
    highlightsText: 'Captured Battle Tanks, Original Desert Bunkers, Jai Jawan Monument & Audio-Visual Show',
    highlights: [
      'Captured T-59 battle tanks & original 1971 desert bunkers',
      'Indian Army War Museum & patriotic audio-visual theater',
      'Seamless round-trip highway circuit with Tanot Mata Temple',
    ],
    insiderTip:
      'Carry sunglasses, sunscreen, and a hat as the open desert memorial gets bright during midday.',
    location: '115 km from Jaisalmer',
    inclusions: ['Private AC cab (260 km round trip)', 'Experienced desert highway chauffeur', 'Flexible museum halt'],
    image: '/assets/places/hd-jsm-13.jpg',
    photos: [
      '/assets/places/hd-jsm-13.jpg',
      '/assets/places/jsm-13-1.jpg',
      '/assets/places/jsm-13-2.jpg',
      '/assets/places/jsm-13-3.jpg',
      '/assets/places/jsm-13-4.jpg',
    ],
    fallbackImage: IMAGES.hero,
    featured: true,
  },
  {
    id: 'jsm-border-zero-line',
    categoryId: 'sightseeing',
    subCategory: 'Border & War Heritage',
    badgeLabel: 'International Border Point',
    title: 'Indo-Pak Border Zero Line',
    tagline: '“Stand at the Edge of the Nation — Where Patriotism Echoes Across the Dunes.”',
    description:
      'Experience the thrilling opportunity to visit the actual India-Pakistan international border pillar (Zero Line) near Tanot. Witness BSF border patrols, the grand Welcome Gate, and endless desert horizons.',
    duration: 'Full-Day Border Circuit (With Permit)',
    timings: '9:00 AM – 5:00 PM (Subject to BSF Border Guidelines) • Carry Original Govt. ID',
    bestTime: 'Morning Permit Clearance via Tanot',
    highlightsText: 'Zero Line Border Pillar, Welcome to Indo-Pak Border Gate, Desert Border Horizon',
    highlights: [
      'Actual India–Pakistan International Border Pillar (BP 609 / Zero Line)',
      'Grand Welcome to Indo-Pak Border Gate & BSF outpost views',
      'Complete BSF permit paperwork assistance by Shekhawat Tours',
    ],
    insiderTip:
      'Mandatory: Every visitor must carry original Aadhaar Card / Passport for BSF entry clearance; Shekhawat Tours assists you with the entire permit process.',
    location: '140 km from Jaisalmer (Via Tanot)',
    inclusions: ['Private AC cab & driver', 'BSF border permit guidance', 'Tanot & Longewala combo option'],
    image: '/assets/places/jsm-14-1.jpg',
    photos: [
      '/assets/places/jsm-14-1.jpg',
      '/assets/places/jsm-14-2.jpg',
      '/assets/places/jsm-14-3.jpg',
    ],
    fallbackImage: IMAGES.hero,
  },

  // =========================================================================
  // 01. CAMEL SAFARI
  // =========================================================================
  {
    id: 'camel-sunset-safari',
    categoryId: 'camel-safari',
    subCategory: 'Sunset Safari',
    badgeLabel: 'Signature Sunset Ride',
    title: 'Golden Sunset Camel Safari',
    tagline: '“Unhurried Hoofbeats Across Liquid-Gold Thar Ridges at Dusk.”',
    description:
      'Ride well-cared-for, traditionally adorned camels across undisturbed dune ridges as the Thar turns liquid gold, pausing on a private crest for freshly brewed masala chai.',
    duration: '2.5 – 3 Hours',
    timings: '4:00 PM – 7:00 PM Daily • Best from October to March',
    bestTime: '4:00 PM – 7:00 PM',
    highlightsText: 'One Camel Per Guest, Non-Crowded Sunset Dune, Fresh Desert Chai & Snacks',
    highlights: [
      'One camel per traveler with personal third-generation local handler',
      'Quiet non-crowded sunset viewpoint on golden sand',
      'Freshly brewed desert chai and local snacks on the dunes',
      'Optional hotel pickup and drop from Jaisalmer city',
    ],
    insiderTip:
      'Choose our quiet non-touristic Khuri or inner-Sam crest trail to watch the sun dip below virgin dunes without loudspeaker noise.',
    location: 'Sam & Quiet Khuri Sand Dunes',
    inclusions: ['Trained camel & local handler', 'Dune sunset halt', 'Evening tea & snacks', 'Safety assistance'],
    image: IMAGES.camelSafari,
    photos: [IMAGES.camelSafari, '/assets/places/thar-0-2.jpg', IMAGES.hero],
    fallbackImage: IMAGES.camelSafari,
    featured: true,
  },
  {
    id: 'camel-sunrise-safari',
    categoryId: 'camel-safari',
    subCategory: 'Sunrise Safari',
    badgeLabel: 'Virgin Morning Dunes',
    title: 'Dawn Sunrise Dune Safari',
    tagline: '“Crisp Desert Air & Footstep-Free Rippled Sand at First Light.”',
    description:
      'Step onto untouched dunes at first light before footsteps mark the ridges. Ideal for photographers, families, and travelers who prefer cool, tranquil desert mornings.',
    duration: '2.5 Hours',
    timings: '5:45 AM – 8:30 AM Daily • Crisp golden morning light',
    bestTime: '5:45 AM – 8:30 AM',
    highlightsText: 'Untouched Rippled Sand, Desert Wildlife Tracks, Warm Post-Ride Breakfast',
    highlights: [
      'Untouched rippled sand dunes in soft golden morning light',
      'Spotting desert fox, beetle tracks, and soaring desert eagles',
      'Traditional warm breakfast and chai served after the ride',
    ],
    insiderTip:
      'Bring a light windbreaker in winter mornings (Nov–Feb) — sunrise air on the dunes is refreshingly cool before the sun warms the sand.',
    location: 'Sam & Khuri Dune Ridges',
    inclusions: ['Dedicated camel & handler', 'Morning chai & desert breakfast', 'Dune ridge trail'],
    image: IMAGES.hero,
    photos: [IMAGES.hero, IMAGES.camelSafari],
    fallbackImage: IMAGES.camelSafari,
  },
  {
    id: 'camel-overnight-stars',
    categoryId: 'camel-safari',
    subCategory: 'Overnight Safari',
    badgeLabel: 'Open-Sky Stargazing',
    title: 'Overnight Safari Under the Stars',
    tagline: '“Wood-Fire Rajasthani Dinner, Cozy Charpais & a Million Desert Stars.”',
    description:
      'Venture deep into secluded non-touristic dunes by camel, watch dinner cooked fresh over glowing embers, and sleep in crisp cozy bedding under a crystal-clear Milky Way canopy.',
    duration: '18 Hours (Overnight)',
    timings: '3:00 PM Departure – 9:30 AM Return Next Morning',
    bestTime: 'October – March',
    highlightsText: 'Deep Non-Touristic Dunes, Wood-Fire Dinner, Clean Charpai Bedding & Sunrise Breakfast',
    highlights: [
      'Deep desert route away from road lights and commercial crowds',
      'Freshly prepared Rajasthani vegetarian fire-cooked dinner',
      'Clean charpai cots, thick quilts, and morning sunrise breakfast',
    ],
    insiderTip:
      'Schedule this around a New Moon night for breathtaking naked-eye views of the Milky Way arching across the Thar.',
    location: 'Deep Thar Non-Touristic Dunes',
    inclusions: ['4x4 transfer to desert trailhead', 'Camel ride', 'Dinner & breakfast', 'Clean desert bedding & mineral water'],
    image: '/assets/places/thar-0-1.jpg',
    photos: ['/assets/places/thar-0-1.jpg', IMAGES.camelSafari, IMAGES.desertCamp],
    fallbackImage: IMAGES.desertCamp,
    featured: true,
  },
  {
    id: 'camel-village-trail',
    categoryId: 'camel-safari',
    subCategory: 'Full-Day Trail',
    badgeLabel: 'Cultural Desert Trek',
    title: 'Non-Touristic Desert Village Safari',
    tagline: '“Slow Desert Journeys Through Traditional Mud-Wall Dhanis & Oases.”',
    description:
      'Explore remote dhanis (desert settlements), desert oasis pools, and rolling dunes with shaded lunch breaks under Khejri trees and unhurried cultural conversations.',
    duration: '6 – 7 Hours',
    timings: '9:00 AM – 4:00 PM • Private customizable pace',
    bestTime: '9:00 AM – 4:00 PM',
    highlightsText: 'Traditional Pastoral Hamlets, Khejri-Shade Desert Lunch, Private Guide',
    highlights: [
      'Guided visit to traditional Thar pastoral hamlets',
      'Freshly cooked desert lunch under Khejri tree shade',
      'Private pace customized for couples, families, or small groups',
    ],
    insiderTip:
      'Wear breathable cotton sleeves and a wide-brim hat — your cameleer paces the ride gently with shaded tea stops.',
    location: 'Remote Thar Villages, Jaisalmer',
    inclusions: ['Camel safari & local guide', 'Village trail', 'Fresh lunch & bottled water', 'Jeep transfer'],
    image: IMAGES.camelSafari,
    photos: [IMAGES.camelSafari, '/assets/places/jsm-7-1.jpg'],
    fallbackImage: IMAGES.camelSafari,
  },

  // =========================================================================
  // 02. DESERT CAMP — SAM & KHURI LUXURY TENTS & GROUP CAMPS
  // =========================================================================
  {
    id: 'camp-family-swiss-tent',
    categoryId: 'desert-camp',
    subCategory: 'Luxury Swiss Tent',
    badgeLabel: 'Family Royal Retreat',
    title: 'Luxury Swiss Tent Stay & Folk Night for Families',
    tagline: '“Royal Comfort for Elders, Safe Fun for Kids & Cultural Magic for All.”',
    description:
      'Stay in spacious, attached-bath luxury Swiss tents with traditional Rajasthani welcome (Tikka & Aarti), gentle sunset camel rides, Kalbeliya & Bhavai pot-balance folk dances, and a hygienic buffet dinner.',
    duration: '1 Night / 2 Days',
    timings: 'Check-in 3:30 PM • Check-out 10:00 AM Next Morning',
    bestTime: 'October – March (Open Year-Round)',
    highlightsText: 'Attached-Bath Swiss Tents, Kalbeliya & Bhavai Folk Dance, Safe Family Camel Ride',
    highlights: [
      'Spacious insulated Swiss tents with clean attached modern bathrooms',
      'Traditional Tikka, Aarti & Dhol welcome with refreshments',
      'Live Kalbeliya, Bhavai pot-balance dance & Manganiyar folk music',
      'Hygienic Rajasthani gala dinner and morning breakfast buffet',
    ],
    insiderTip:
      'Elders and young children who prefer not to ride camels can reach the sunset dunes comfortably in our 4x4 safari jeep.',
    location: 'Sam Sand Dunes Luxury Camp',
    inclusions: ['Luxury Swiss tent with attached bath', 'Sunset camel safari', 'Cultural folk evening', 'Dinner & breakfast'],
    image: '/assets/places/thar-1-1.jpg',
    photos: [
      '/assets/places/thar-1-1.jpg',
      '/assets/places/thar-1-2.jpg',
      '/assets/places/thar-1-3.jpg',
    ],
    fallbackImage: IMAGES.desertCamp,
    featured: true,
  },
  {
    id: 'camp-group-bonfire-gala',
    categoryId: 'desert-camp',
    subCategory: 'Family & Group Camp',
    badgeLabel: 'Group & Corporate Gatherings',
    title: 'Starlit Bonfire Nights, DJ & Grand Group Desert Camps',
    tagline: '“Warm Bonfires, Live Folk Rhythms & Unforgettable Nights Together in the Thar.”',
    description:
      'Whether you are a college batch, wedding party, corporate team, or large tour group, we organize multi-jeep dune convoys, private bonfire circles right on the dunes, live Manganiyar folk music, and synchronized tent accommodations.',
    duration: 'Full-Day or Overnight',
    timings: 'Customizable Full-Day & Overnight Group Arrangements',
    bestTime: 'October – March',
    highlightsText: 'Multi-Jeep Convoy, Private Group Bonfire on Dunes, Live Folk Music & Gala Dinner',
    highlights: [
      'Synchronized adjacent cluster tents in the same courtyard',
      'Multi-jeep desert sunset convoy & private dune bonfire circle',
      'Live Manganiyar folk concert, DJ night & grand buffet dining',
    ],
    insiderTip:
      'Book early during peak winter months (December–January) so all your group tents are arranged side-by-side in the same courtyard.',
    location: 'Sam & Khuri Group Camps',
    inclusions: ['Cluster Swiss tents', 'Private bonfire & cultural gala', 'Dinner & breakfast', 'Group transport option'],
    image: '/assets/places/thar-3-1.jpg',
    photos: [
      '/assets/places/thar-3-1.jpg',
      '/assets/places/thar-3-2.jpg',
      '/assets/places/thar-3-3.jpg',
    ],
    fallbackImage: IMAGES.desertCamp,
    featured: true,
  },
  {
    id: 'camp-royal-maharaja',
    categoryId: 'desert-camp',
    subCategory: 'Royal Glamping',
    badgeLabel: 'Honeymoon & VIP Glamping',
    title: 'Royal Maharaja Glamping Suite',
    tagline: '“Private Verandas, Climate-Controlled Canvas & Lantern-Lit Table Service.”',
    description:
      'Designed for honeymooners and luxury seekers: expansive heritage-draped tents with teak furniture, AC & winter heating, private dune veranda, and candlelit multi-course Rajasthani dining.',
    duration: '1 Night / 2 Days',
    timings: 'Check-in 3:00 PM • Check-out 10:30 AM',
    bestTime: 'October – March',
    highlightsText: 'AC & Heated Suite Tent, Private Jeep & Camel Combo, Curated Thali Dining',
    highlights: [
      'Air-conditioned & heated Maharaja suite tent with private sit-out',
      'Private sunset 4x4 jeep & camel safari combo included',
      'Curated multi-course Rajasthani thali dining under brass lanterns',
    ],
    insiderTip:
      'Request a corner ridge-facing Maharaja suite in advance for unobstructed dawn views right from your sit-out veranda.',
    location: 'Prime Sam Dunes Ridge',
    inclusions: ['Maharaja AC Suite Tent', 'Jeep & camel safari', 'Folk evening', 'All meals & refreshments'],
    image: IMAGES.desertCamp,
    photos: [IMAGES.desertCamp, '/assets/places/thar-1-2.jpg', IMAGES.heritage],
    fallbackImage: IMAGES.desertCamp,
  },
  {
    id: 'camp-khuri-quiet',
    categoryId: 'desert-camp',
    subCategory: 'Khuri Dunes Camp',
    badgeLabel: 'Peaceful Non-Touristic Camp',
    title: 'Khuri Quiet Dunes Heritage Camp',
    tagline: '“Acoustic Folk Melodies & Pure Desert Silence Away from Commercial Crowds.”',
    description:
      'Set 45 km south of Jaisalmer near traditional Khuri village, offering serene golden dunes, warm mud-plaster cottages and canvas tents, and authentic home-style Marwari hospitality.',
    duration: '1 Night / 2 Days',
    timings: 'Check-in 3:30 PM • Check-out 10:00 AM',
    bestTime: 'October – March',
    highlightsText: 'Unspoiled Quiet Dunes, Acoustic Manganiyar Fire Circle, Mud Cottage or Swiss Tent',
    highlights: [
      'Unspoiled tranquil dunes with dramatic dark night skies',
      'Authentic acoustic Manganiyar singing around a quiet fire',
      'Choice of traditional mud cottage or Swiss canvas tent',
    ],
    insiderTip:
      'Ideal for international travelers and families who prefer serene acoustic folk music over loud commercial DJ camps.',
    location: 'Khuri Sand Dunes (45 km South)',
    inclusions: ['Cottage or Swiss tent', 'Camel sunset ride', 'Acoustic folk night', 'Dinner & morning breakfast'],
    image: IMAGES.hero,
    photos: [IMAGES.hero, '/assets/places/thar-1-3.jpg'],
    fallbackImage: IMAGES.desertCamp,
  },

  // =========================================================================
  // 04. ADVENTURE — DUNE BASHING, QUAD BIKING, PARASAILING & SANDBOARDING
  // =========================================================================
  {
    id: 'adv-jeep-quad-parasailing',
    categoryId: 'adventure',
    subCategory: 'Thrill Combo',
    badgeLabel: 'Friends Thrill & Adventure',
    title: '4x4 Jeep Dune Bashing, Quad Biking & Parasailing',
    tagline: '“High-Octane Thar Thrills — Conquer Steep Sand Dunes & Soar the Desert Sky.”',
    description:
      'Built for adventure lovers and friend squads! Grip tight as expert desert drivers race 4x4 open jeeps across steep sand dunes, take control of powerful ATV Quad Bikes, and fly high above the golden sands with desert parasailing.',
    duration: '2 – 2.5 Hours (Full Adventure Slot)',
    timings: 'Morning (7:30 AM – 10:30 AM) or Sunset Session (4:00 PM – 6:30 PM)',
    bestTime: 'Morning or Sunset Session',
    highlightsText: '4x4 Open Jeep Dune Bashing, ATV Quad Biking, Desert Parasailing & Sunset Reels',
    highlights: [
      'High-ridge 4x4 open jeep dune bashing with veteran off-road drivers',
      'Self-drive ATV Quad Biking across sand tracks with helmets',
      'Desert parasailing high over the golden waves of Sam Dunes',
      'Action photo and sunset reel halts atop the tallest ridge',
    ],
    insiderTip:
      'Keep phones/cameras secured in zip pockets during high-speed jeep bashing and wear sunglasses to shield against blowing sand.',
    location: 'Sam Adventure Zone, Jaisalmer',
    inclusions: ['Private 4x4 Thar/Gypsy jeep', 'ATV & parasailing coordination', 'Safety gear & certified crew'],
    image: '/assets/places/thar-2-1.jpg',
    photos: [
      '/assets/places/thar-2-1.jpg',
      '/assets/places/thar-2-2.jpg',
      '/assets/places/thar-2-3.jpg',
    ],
    fallbackImage: IMAGES.adventure,
    featured: true,
  },
  {
    id: 'adv-open-jeep-safari',
    categoryId: 'adventure',
    subCategory: 'Jeep Dune Bashing',
    badgeLabel: 'Private 4x4 Off-Road',
    title: 'Private 4x4 Thar Jeep Dune Bashing',
    tagline: '“Roller-Coaster Golden Slopes & Panoramic Sunset Stops in an Open 4x4.”',
    description:
      'Strap into an open-top 4x4 desert jeep piloted by veteran Thar off-road drivers for sweeping dune crests, drifting slopes, and custom thrill levels from family-gentle to full adrenaline.',
    duration: '45 – 60 Minutes',
    timings: '7:30 AM – 6:30 PM • Peak thrill at 4:30 PM Sunset',
    bestTime: '4:00 PM – 6:30 PM',
    highlightsText: 'Private 4x4 Jeep (6 Pax), Custom Thrill Intensity, Highest Sam Sunset Point',
    highlights: [
      'Private 4x4 off-road jeep seating up to 6 guests',
      'Custom thrill level (family-gentle or full adrenaline)',
      'Sunset stop atop the highest Sam dune ridge for photos',
    ],
    insiderTip:
      'Ask our driver for the smooth family slope mode if traveling with elders or toddlers — still breathtaking views with gentle crests.',
    location: 'Sam Sand Dunes, Jaisalmer',
    inclusions: ['Private 4x4 open safari jeep', 'Expert desert off-road driver', 'Dune viewpoint halt'],
    image: '/assets/places/fleet-5-1.jpg',
    photos: ['/assets/places/fleet-5-1.jpg', IMAGES.adventure, '/assets/places/thar-2-1.jpg'],
    fallbackImage: IMAGES.adventure,
  },
  {
    id: 'adv-parasailing-solo',
    categoryId: 'adventure',
    subCategory: 'Air Sports',
    badgeLabel: 'Aerial Desert Views',
    title: 'Desert Parasailing & Paramotoring',
    tagline: '“Lift Gently Off the Dunes Into Endless Golden Horizons.”',
    description:
      'Soar above endless golden waves of the Thar Desert with certified pilots and inspected harnesses — choosing between jeep-towed parasailing or motorized tandem paramotoring.',
    duration: '15 – 25 Minutes Flight',
    timings: '7:00 AM – 10:30 AM & 4:00 PM – 6:00 PM (Weather Permitting)',
    bestTime: 'Calm Morning Wind (7:30 AM)',
    highlightsText: 'Certified Pilots, Jeep Parasailing or Tandem Paramotor, Aerial GoPro Option',
    highlights: [
      'Certified desert pilots and inspected flight harnesses',
      'Jeep-towed parasailing or motorized tandem paramotor option',
      'Optional GoPro aerial video capture of your desert flight',
    ],
    insiderTip:
      'Morning wind conditions between 7:30 AM and 9:30 AM are smoothest for longer, ultra-steady tandem paramotor flights.',
    location: 'Sam Air Sports Strip, Jaisalmer',
    inclusions: ['Certified flight crew', 'All harness & safety gear', 'Pre-flight briefing'],
    image: '/assets/places/thar-2-3.jpg',
    photos: ['/assets/places/thar-2-3.jpg', IMAGES.hero],
    fallbackImage: IMAGES.adventure,
  },
  {
    id: 'adv-sandboarding',
    categoryId: 'adventure',
    subCategory: 'Sandboarding',
    badgeLabel: 'Eco Desert Sport',
    title: 'Dune Sandboarding & Ridge Trek',
    tagline: '“Carve Smooth Lines Down Steep Virgin Golden Slip-Faces.”',
    description:
      'Stand up or sit-glide down towering untouched sand slopes with waxed desert sandboards — an exhilarating, eco-friendly desert thrill for teens, couples, and families.',
    duration: '2 Hours',
    timings: '7:30 AM or 4:30 PM Daily',
    bestTime: '7:30 AM or 4:30 PM',
    highlightsText: 'Waxed Desert Sandboards, Beginner Slope Coaching, Chilled Dune Refreshments',
    highlights: [
      'Waxed hardwood & composite boards for smooth gliding',
      'Beginner coaching on gentle slopes before tall ridges',
      'Chilled refreshments served on the dune crest',
    ],
    insiderTip:
      'Go barefoot on warm fine sand — it gives you natural grip climbing back up the dune crest and feels wonderful.',
    location: 'Virgin Slip-Face Dunes, Sam / Khuri',
    inclusions: ['Sandboard rental & wax', 'Instructor guidance', 'Refreshments'],
    image: '/assets/places/thar-2-2.jpg',
    photos: ['/assets/places/thar-2-2.jpg', IMAGES.camelSafari],
    fallbackImage: IMAGES.adventure,
  },

  // =========================================================================
  // 05. EXOTIC TOURS — PAN-RAJASTHAN ROYAL CIRCUITS + DEEP THAR EXPERIENCES
  // =========================================================================
  {
    id: 'raj-jaipur',
    categoryId: 'exotic-tours',
    subCategory: 'Pan-Rajasthan Circuits',
    badgeLabel: 'The Pink City',
    title: 'Jaipur',
    tagline: '“Painted in Royal Pink — Where Palaces, Forts & Vibrant Bazaars Come Alive.”',
    description:
      "Founded in 1727 by Maharaja Sawai Jai Singh II, Jaipur is India's first planned city and part of the world-famous Golden Triangle. Its terracotta-pink old city walls, hilltop forts, and royal observatories dazzle every visitor.",
    duration: '2 – 3 Days Ideal Stay',
    timings: 'Ideal Stay: 2 to 3 Days • Best Season: October to March',
    bestTime: 'October – March',
    highlightsText: 'Amber Fort, Hawa Mahal, City Palace, Jantar Mantar, Nahargarh Sunset & Johari Bazaar',
    highlights: [
      'Hilltop Amber Fort & iconic Hawa Mahal facade',
      'Royal City Palace & UNESCO Jantar Mantar observatory',
      'Nahargarh Fort illuminated city sunset & Johari Bazaar',
    ],
    insiderTip:
      'Visit Amber Fort right at 8:00 AM opening to beat crowds, and enjoy sunset views over the illuminated city from Nahargarh Fort.',
    location: 'Capital of Rajasthan',
    inclusions: ['Dedicated AC car & English/Hindi chauffeur', 'Hotel & guide curation', 'Seamless Jaisalmer–Jaipur circuit'],
    image: 'https://images.unsplash.com/photo-1599661046289-e31897846e41?auto=format&fit=crop&w=1600&q=85',
    photos: [
      'https://images.unsplash.com/photo-1599661046289-e31897846e41?auto=format&fit=crop&w=1600&q=85',
      IMAGES.heritage,
    ],
    fallbackImage: IMAGES.heritage,
    featured: true,
  },
  {
    id: 'raj-udaipur',
    categoryId: 'exotic-tours',
    subCategory: 'Pan-Rajasthan Circuits',
    badgeLabel: 'The City of Lakes',
    title: 'Udaipur',
    tagline: '“The Venice of the East — Shimmering Lakes, Marble Palaces & Eternal Romance.”',
    description:
      'Founded in 1559 by Maharana Udai Singh II amidst the lush Aravalli Hills, Udaipur is celebrated worldwide as one of the most romantic heritage cities, famous for its interconnected lakes and white marble palaces.',
    duration: '2 – 3 Days Ideal Stay',
    timings: 'Ideal Stay: 2 to 3 Days • Best Season: September to March',
    bestTime: 'September – March',
    highlightsText: 'City Palace, Lake Pichola Boat Ride, Jag Mandir, Fateh Sagar, Saheliyon Ki Bari & Sajjangarh',
    highlights: [
      'Grand Mewar City Palace overlooking Lake Pichola',
      'Golden-hour Lake Pichola boat ride to Jag Mandir Island',
      'Fateh Sagar Lake, Saheliyon Ki Bari & Monsoon Palace views',
    ],
    insiderTip:
      'Take the late afternoon boat ride on Lake Pichola stopping at Jag Mandir Island just as the City Palace lights turn on.',
    location: 'Mewar Region, Southern Rajasthan',
    inclusions: ['Private AC chauffeur-driven circuit', 'Lake-view boutique stay curation', 'Custom pacing via Jodhpur/Ranakpur'],
    image: 'https://images.unsplash.com/photo-1615836245337-f5b9b2303f10?auto=format&fit=crop&w=1600&q=85',
    photos: [
      'https://images.unsplash.com/photo-1615836245337-f5b9b2303f10?auto=format&fit=crop&w=1600&q=85',
      IMAGES.heritage,
    ],
    fallbackImage: IMAGES.heritage,
  },
  {
    id: 'raj-jodhpur',
    categoryId: 'exotic-tours',
    subCategory: 'Pan-Rajasthan Circuits',
    badgeLabel: 'The Blue City',
    title: 'Jodhpur',
    tagline: '“Indigo Lanes Beneath a Mighty Fortress — The Proud Heart of Marwar.”',
    description:
      'Founded in 1459 by Rao Jodha, Jodhpur is dominated by the colossal Mehrangarh Fort rising 400 feet above a sea of indigo-painted houses. Known as the Sun City, it bridges the Aravalli hills and the Thar Desert.',
    duration: '1 – 2 Days Ideal Stay',
    timings: 'Ideal Stay: 1 to 2 Days • Gateway between Jaisalmer & Udaipur/Jaipur',
    bestTime: 'October – March',
    highlightsText: 'Mehrangarh Fort, Umaid Bhawan Palace, Jaswant Thada, Toorji Ka Jhalra & Clock Tower',
    highlights: [
      'Colossal hilltop Mehrangarh Fort & royal museum',
      'White marble Jaswant Thada & Umaid Bhawan Palace',
      'Restored Toorji Ka Jhalra stepwell & vibrant Clock Tower market',
    ],
    insiderTip:
      'Use the free multilingual audio guide inside Mehrangarh Fort and taste authentic Jodhpuri Mirchi Vada & Makhaniya Lassi near Clock Tower.',
    location: 'Marwar Region (285 km from Jaisalmer)',
    inclusions: ['Direct Jaisalmer–Jodhpur private AC cab', 'Sightseeing & heritage stay assistance'],
    image: 'https://images.unsplash.com/photo-1566837945700-30057527ade0?auto=format&fit=crop&w=1600&q=85',
    photos: [
      'https://images.unsplash.com/photo-1566837945700-30057527ade0?auto=format&fit=crop&w=1600&q=85',
      IMAGES.sightseeing,
    ],
    fallbackImage: IMAGES.sightseeing,
  },
  {
    id: 'raj-bikaner',
    categoryId: 'exotic-tours',
    subCategory: 'Pan-Rajasthan Circuits',
    badgeLabel: 'The Camel Country',
    title: 'Bikaner',
    tagline: '“Unconquered Red Sandstone Grandeur & Authentic Desert Heritage.”',
    description:
      "Founded in 1488 by Rao Bika, Bikaner is celebrated for the unconquered Junagarh Fort built on desert plains, richly carved red-sandstone Rampuria Havelis, and Asia's renowned National Research Centre on Camel.",
    duration: '1 – 2 Days Ideal Stay',
    timings: 'Ideal Stay: 1 to 2 Days • Connects Jaisalmer with Jaipur & Delhi',
    bestTime: 'October – March',
    highlightsText: 'Junagarh Fort, Karni Mata Temple (Deshnoke), Lalgarh Palace, Rampuria Havelis & Camel Farm',
    highlights: [
      'Unconquered Junagarh Fort with mirror-work royal chambers',
      'Famous Rampuria Havelis & Lalgarh Palace architecture',
      'National Research Centre on Camel & Deshnoke Karni Mata Temple',
    ],
    insiderTip:
      'Visit the National Camel Research Centre in the afternoon (2:30 PM – 5:00 PM) when herds return from grazing and try camel-milk kulfi.',
    location: 'Northern Thar (330 km from Jaisalmer)',
    inclusions: ['Private AC road-trip cab', 'Direct Jaisalmer–Bikaner–Jaipur circuit'],
    image: 'https://images.unsplash.com/photo-1599661046827-dacff0c0f09a?auto=format&fit=crop&w=1600&q=85',
    photos: [
      'https://images.unsplash.com/photo-1599661046827-dacff0c0f09a?auto=format&fit=crop&w=1600&q=85',
      IMAGES.camelSafari,
    ],
    fallbackImage: IMAGES.camelSafari,
  },
  {
    id: 'raj-pushkar-ajmer',
    categoryId: 'exotic-tours',
    subCategory: 'Pan-Rajasthan Circuits',
    badgeLabel: 'Sacred Harmony',
    title: 'Pushkar & Ajmer',
    tagline: '“Sacred Ghats, Temple Bells & Soulful Devotion in the Aravallis.”',
    description:
      'A deeply spiritual twin-city experience: seek blessings at the world-renowned Ajmer Sharif Dargah of Khwaja Moinuddin Chishti, then cross the Nag Pahar hill to peaceful Pushkar Lake with 52 holy ghats and the rare Lord Brahma Temple.',
    duration: '1 – 2 Days Ideal Stay',
    timings: 'Ideal Stay: 1 to 2 Days • Famous for Pushkar Camel Fair (Nov)',
    bestTime: 'October – March (Nov Fair)',
    highlightsText: 'Lord Brahma Temple, Pushkar Lake & 52 Ghats, Savitri Temple Ropeway & Ajmer Sharif Dargah',
    highlights: [
      'Revered Ajmer Sharif Dargah & serene Ana Sagar Lake',
      'Rare Lord Brahma Temple & 52 sacred ghats of Pushkar Lake',
      'Panoramic sunset ride on the Savitri Mata Temple Ropeway',
    ],
    insiderTip:
      'Take the Savitri Mata Ropeway before sunset for a panoramic view of Pushkar Lake, desert dunes, and surrounding Aravalli peaks.',
    location: 'Central Rajasthan (Near Jaipur)',
    inclusions: ['Private AC chauffeur transfer', 'Flexible spiritual & cultural itinerary'],
    image: 'https://images.unsplash.com/photo-1567157577867-05ccb1388e66?auto=format&fit=crop&w=1600&q=85',
    photos: [
      'https://images.unsplash.com/photo-1567157577867-05ccb1388e66?auto=format&fit=crop&w=1600&q=85',
      IMAGES.hero,
    ],
    fallbackImage: IMAGES.hero,
  },
  {
    id: 'raj-mount-abu',
    categoryId: 'exotic-tours',
    subCategory: 'Pan-Rajasthan Circuits',
    badgeLabel: 'Aravalli Hill Station',
    title: 'Mount Abu',
    tagline: '“Cool Mountain Mist & Timeless Marble Poetry Above the Desert.”',
    description:
      "Perched at 1,220 meters in the Aravalli Range, Rajasthan's only hill station offers lush forests, serene Nakki Lake, and the extraordinary 11th-century Dilwara Jain Temples whose white marble carvings rival the Taj Mahal.",
    duration: '2 Days Ideal Stay',
    timings: 'Ideal Stay: 2 Days • Pleasant year-round retreat',
    bestTime: 'Year-Round Hill Retreat',
    highlightsText: 'Dilwara Jain Temples, Nakki Lake Boating, Guru Shikhar Peak & Sunset Point',
    highlights: [
      '11th-century Dilwara Jain Temples carved in luminous white marble',
      'Serene Nakki Lake boating & cool mountain promenades',
      'Guru Shikhar (highest Aravalli peak) & Sunset Point',
    ],
    insiderTip:
      'Dilwara Temples open for tourists at 12:00 Noon (cameras/phones are deposited safely at the gate locker).',
    location: 'Sirohi District (165 km from Udaipur)',
    inclusions: ['Private mountain-ready AC cab & driver', 'Udaipur–Mount Abu–Jodhpur–Jaisalmer loop'],
    image: 'https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?auto=format&fit=crop&w=1600&q=85',
    photos: [
      'https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?auto=format&fit=crop&w=1600&q=85',
      IMAGES.heritage,
    ],
    fallbackImage: IMAGES.heritage,
  },
  {
    id: 'exotic-stargazing',
    categoryId: 'exotic-tours',
    subCategory: 'Deep Thar Experiences',
    badgeLabel: 'Dark-Sky Astronomy',
    title: 'Deep-Desert Stargazing & Astro Night',
    tagline: '“Telescope Sky-Watch & Spiced Kahwa Beneath Zero-Light-Pollution Skies.”',
    description:
      'Drive 60 minutes past town lights to a dark-sky desert clearing equipped with high-aperture telescopes, warm floor cushions, kahwa tea, and guided constellation storytelling.',
    duration: '4 Hours (Evening)',
    timings: '7:30 PM – 11:30 PM • Best around New Moon Nights',
    bestTime: 'New Moon Evenings (Oct–Mar)',
    highlightsText: 'High-Aperture Telescopes, Planetary & Milky Way Viewing, Cozy Rug Lounge & Kahwa',
    highlights: [
      'Deep-sky viewing of planets, nebulae, and Milky Way bands',
      'Cozy rug lounge with warm wool blankets and spiced kahwa',
      'Private desert transfer to and from your Jaisalmer hotel',
    ],
    insiderTip:
      'Avoid bright phone screens during the session so your eyes fully dark-adapt for faint star clusters and desert meteors.',
    location: 'Dark-Sky Thar Clearing, Jaisalmer',
    inclusions: ['4x4 dark-sky transfer', 'Telescope & sky guide', 'Warm beverages & snacks'],
    image: IMAGES.desertCamp,
    photos: [IMAGES.desertCamp, '/assets/places/thar-0-1.jpg'],
    fallbackImage: IMAGES.desertCamp,
  },
  {
    id: 'exotic-village-immersion',
    categoryId: 'exotic-tours',
    subCategory: 'Deep Thar Experiences',
    badgeLabel: 'Living Heritage',
    title: 'Thar Artisan & Village Immersion',
    tagline: '“Share Millet Rotis, Handloom Craft & Centuries-Old Desert Ballads.”',
    description:
      'Go beyond monuments into the living soul of western Rajasthan — share millet rotis with local families, watch handloom wool weaving, and hear centuries-old desert ballads from Manganiyar artists.',
    duration: '5 Hours',
    timings: '9:30 AM – 2:30 PM Daily • Small-group ethical travel',
    bestTime: 'Morning to Midday',
    highlightsText: 'Home-Hosted Marwari Lunch, Private Manganiyar Session, Handloom Weaving Visit',
    highlights: [
      'Authentic home-hosted Marwari lunch in a desert hamlet',
      'Private acoustic session with traditional Manganiyar artists',
      'Respectful, small-group ethical cultural travel',
    ],
    insiderTip:
      'Let us know any dietary preferences ahead of time so our host family prepares fresh bajra rotis and ker sangri just to your taste.',
    location: 'Thar Artisan Villages, Jaisalmer',
    inclusions: ['Private AC transport', 'Cultural host & translator', 'Home-cooked Marwari lunch'],
    image: '/assets/places/jsm-6-1.jpg',
    photos: ['/assets/places/jsm-6-1.jpg', IMAGES.camelSafari],
    fallbackImage: IMAGES.camelSafari,
  },

  // =========================================================================
  // 06. SPECIAL EVENTS — CANDLELIGHT DINNERS, WEDDINGS & GALAS
  // =========================================================================
  {
    id: 'event-candlelight-couples',
    categoryId: 'special-events',
    subCategory: 'Private Dining',
    badgeLabel: 'Romantic Couples Special',
    title: 'Private Candlelight Dinner & Sunset Dunes for Couples',
    tagline: '“Lanterns on Golden Sand, A Private Camel Trail & Dinner Under a Million Stars.”',
    description:
      'Designed exclusively for honeymooners and couples seeking privacy away from noisy crowds. Enjoy a private camel ride to untouched dunes, lantern-lit Majlis floor seating, a personal bonfire, and traditional Rajasthani dinner.',
    duration: '6 Hours or Overnight Tent Upgrade',
    timings: '4:30 PM – 10:30 PM or Overnight Luxury Tent Stay',
    bestTime: 'Sunset to Starlit Evening',
    highlightsText: 'Secluded Non-Touristy Dunes, Lantern Candlelight Setup, Private Bonfire & Photography',
    highlights: [
      'Exclusive secluded dune setting decorated with brass lanterns & roses',
      'Private sunset camel trail away from tourist crowds',
      'Lantern-lit Majlis floor seating, personal bonfire & royal dinner',
      'Optional live acoustic sarangi musician & luxury overnight tent',
    ],
    insiderTip:
      'Carry a light shawl or jacket during winter evenings (Nov–Feb) as desert nights turn pleasantly cool after sunset.',
    location: 'Private Dunes, Sam / Khuri',
    inclusions: ['Private decorated dune setup', 'Camel ride & bonfire', '4-course dinner', 'Private car transfer'],
    image: '/assets/places/thar-0-1.jpg',
    photos: [
      '/assets/places/thar-0-1.jpg',
      '/assets/places/thar-0-2.jpg',
      '/assets/places/thar-0-3.jpg',
    ],
    fallbackImage: IMAGES.heritage,
    featured: true,
  },
  {
    id: 'event-desert-wedding',
    categoryId: 'special-events',
    subCategory: 'Desert Weddings',
    badgeLabel: 'Royal Palace & Dune Vows',
    title: 'Royal Jaisalmer Destination Weddings',
    tagline: '“Sandstone Palace Courtyards, Dune Sangeets & Seamless Guest Hospitality.”',
    description:
      'From intimate 50-guest haveli vows to grand 300-guest desert celebrations — we manage heritage venue shortlists, airport guest fleets, folk welcome processions, and dune gala nights.',
    duration: '2 – 4 Days',
    timings: 'Peak Wedding Season: November – February • Custom Multi-Day Planning',
    bestTime: 'November – February',
    highlightsText: 'Heritage Palaces & Luxury Camps, Dedicated Guest Fleet, Royal Folk Welcome Troupes',
    highlights: [
      'Curated shortlists of Jaisalmer palaces, forts & luxury desert camps',
      'Dedicated wedding guest fleet (Innovas, sedans & luxury coaches)',
      'Traditional Nagara, Manganiyar musicians & royal welcome rituals',
    ],
    insiderTip:
      'Reserve Jaisalmer palace venues and guest Innova fleets 4–6 months ahead for auspicious winter wedding dates.',
    location: 'Jaisalmer Palaces & Private Dunes',
    inclusions: ['Venue & accommodation sourcing', 'Full guest logistics & fleet', 'Cultural troupe curation'],
    image: IMAGES.heritage,
    photos: [IMAGES.heritage, '/assets/places/thar-3-1.jpg', '/assets/places/jsm-0-1.jpg'],
    fallbackImage: IMAGES.heritage,
  },
  {
    id: 'event-festival-gala',
    categoryId: 'special-events',
    subCategory: 'Festivals & Galas',
    badgeLabel: 'Maru Mahotsav & NYE',
    title: 'Desert Festival & New Year Galas',
    tagline: '“Front-Row Maru Mahotsav Heritage & Starlit New Year Celebrations.”',
    description:
      "Experience Jaisalmer's iconic annual Desert Festival (Maru Mahotsav) or ring in New Year's Eve on the golden dunes with reserved camp suites, gala dining, and smooth private transport.",
    duration: '1 – 3 Nights',
    timings: 'Dec 31 New Year Gala & February Desert Festival',
    bestTime: 'Dec 31 & February',
    highlightsText: 'Priority Luxury Camp Suites, Camel Polo & Festival Processions, Guaranteed Private Transfers',
    highlights: [
      'Early-bird access to top-rated luxury camps before sell-out',
      'Guided Desert Festival procession & camel polo itinerary',
      'Guaranteed private transport during peak festival days',
    ],
    insiderTip:
      'Confirm your Dec 31 or Maru Mahotsav camp suite at least 3–4 weeks early as top dune properties sell out completely.',
    location: 'Jaisalmer City & Sam Sand Dunes',
    inclusions: ['Reserved camp or hotel stay', 'Gala dinner pass', 'Dedicated local transfers'],
    image: '/assets/places/thar-3-2.jpg',
    photos: ['/assets/places/thar-3-2.jpg', '/assets/places/thar-3-3.jpg'],
    fallbackImage: IMAGES.desertCamp,
  },
  {
    id: 'event-corporate-retreat',
    categoryId: 'special-events',
    subCategory: 'Corporate Offsites',
    badgeLabel: 'Full Camp Buyouts',
    title: 'Executive Desert Retreats & Offsites',
    tagline: '“Private Camp Buyouts, 4x4 Dune Rallies & Starlit Leadership Galas.”',
    description:
      'Bring teams together in the stillness of the Thar with full-camp buyouts, 4x4 team treasure hunts across the dunes, audio-visual setups, and seamless flight/rail logistics.',
    duration: '2 – 3 Days',
    timings: 'October – March • Custom Corporate Schedules',
    bestTime: 'October – March',
    highlightsText: '20–60 Tent Private Buyouts, 4x4 Team Dune Rally, Airport Coaches & On-Site Desk',
    highlights: [
      'Complete private buyout of 20–60 luxury desert tents or heritage hotel',
      'Custom 4x4 desert team-building rally and evening awards gala',
      'Airport charters, coach transfers & dedicated on-site desk',
    ],
    insiderTip:
      'Pair a morning heritage workshop at a city palace with an afternoon 4x4 convoy out to your private desert camp.',
    location: 'Sam Luxury Camps & Heritage Resorts',
    inclusions: ['Venue buyout coordination', 'Group transport fleet', 'Team desert activities', 'Dedicated event manager'],
    image: '/assets/places/thar-3-3.jpg',
    photos: ['/assets/places/thar-3-3.jpg', '/assets/places/thar-2-1.jpg'],
    fallbackImage: IMAGES.adventure,
  },

  // =========================================================================
  // 07. HOTEL — HERITAGE HAVELIS, SANDSTONE RESORTS & FAMILY STAYS
  // =========================================================================
  {
    id: 'hotel-heritage-haveli',
    categoryId: 'hotel',
    subCategory: 'Heritage Haveli',
    badgeLabel: 'Fort-View Heritage',
    title: 'Carved Heritage Haveli Stays',
    tagline: '“Wake Up to Golden Sandstone Jharokhas & Candlelit Rooftop Views of Sonar Quila.”',
    description:
      'Stay inside authentic centuries-old Jaisalmer architecture featuring hand-carved jharokha windows, quiet sandstone courtyards, and candlelit rooftop views of Sonar Quila.',
    duration: 'Per Night Stay',
    timings: 'Check-in 12:00 PM • Check-out 10:00 AM • Year-Round Availability',
    bestTime: 'Year-Round',
    highlightsText: 'Illuminated Fort-View Rooftop, Personally Inspected Rooms, Complimentary Station Pickup',
    highlights: [
      'Direct sunset views of the illuminated Jaisalmer Fort',
      'Personally verified cleanliness, linen quality & warm staff',
      'Direct Shekhawat coordination with complimentary pickup',
    ],
    insiderTip:
      'Ask us for upper-floor fort-facing rooms — watching Sonar Quila light up after dusk from your own window is unforgettable.',
    location: 'Fort Precinct & Old City, Jaisalmer',
    inclusions: ['Heritage AC room', 'Complimentary breakfast', 'Railway/Bus station pickup'],
    image: IMAGES.heritage,
    photos: [IMAGES.heritage, '/assets/places/jsm-0-1.jpg', '/assets/places/jsm-1-1.jpg'],
    fallbackImage: IMAGES.heritage,
    featured: true,
  },
  {
    id: 'hotel-luxury-resort',
    categoryId: 'hotel',
    subCategory: 'Luxury Resort',
    badgeLabel: '5-Star Sandstone Palaces',
    title: 'Luxury Sandstone Resorts & Palaces',
    tagline: '“Courtyard Pools, Regal Suites & Tranquil Desert Lawns.”',
    description:
      "Indulge in Jaisalmer's finest 4-star and 5-star desert palace resorts offering lush courtyards, temperature-controlled pools, regal suites, and serene desert lawns.",
    duration: 'Per Night Stay',
    timings: 'Check-in 2:00 PM • Check-out 11:00 AM • Year-Round Luxury',
    bestTime: 'Year-Round',
    highlightsText: 'Palace Courtyard Pools, Honeymoon Room Upgrades, Seamless Camp & Cab Pairing',
    highlights: [
      'Handpicked palace properties on Sam Road & city outskirts',
      'Room upgrades & honeymoon decor arranged on request',
      'Seamless pairing with private sightseeing & desert camp nights',
    ],
    insiderTip:
      'Booking your palace hotel alongside your desert camp and taxi through Shekhawat Tours keeps all arrangements under one trusted local desk.',
    location: 'Sam Road & Jaisalmer Outskirts',
    inclusions: ['Luxury suite accommodation', 'Buffet breakfast', 'Pool & wellness access', 'Concierge support'],
    image: '/assets/places/jsm-0-2.jpg',
    photos: ['/assets/places/jsm-0-2.jpg', IMAGES.heritage],
    fallbackImage: IMAGES.heritage,
  },
  {
    id: 'hotel-boutique-fort',
    categoryId: 'hotel',
    subCategory: 'Boutique Hotel',
    badgeLabel: 'Soft-Modern Comfort',
    title: 'Boutique Fort-View Hotels',
    tagline: '“Clean Modern Sandstone Comfort Steps from Jaisalmer Landmarks.”',
    description:
      'Thoughtfully designed contemporary sandstone hotels blending quiet soft-modern interiors, spotless bathrooms, fast Wi-Fi, and easy walking access to the fort and markets.',
    duration: 'Per Night Stay',
    timings: 'Check-in 12:00 PM • Check-out 10:00 AM • Flexible Early Check-In Support',
    bestTime: 'Year-Round',
    highlightsText: 'Modern Sandstone Rooms, Rooftop Cafés, Fast Wi-Fi & Easy Landmark Access',
    highlights: [
      'Modern rooms with warm sandstone accents and rooftop cafés',
      'Ideal for couples, solo travelers, and remote workcations',
      'Flexible check-in assistance via Shekhawat desk',
    ],
    insiderTip:
      'Arriving by morning train? Let our desk know your train number and we coordinate early freshen-up rooms seamlessly.',
    location: 'Near Hanuman Circle & Fort Road',
    inclusions: ['Deluxe AC room', 'Morning breakfast', 'High-speed Wi-Fi'],
    image: IMAGES.sightseeing,
    photos: [IMAGES.sightseeing, IMAGES.heritage],
    fallbackImage: IMAGES.heritage,
  },
  {
    id: 'hotel-family-value',
    categoryId: 'hotel',
    subCategory: 'Family & Value',
    badgeLabel: 'Verified Family Comfort',
    title: 'Verified Family & Value Stays',
    tagline: '“Spotless Central Rooms, Safe Parking & Warm Local Hosts.”',
    description:
      'Hand-inspected budget-friendly family rooms near Hanuman Circle and Fort Road — guaranteed clean linen, reliable hot water, safe parking, and direct local support.',
    duration: 'Per Night Stay',
    timings: 'Check-in 12:00 PM • Check-out 10:00 AM • 24/7 Front Desk',
    bestTime: 'Year-Round',
    highlightsText: 'Triple & Interconnecting Rooms, Zero Hidden Charges, Minutes from Fort & Station',
    highlights: [
      'Triple and interconnecting family room layouts available',
      'Zero hidden commissions — honest local guidance',
      'Minutes from Jaisalmer Fort, Gadisar Lake & bus/rail hubs',
    ],
    insiderTip:
      'Great choice for road-trippers driving their own car — every property on our family list includes dedicated safe parking.',
    location: 'Hanuman Circle, Jaisalmer',
    inclusions: ['Clean AC family room', '24-hour hot water', 'Free parking & travel desk'],
    image: '/assets/places/jsm-4-1.jpg',
    photos: ['/assets/places/jsm-4-1.jpg', IMAGES.sightseeing],
    fallbackImage: IMAGES.sightseeing,
  },

  // =========================================================================
  // 08. TAXI — ALL 6 PREMIUM CHAUFFEUR-DRIVEN FLEET VEHICLES
  // =========================================================================
  {
    id: 'fleet-sedan-dzire',
    categoryId: 'taxi',
    subCategory: 'Executive Sedan',
    badgeLabel: 'Executive Sedan',
    title: 'Swift Dzire / Toyota Etios',
    tagline: '“Smooth City Sightseeing & Comfortable Highway Drives for Couples & Small Families.”',
    description:
      'Ideal for solo travellers, couples, and small families looking for smooth city sightseeing, Jaisalmer Airport/Railway pickups, and comfortable Rajasthan highway journeys.',
    duration: 'Local / Outstation / Transfers',
    timings: '24/7 Dispatch • Flight & Train Arrival Tracked',
    bestTime: 'Up to 4 Guests · Full AC · 2 Large Bags',
    highlightsText: 'Up to 4 Guests, Full AC Comfort, 2 Large Bags Space & English/Hindi Chauffeur',
    highlights: [
      'Up to 4 Guests with generous legroom & chilled AC',
      'Fits 2 large suitcases comfortably in clean boot space',
      'Ideal for Jaisalmer Airport (JSA), Railway transfers, Sam Dunes & Jodhpur drops',
    ],
    insiderTip:
      'Ideal choice for couples doing the 2-day Jaisalmer City + Sam Dunes + Longewala Border circuit.',
    location: 'Jaisalmer & All Rajasthan Routes',
    inclusions: ['Spotless AC Sedan', 'Uniformed experienced chauffeur', 'Direct WhatsApp & call dispatch'],
    image: 'https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?auto=format&fit=crop&w=1600&q=85',
    photos: ['https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?auto=format&fit=crop&w=1600&q=85'],
    fallbackImage: IMAGES.adventure,
  },
  {
    id: 'fleet-innova-crysta',
    categoryId: 'taxi',
    subCategory: 'SUV & Multi-City',
    badgeLabel: 'Most Popular for All-Rajasthan',
    title: 'Toyota Innova Crysta',
    tagline: '“The Gold Standard for Multi-City Rajasthan Road Trips & International Travellers.”',
    description:
      'Plush captain seats, superior highway suspension, dual-zone AC, and generous space for international luggage across Jaisalmer, Jodhpur, Udaipur, Bikaner, and Jaipur.',
    duration: 'Local / Multi-Day Rajasthan Circuits',
    timings: '24/7 Dispatch • Single Chauffeur Across Your Entire Rajasthan Tour',
    bestTime: '6 to 7 Guests · Captain Seats · Dual AC',
    highlightsText: '6 to 7 Guests, Plush Captain Seats, Dual AC & Large International Luggage Space',
    highlights: [
      'Plush reclining captain seats built for effortless 5–6 hour highway stretches',
      'Dual-zone climate control & whisper-quiet cabin suspension',
      'Most requested vehicle for Pan-Rajasthan circuits & family tours',
    ],
    insiderTip:
      'For 4 travellers with big international suitcases, the Innova Crysta gives everyone window seats plus folded rear luggage bay.',
    location: 'Jaisalmer · Jodhpur · Udaipur · Jaipur',
    inclusions: ['Well-maintained Innova Crysta', 'English & Hindi speaking highway chauffeur', 'Mineral water & cleanliness guarantee'],
    image: 'https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?auto=format&fit=crop&w=1600&q=85',
    photos: ['https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?auto=format&fit=crop&w=1600&q=85'],
    fallbackImage: IMAGES.adventure,
    featured: true,
  },
  {
    id: 'fleet-ertiga-carens',
    categoryId: 'taxi',
    subCategory: 'Family MPV',
    badgeLabel: 'Spacious Family MPV',
    title: 'Maruti Ertiga / Kia Carens',
    tagline: '“Smart, Comfortable 7-Seater Value for Families Exploring Desert Heritage.”',
    description:
      'Smart, comfortable 7-seater option for families exploring Jaisalmer, Tanot Mata & Longewala Border, Jodhpur, and nearby heritage circuits with roof carrier luggage flexibility.',
    duration: 'Local / Border / Outstation',
    timings: '24/7 Dispatch • Instant WhatsApp Booking Confirmation',
    bestTime: '6 Guests · Roof Carrier · Rear AC Vents',
    highlightsText: '6 Guests Comfortably, Roof Luggage Carrier, Rear AC Vents & Smooth Ride',
    highlights: [
      'Seats up to 6 guests comfortably with dedicated rear AC vents',
      'Optional roof luggage carrier for multi-day family suitcases',
      'Comfortable ride for full-day Tanot–Longewala border excursions',
    ],
    insiderTip:
      'Ideal sweet spot for a family of 5–6 wanting SUV space at a lighter budget than a full-size Innova Crysta.',
    location: 'Jaisalmer, Tanot Border & Jodhpur',
    inclusions: ['Clean AC Ertiga / Carens MPV', 'Experienced local desert driver', 'Zero hidden toll surprises'],
    image: 'https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&w=1600&q=85',
    photos: ['https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&w=1600&q=85'],
    fallbackImage: IMAGES.adventure,
  },
  {
    id: 'fleet-fortuner-vip',
    categoryId: 'taxi',
    subCategory: 'VIP & Luxury',
    badgeLabel: 'VIP & Royal Class',
    title: 'Toyota Fortuner / Luxury SUV',
    tagline: '“Commanding Presence & First-Class Cabin Luxury Across Royal Rajasthan.”',
    description:
      'Commanding road presence and first-class cabin luxury tailored for honeymooners, VIP guests, wedding entries, and diplomatic or executive corporate travel.',
    duration: 'VIP Transfers / Multi-Day Charter',
    timings: 'Priority Concierge Dispatch • Custom Chauffeur Protocol',
    bestTime: '4 to 6 Guests · VIP Interiors · Royal Comfort Kit',
    highlightsText: '4 to 6 Guests, Plush VIP Leather Interiors, Royal Comfort Kit & Priority Chauffeur',
    highlights: [
      'First-class leather cabin with chilled refreshments & comfort kit',
      'Experienced executive-protocol chauffeur in crisp attire',
      'Popular for honeymoon arrivals, wedding VIPs & palace hotel transfers',
    ],
    insiderTip:
      'Reserve at least 48 hours in advance during peak wedding months (Nov–Feb) to guarantee your preferred white or black Fortuner.',
    location: 'Jaisalmer Airport, Palaces & Rajasthan',
    inclusions: ['Luxury Toyota Fortuner SUV', 'Executive chauffeur', 'Complimentary water & refreshment kit'],
    image: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1600&q=85',
    photos: ['https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1600&q=85'],
    fallbackImage: IMAGES.heritage,
  },
  {
    id: 'fleet-tempo-traveller',
    categoryId: 'taxi',
    subCategory: 'Group & Tempo',
    badgeLabel: 'Group & International Tours',
    title: 'Maharaja Tempo Traveller (12 / 17 Seater)',
    tagline: '“Reclining Maharaja Seats & Panoramic Windows for Families & Tour Groups.”',
    description:
      'Push-back Maharaja reclining seats, wide panoramic windows, music system, ice-box, charging ports, and huge luggage compartment for big families, weddings, and tour groups.',
    duration: 'Local / Multi-Day Group Circuits',
    timings: 'Advance & Same-Day Booking • Local & All-Rajasthan Permits',
    bestTime: '12 / 17 Seater · Push-Back Seats · Ice Box',
    highlightsText: '12 / 17 Maharaja Push-Back Seats, Ice Box, Charging Ports & Huge Luggage Bay',
    highlights: [
      '12-seater and 17-seater Maharaja pushback recliner layouts',
      'Dedicated ice box, music system, charging ports & panoramic windows',
      'Ideal for Rajasthan family loops, corporate teams & wedding shuttles',
    ],
    insiderTip:
      'Travelers love keeping the whole extended family together in one Maharaja Tempo rather than splitting across three cars.',
    location: 'Jaisalmer & Pan-Rajasthan Group Tours',
    inclusions: ['AC Maharaja Tempo Traveller', 'Experienced highway group driver', 'All Rajasthan state permits coordinated'],
    image: 'https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?auto=format&fit=crop&w=1600&q=85',
    photos: ['https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?auto=format&fit=crop&w=1600&q=85'],
    fallbackImage: IMAGES.sightseeing,
  },
  {
    id: 'fleet-open-safari-jeep',
    categoryId: 'taxi',
    subCategory: 'Desert 4x4 Jeep',
    badgeLabel: 'Thar Desert Adventure',
    title: '4x4 Open Desert Safari Jeep',
    tagline: '“Specially Tuned Open 4x4 Jeeps Built for Sam Sand Dunes & Sunset Trails.”',
    description:
      'Specially tuned open 4x4 desert jeeps for thrilling Sam Sand Dunes bashing, desert sunset viewpoints, photography trails, and comfortable dune access for elders and kids.',
    duration: '1 – 3 Hours Desert Sessions',
    timings: 'Sunrise (6:00 AM) & Sunset (4:00 PM) Slots Daily',
    bestTime: '4x4 Power · Open Roof · Expert Desert Driver',
    highlightsText: '4x4 Sand-Tuned Power, Open Roof Views, Expert Thar Desert Driver',
    highlights: [
      'Authentic 4x4 low-range power tuned for soft golden Sam dunes',
      'Open-roof panoramic visibility for sunset photography & reels',
      'Veteran desert driver who customizes pace for families or thrill-seekers',
    ],
    insiderTip:
      'Book our open 4x4 jeep if traveling with senior citizens so everyone reaches the highest sunset dune crest effortlessly.',
    location: 'Sam & Khuri Sand Dunes, Jaisalmer',
    inclusions: ['Private open 4x4 safari jeep', 'Veteran Thar off-road driver', 'Sunset viewpoint halt'],
    image: '/assets/places/fleet-5-1.jpg',
    photos: ['/assets/places/fleet-5-1.jpg', '/assets/places/thar-2-1.jpg'],
    fallbackImage: IMAGES.adventure,
  },
];

export const TESTIMONIALS = [
  {
    id: 't1',
    name: 'Raghavendra & Meera Kulkarni',
    role: 'Family Travelers from Pune',
    service: 'Desert Camp & Sightseeing',
    quote:
      'We booked our 3-day Jaisalmer stay, Longewala cab, and Khuri desert camp directly on WhatsApp with Shekhawat Tours. Our driver waited at the station with chilled water, and the sunset dunes were completely peaceful—not a single tourist trap.',
  },
  {
    id: 't2',
    name: 'Hannah Lindqvist',
    role: 'Architectural Photographer, Stockholm',
    service: 'Overnight Camel Safari & Haveli Stay',
    quote:
      'The overnight camel safari under the open Thar sky was the highlight of my month in India. Fresh rotis over wood fire, kind cameleers, and a fort-view haveli room arranged effortlessly in one phone call.',
  },
  {
    id: 't3',
    name: 'Vikramaditya & Tanya Mehta',
    role: 'Destination Wedding Hosts, Mumbai',
    service: 'Special Events & Guest Fleet',
    quote:
      'Shekhawat Tours coordinated 14 Innova cabs, two heritage havelis, and a lantern-lit desert welcome dinner for 120 wedding guests without a single delay. Having an honest local family team in Jaisalmer made all the difference.',
  },
];
