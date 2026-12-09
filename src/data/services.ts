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
  title: string;
  tagline: string;
  description: string;
  duration: string;
  bestTime: string;
  priceFrom: string;
  highlights: string[];
  inclusions: string[];
  image: string;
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
      'Handpicked Swiss canvas tents and Maharaja glamping suites with attached baths, live Manganiyar folk music, Kalbeliya dance, and slow-cooked Rajasthani dinners.',
    locationNote: 'Sam & Khuri Desert Camps',
    image: IMAGES.desertCamp,
    accentTone: 'from-stone-950/80 via-stone-900/40 to-transparent',
  },
  {
    id: 'sightseeing',
    number: '03',
    name: 'Sightseeing',
    shortLabel: 'Sightseeing',
    headline: 'Living forts, carved havelis, and border history',
    description:
      'Walk through nine centuries of Sonar Quila, Patwon Ki Haveli, Gadisar Lake, Kuldhara, and the historic Longewala War Memorial with licensed Jaisalmer guides.',
    locationNote: 'Jaisalmer City, Kuldhara & Longewala',
    image: IMAGES.sightseeing,
    accentTone: 'from-stone-900/75 via-stone-900/35 to-transparent',
  },
  {
    id: 'adventure',
    number: '04',
    name: 'Adventure',
    shortLabel: 'Adventure',
    headline: 'High-ridge 4x4 dune bashing and desert thrills',
    description:
      'Feel the raw sweep of the Thar in open-top 4x4 Thar jeeps, guided ATV quad bikes, dune parasailing, and steep slip-face sandboarding with certified operators.',
    locationNote: 'Sam Adventure Zone & Deep Dunes',
    image: IMAGES.adventure,
    accentTone: 'from-amber-950/80 via-stone-900/35 to-transparent',
  },
  {
    id: 'exotic-tours',
    number: '05',
    name: 'Exotic Tours',
    shortLabel: 'Exotic Tours',
    headline: 'Rare desert trails, deep skies, and royal circuits',
    description:
      'Bespoke multi-day Rajasthan heritage loops, zero-light-pollution astronomy nights, artisan village immersions, and golden-hour photography routes.',
    locationNote: 'Thar Hinterland & Rajasthan Circuits',
    image: IMAGES.hero,
    accentTone: 'from-stone-950/80 via-amber-950/35 to-transparent',
  },
  {
    id: 'special-events',
    number: '06',
    name: 'Special Events',
    shortLabel: 'Special Events',
    headline: 'Desert weddings, candlelight dinners, and royal galas',
    description:
      'Intimate dune-top proposals, grand sandstone palace weddings, Desert Festival front-row hospitality, and executive retreats managed end-to-end in Jaisalmer.',
    locationNote: 'Private Dunes & Heritage Haveli Courtyards',
    image: IMAGES.heritage,
    accentTone: 'from-stone-950/80 via-stone-900/35 to-transparent',
  },
  {
    id: 'hotel',
    number: '07',
    name: 'Hotel',
    shortLabel: 'Hotel',
    headline: 'Carved sandstone havelis and serene desert resorts',
    description:
      'Personally inspected Jaisalmer fort-view havelis, courtyard resorts with pools, and spotless family hotels with direct local partner rates.',
    locationNote: 'Fort Precinct, Hanuman Circle & Sam Road',
    image: IMAGES.heritage,
    accentTone: 'from-stone-900/75 via-stone-900/35 to-transparent',
  },
  {
    id: 'taxi',
    number: '08',
    name: 'Taxi',
    shortLabel: 'Taxi',
    headline: 'Punctual AC fleet for city, dunes, and Rajasthan',
    description:
      'Well-maintained sedans, Innova Crysta SUVs, and pushback Tempo Travellers with experienced local drivers for airport transfers, sightseeing, and outstation drops.',
    locationNote: 'Jaisalmer · Jodhpur · Jaipur · Udaipur',
    image: IMAGES.adventure,
    accentTone: 'from-stone-950/80 via-stone-900/40 to-transparent',
  },
];

export const SERVICES: ServiceItem[] = [
  // 01. CAMEL SAFARI
  {
    id: 'camel-sunset-safari',
    categoryId: 'camel-safari',
    subCategory: 'Sunset Safari',
    title: 'Golden Sunset Camel Safari',
    tagline: 'Iconic evening ride across sculpted Sam & Khuri crests',
    description:
      'Ride well-cared-for, traditionally adorned camels across undisturbed dune ridges as the Thar turns liquid gold, pausing on a private crest for hot masala chai.',
    duration: '2.5 – 3 Hours',
    bestTime: '4:00 PM – 7:00 PM',
    priceFrom: '₹1,200 / guest',
    highlights: [
      'One camel per traveler with personal local handler',
      'Quiet non-crowded sunset viewpoint on golden sand',
      'Freshly brewed desert chai and local snacks on the dunes',
      'Optional hotel pickup and drop from Jaisalmer city',
    ],
    inclusions: ['Trained camel & guide', 'Dune sunset halt', 'Evening tea & snacks', 'Safety assistance'],
    image: IMAGES.camelSafari,
    featured: true,
  },
  {
    id: 'camel-sunrise-safari',
    categoryId: 'camel-safari',
    subCategory: 'Sunrise Safari',
    title: 'Dawn Sunrise Dune Safari',
    tagline: 'Cool morning breeze and virgin wind-rippled sand',
    description:
      'Step onto untouched dunes at first light before footsteps mark the ridges. Ideal for photographers, families, and travelers who prefer crisp desert mornings.',
    duration: '2.5 Hours',
    bestTime: '5:45 AM – 8:30 AM',
    priceFrom: '₹1,100 / guest',
    highlights: [
      'Untouched rippled sand dunes in soft golden morning light',
      'Spotting desert wildlife tracks and soaring eagles',
      'Traditional warm breakfast served after the ride',
    ],
    inclusions: ['Dedicated camel & handler', 'Morning chai & desert breakfast', 'Dune ridge trail'],
    image: IMAGES.hero,
  },
  {
    id: 'camel-overnight-stars',
    categoryId: 'camel-safari',
    subCategory: 'Overnight Safari',
    title: 'Overnight Safari Under the Stars',
    tagline: 'Open-sky charpai beds, wood-fire dinner, and Milky Way',
    description:
      'Venture deep into secluded non-touristic dunes by camel, watch dinner cooked fresh over glowing embers, and sleep in crisp cozy bedding under a canopy of stars.',
    duration: '18 Hours (Overnight)',
    bestTime: '3:00 PM – 9:30 AM Next Day',
    priceFrom: '₹2,900 / guest',
    highlights: [
      'Deep desert route away from road lights and crowds',
      'Freshly prepared Rajasthani vegetarian fire-cooked dinner',
      'Clean charpai cots, thick quilts, and morning sunrise breakfast',
    ],
    inclusions: ['4x4 transfer to desert trailhead', 'Camel ride', 'Dinner & breakfast', 'Clean desert bedding & mineral water'],
    image: IMAGES.desertCamp,
    featured: true,
  },
  {
    id: 'camel-village-trail',
    categoryId: 'camel-safari',
    subCategory: 'Full-Day Trail',
    title: 'Non-Touristic Desert Village Safari',
    tagline: 'Full-day Thar trek through traditional mud-wall hamlets',
    description:
      'Explore remote dhanis (desert settlements), desert oasis pools, and rolling dunes with shaded lunch breaks and unhurried cultural conversations.',
    duration: '6 – 7 Hours',
    bestTime: '9:00 AM – 4:00 PM',
    priceFrom: '₹2,200 / guest',
    highlights: [
      'Guided visit to traditional Thar pastoral hamlets',
      'Freshly cooked desert lunch under Khejri tree shade',
      'Private pace customized for couples or small groups',
    ],
    inclusions: ['Camel safari & local guide', 'Village trail', 'Fresh lunch & bottled water', 'Jeep transfer'],
    image: IMAGES.camelSafari,
  },

  // 02. DESERT CAMP
  {
    id: 'camp-luxury-swiss',
    categoryId: 'desert-camp',
    subCategory: 'Luxury Swiss Tent',
    title: 'Luxury Swiss Tent Desert Camp',
    tagline: 'Attached modern baths, folk dance, and lantern-lit gala dinner',
    description:
      'Experience timeless Thar hospitality in spacious insulated Swiss tents complete with warm wooden furnishings, attached bathrooms, cultural performances, and buffet dining.',
    duration: '1 Night / 2 Days',
    bestTime: 'Check-in 3:00 PM',
    priceFrom: '₹4,800 / tent',
    highlights: [
      'Traditional tikka & dhol welcome with welcome drink',
      'Sunset camel ride included with stay',
      'Live Manganiyar folk music, Kalbeliya dance & bonfire',
      'Lavish Rajasthani dinner and morning breakfast buffet',
    ],
    inclusions: ['Luxury Swiss tent with attached bath', 'Sunset camel safari', 'Cultural evening', 'Dinner & breakfast'],
    image: IMAGES.desertCamp,
    featured: true,
  },
  {
    id: 'camp-royal-maharaja',
    categoryId: 'desert-camp',
    subCategory: 'Royal Glamping',
    title: 'Royal Maharaja Glamping Suite',
    tagline: 'Private sit-out deck, butler service, and AC luxury tents',
    description:
      'Designed for honeymooners and luxury seekers: expansive heritage-draped tents with teak furniture, climate control, private dune veranda, and candlelit table service.',
    duration: '1 Night / 2 Days',
    bestTime: 'October – March',
    priceFrom: '₹8,500 / suite',
    highlights: [
      'Air-conditioned & heated luxury suite tent with private sit-out',
      'Private sunset jeep & camel safari combo',
      'Curated multi-course Rajasthani thali dining under lanterns',
    ],
    inclusions: ['Maharaja AC Suite Tent', 'Jeep & camel safari', 'Folk evening', 'All meals & refreshments'],
    image: IMAGES.heritage,
  },
  {
    id: 'camp-family-group',
    categoryId: 'desert-camp',
    subCategory: 'Family & Group Camp',
    title: 'Family & Group Cultural Desert Camp',
    tagline: 'Spacious adjacent tents with jeep, camel, and gala night',
    description:
      'Tailored for families and friend groups traveling together — neighboring clean tents, kid-friendly dining options, safe open courtyard, and lively Rajasthani folk evenings.',
    duration: '1 Night / 2 Days',
    bestTime: 'Year-round (Peak Oct–Mar)',
    priceFrom: '₹3,900 / tent',
    highlights: [
      'Adjacent cluster tents so families stay close together',
      'Evening tea, pakoras, folk music, and bonfire seating',
      'Flexible group packages with Jaisalmer city transfers',
    ],
    inclusions: ['Family Swiss tents', 'Evening cultural show', 'Rajasthani dinner & breakfast', 'Camel safari'],
    image: IMAGES.desertCamp,
  },
  {
    id: 'camp-khuri-quiet',
    categoryId: 'desert-camp',
    subCategory: 'Khuri Dunes Camp',
    title: 'Khuri Quiet Dunes Heritage Camp',
    tagline: 'Peaceful desert silence away from commercial crowds',
    description:
      'Set 45 km south of Jaisalmer near traditional Khuri village, offering serene golden dunes, warm mud-plaster cottages and canvas tents, and authentic home-style hospitality.',
    duration: '1 Night / 2 Days',
    bestTime: 'Check-in 3:30 PM',
    priceFrom: '₹4,200 / stay',
    highlights: [
      'Unspoiled tranquil dunes with dramatic dark night skies',
      'Authentic acoustic Manganiyar singing around a quiet fire',
      'Choice of traditional mud cottage or Swiss canvas tent',
    ],
    inclusions: ['Cottage or Swiss tent', 'Camel sunset ride', 'Acoustic folk night', 'Dinner & morning breakfast'],
    image: IMAGES.hero,
  },

  // 03. SIGHTSEEING
  {
    id: 'sight-fort-havelis',
    categoryId: 'sightseeing',
    subCategory: 'Fort & Havelis',
    title: 'Sonar Quila & Carved Havelis Tour',
    tagline: 'Jaisalmer Fort, Patwon Ki Haveli, Nathmal & Salim Singh Haveli',
    description:
      'Discover the world’s only living desert fort and Jaisalmer’s finest yellow-sandstone merchant mansions with an articulate government-licensed heritage storyteller.',
    duration: '4 – 5 Hours',
    bestTime: '8:30 AM – 1:30 PM',
    priceFrom: '₹1,500 / tour',
    highlights: [
      'Guided walk inside UNESCO World Heritage Jaisalmer Fort',
      'Detailed architectural tour of Patwon Ki Haveli & Nathmal Haveli',
      'Panoramic cannon-point viewpoints overlooking the Golden City',
    ],
    inclusions: ['Licensed local heritage guide', 'Curated walking & cab route', 'Bottled water'],
    image: IMAGES.sightseeing,
    featured: true,
  },
  {
    id: 'sight-longewala-tanot',
    categoryId: 'sightseeing',
    subCategory: 'Border Excursion',
    title: 'Longewala War Memorial & Tanot Mata',
    tagline: 'Full-day patriotic journey to the Indo-Pak desert frontier',
    description:
      'Travel across vast Thar desert highways in a comfortable AC cab to the revered Tanot Mata Temple and the 1971 Battle of Longewala War Memorial & Tank Museum.',
    duration: '8 – 9 Hours (Full Day)',
    bestTime: '7:30 AM Departure',
    priceFrom: '₹3,800 / cab',
    highlights: [
      'Comfortable private AC sedan or Innova Crysta with driver',
      'Darshan at historic Tanot Mata Temple',
      'Visit to Longewala War Museum, bunkers & captured tanks',
    ],
    inclusions: ['Private AC cab (round trip 260 km)', 'Experienced desert highway driver', 'Fuel & tolls'],
    image: IMAGES.hero,
  },
  {
    id: 'sight-gadisar-kuldhara',
    categoryId: 'sightseeing',
    subCategory: 'Heritage & Sunset',
    title: 'Gadisar Lake, Kuldhara & Bada Bagh',
    tagline: 'Royal cenotaphs, abandoned stone village, and lakeside pavilions',
    description:
      'A serene half-day circuit blending Jaisalmer’s historic water reservoir, the mysterious 13th-century ghost village of Kuldhara, and golden sunset chhatris at Bada Bagh.',
    duration: '5 Hours',
    bestTime: '1:30 PM – 6:30 PM',
    priceFrom: '₹2,100 / cab',
    highlights: [
      'Carved Tilon Ki Pol gateway and boating halt at Gadisar Lake',
      'Guided exploration of abandoned Paliwal village of Kuldhara',
      'Golden hour photography among royal sandstone cenotaphs at Bada Bagh',
    ],
    inclusions: ['Private AC vehicle with driver', 'Flexible photo stops', 'Hotel pickup & drop'],
    image: IMAGES.sightseeing,
  },
  {
    id: 'sight-jain-craft',
    categoryId: 'sightseeing',
    subCategory: 'Temples & Crafts',
    title: 'Jain Temples & Artisan Craft Walk',
    tagline: '12th-century Dilwara-style carvings and desert workshops',
    description:
      'Step inside Jaisalmer Fort’s serene interconnected Jain temples carved in golden limestone, followed by visits to family-run mirror-work embroidery and stone-carving studios.',
    duration: '3 Hours',
    bestTime: '8:00 AM – 11:00 AM',
    priceFrom: '₹1,200 / tour',
    highlights: [
      'Early morning access to 12th–15th century Jain Temples',
      'Zero-pressure visits to authentic local artisan workshops',
      'Hidden stepwells and quiet fort-lane coffee halt',
    ],
    inclusions: ['Local cultural guide', 'Artisan studio introductions', 'Morning refreshment stop'],
    image: IMAGES.heritage,
  },

  // 04. ADVENTURE
  {
    id: 'adv-jeep-bashing',
    categoryId: 'adventure',
    subCategory: 'Jeep Dune Bashing',
    title: '4x4 Thar Jeep Dune Bashing',
    tagline: 'High-octane ridge climbs across sweeping golden dunes',
    description:
      'Strap into an open-top 4x4 desert jeep piloted by veteran Thar off-road drivers for sweeping roller-coaster dune crests, drifting slopes, and panoramic sunset stops.',
    duration: '45 – 60 Minutes',
    bestTime: '4:00 PM – 6:30 PM',
    priceFrom: '₹2,400 / jeep',
    highlights: [
      'Private 4x4 off-road jeep seating up to 6 guests',
      'Custom thrill level (family-gentle or full adrenaline)',
      'Sunset stop atop the highest Sam dune ridge for photos',
    ],
    inclusions: ['Private 4x4 Thar/Gypsy jeep', 'Expert desert off-road driver', 'Dune viewpoint stop'],
    image: IMAGES.adventure,
    featured: true,
  },
  {
    id: 'adv-quad-biking',
    categoryId: 'adventure',
    subCategory: 'Quad Biking (ATV)',
    title: 'Desert Quad Biking (ATV) Circuit',
    tagline: 'Self-drive 200cc–400cc ATVs across sandy desert tracks',
    description:
      'Take control of powerful sand-tuned quad bikes on marked rolling desert loops with full safety briefing, helmets, and lead marshal escort.',
    duration: '30 – 45 Minutes',
    bestTime: '9:00 AM – 6:00 PM',
    priceFrom: '₹1,500 / rider',
    highlights: [
      'Solo or tandem ATV options for beginners and enthusiasts',
      'Full safety helmet, briefing, and guided desert circuit',
      'Action photo pauses on crisp golden slopes',
    ],
    inclusions: ['Well-maintained ATV quad bike', 'Safety helmet & briefing', 'Track marshal escort'],
    image: IMAGES.adventure,
  },
  {
    id: 'adv-parasailing',
    categoryId: 'adventure',
    subCategory: 'Air Sports',
    title: 'Desert Parasailing & Paramotoring',
    tagline: 'Soar above endless golden waves of the Thar Desert',
    description:
      'Lift gently off the dunes into clear Rajasthan skies for breathtaking aerial views of golden sand valleys, camps, and distant fort silhouettes.',
    duration: '15 – 25 Minutes Flight',
    bestTime: '7:00 AM – 10:30 AM & 4:00 PM – 6:00 PM',
    priceFrom: '₹2,000 / flight',
    highlights: [
      'Certified desert pilots and inspected harnesses',
      'Jeep-towed parasailing or motorized tandem paramotor option',
      'Optional GoPro aerial video capture of your flight',
    ],
    inclusions: ['Certified flight crew', 'All harness & safety gear', 'Pre-flight orientation'],
    image: IMAGES.hero,
  },
  {
    id: 'adv-sandboarding',
    categoryId: 'adventure',
    subCategory: 'Sandboarding',
    title: 'Dune Sandboarding & Ridge Trek',
    tagline: 'Carve smooth lines down steep virgin golden slip-faces',
    description:
      'Stand up or sit-glide down towering untouched sand slopes with waxed desert sandboards — an exhilarating, eco-friendly desert thrill for teens, couples, and families.',
    duration: '2 Hours',
    bestTime: '7:30 AM or 4:30 PM',
    priceFrom: '₹1,100 / guest',
    highlights: [
      'Waxed hardwood & composite boards for smooth gliding',
      'Beginner coaching on gentle slopes before tall ridges',
      'Chilled refreshments served on the dune crest',
    ],
    inclusions: ['Sandboard rental & wax', 'Instructor guidance', 'Refreshments'],
    image: IMAGES.camelSafari,
  },

  // 05. EXOTIC TOURS
  {
    id: 'exotic-rajasthan-circuit',
    categoryId: 'exotic-tours',
    subCategory: 'Rajasthan Circuits',
    title: 'Royal Western Rajasthan Circuit',
    tagline: 'Jaisalmer · Jodhpur · Udaipur curated heritage itinerary',
    description:
      'A seamless multi-day royal road journey crafted by Shekhawat Tours combining golden dunes, Jodhpur’s Mehrangarh Fort, and Udaipur’s serene palaces with one trusted chauffeur.',
    duration: '5 – 7 Days',
    bestTime: 'October – March',
    priceFrom: 'Custom Package',
    highlights: [
      'Dedicated AC Innova Crysta / Sedan throughout the circuit',
      'Curated heritage haveli stays & desert camp included',
      'Single 24/7 Shekhawat trip coordinator from arrival to departure',
    ],
    inclusions: ['Private AC transport', 'Curated hotel & camp bookings', 'Local heritage guides', 'Custom pacing'],
    image: IMAGES.hero,
  },
  {
    id: 'exotic-stargazing',
    categoryId: 'exotic-tours',
    subCategory: 'Stargazing',
    title: 'Deep-Desert Stargazing & Astro Night',
    tagline: 'Telescope sky-watch in zero-light-pollution Thar dunes',
    description:
      'Drive 60 minutes past town lights to a dark-sky desert clearing equipped with high-aperture telescopes, warm floor cushions, kahwa tea, and guided constellation storytelling.',
    duration: '4 Hours (Evening)',
    bestTime: '7:30 PM – 11:30 PM (New Moon ideal)',
    priceFrom: '₹3,200 / guest',
    highlights: [
      'Deep-sky viewing of planets, nebulae, and Milky Way bands',
      'Cozy rug lounge with warm wool blankets and spiced kahwa',
      'Private desert transfer to and from your Jaisalmer hotel',
    ],
    inclusions: ['4x4 dark-sky transfer', 'Telescope & sky guide', 'Warm beverages & snacks'],
    image: IMAGES.desertCamp,
    featured: true,
  },
  {
    id: 'exotic-village-immersion',
    categoryId: 'exotic-tours',
    subCategory: 'Cultural Immersion',
    title: 'Thar Artisan & Village Immersion',
    tagline: 'Meet desert weavers, Manganiyar musicians, and rural hosts',
    description:
      'Go beyond monuments into the living soul of western Rajasthan — share millet rotis with local families, watch handloom wool weaving, and hear centuries-old desert ballads.',
    duration: '5 Hours',
    bestTime: '9:30 AM – 2:30 PM',
    priceFrom: '₹2,600 / guest',
    highlights: [
      'Authentic home-hosted Marwari lunch in a desert hamlet',
      'Private acoustic session with traditional Manganiyar artists',
      'Respectful, small-group ethical cultural travel',
    ],
    inclusions: ['Private AC transport', 'Cultural host & translator', 'Home-cooked Marwari lunch'],
    image: IMAGES.camelSafari,
  },
  {
    id: 'exotic-photo-expedition',
    categoryId: 'exotic-tours',
    subCategory: 'Photography Tour',
    title: 'Golden City Photography Expedition',
    tagline: 'Dawn rooftops, stepwells, carved alleys, and dune silhouettes',
    description:
      'Curated exclusively around light — sunrise fort silhouettes from Vyas Chhatri, dramatic afternoon shadows in Patwon Haveli lanes, and golden backlit caravans on the dunes.',
    duration: 'Full Day (Split Dawn & Dusk)',
    bestTime: '5:30 AM & 3:30 PM',
    priceFrom: '₹3,500 / tour',
    highlights: [
      'Timed precisely for golden hour and blue hour angles',
      'Access to quiet rooftop vantage points and sandstone corridors',
      'Flexible vehicle waiting between shoots',
    ],
    inclusions: ['Local photo-route fixer', 'Private AC transport', 'Dune sunset caravan staging'],
    image: IMAGES.sightseeing,
  },

  // 06. SPECIAL EVENTS
  {
    id: 'event-desert-wedding',
    categoryId: 'special-events',
    subCategory: 'Desert Weddings',
    title: 'Royal Jaisalmer Destination Weddings',
    tagline: 'Sandstone palace venues, dune sangeet, and royal hospitality',
    description:
      'From intimate 50-guest haveli vows to grand 300-guest desert celebrations — we manage heritage venue bookings, guest airport fleets, folk welcome processions, and dune gala nights.',
    duration: '2 – 4 Days',
    bestTime: 'November – February',
    priceFrom: 'Bespoke Proposal',
    highlights: [
      'Curated shortlists of Jaisalmer palaces, forts & luxury desert camps',
      'Dedicated wedding guest fleet (Innovas, sedans & luxury coaches)',
      'Traditional Nagara, Manganiyar musicians & royal welcome rituals',
    ],
    inclusions: ['Venue & accommodation sourcing', 'Full guest logistics & fleet', 'Cultural troupe curation'],
    image: IMAGES.heritage,
    featured: true,
  },
  {
    id: 'event-candlelight-dinner',
    categoryId: 'special-events',
    subCategory: 'Private Dining',
    title: 'Private Candlelight Dune Dinner',
    tagline: 'Proposals, anniversaries, and lantern-lit desert feasts',
    description:
      'An unforgettable private table set amidst hundreds of glowing brass lanterns on an exclusive dune crest, accompanied by live acoustic sarangi music and bespoke royal dining.',
    duration: '3.5 Hours',
    bestTime: '6:30 PM – 10:00 PM',
    priceFrom: '₹7,500 / couple',
    highlights: [
      'Exclusive private dune seating decorated with brass lanterns & roses',
      'Personalized 4-course Rajasthani or continental dinner menu',
      'Optional live folk musician and private chauffeur transfer',
    ],
    inclusions: ['Private decorated dune setup', '4-course dinner & mocktails', 'Dedicated server', 'Private car transfer'],
    image: IMAGES.heritage,
  },
  {
    id: 'event-festival-gala',
    categoryId: 'special-events',
    subCategory: 'Festivals & Galas',
    title: 'Desert Festival & New Year Galas',
    tagline: 'Maru Mahotsav curated passes & NYE starlit celebrations',
    description:
      'Experience Jaisalmer’s iconic annual Desert Festival (Maru Mahotsav) or ring in New Year’s Eve on the golden dunes with reserved camp suites, gala dining, and smooth transport.',
    duration: '1 – 3 Nights',
    bestTime: 'Dec 31 & Feb Desert Festival',
    priceFrom: '₹6,500 / guest',
    highlights: [
      'Early-bird access to top-rated luxury camps before sell-out',
      'Guided Desert Festival procession & camel polo itinerary',
      'Guaranteed private transport during peak festival days',
    ],
    inclusions: ['Reserved camp or hotel stay', 'Gala dinner pass', 'Dedicated local transfers'],
    image: IMAGES.desertCamp,
  },
  {
    id: 'event-corporate-retreat',
    categoryId: 'special-events',
    subCategory: 'Corporate Offsites',
    title: 'Executive Desert Retreats & Offsites',
    tagline: 'Luxury camp buyouts, dune rallies, and leadership dinners',
    description:
      'Bring teams together in the stillness of the Thar with full-camp buyouts, 4x4 team treasure hunts across the dunes, audio-visual setups, and seamless flight/rail logistics.',
    duration: '2 – 3 Days',
    bestTime: 'October – March',
    priceFrom: 'Custom Corporate Quote',
    highlights: [
      'Complete private buyout of 20–60 luxury desert tents or heritage hotel',
      'Custom 4x4 desert team-building rally and evening awards gala',
      'Airport charters, coach transfers & dedicated on-site desk',
    ],
    inclusions: ['Venue buyout coordination', 'Group transport fleet', 'Team desert activities', 'Dedicated event manager'],
    image: IMAGES.adventure,
  },

  // 07. HOTEL
  {
    id: 'hotel-heritage-haveli',
    categoryId: 'hotel',
    subCategory: 'Heritage Haveli',
    title: 'Carved Heritage Haveli Stays',
    tagline: 'Restored yellow-sandstone mansions with fort-view rooftops',
    description:
      'Stay inside authentic centuries-old Jaisalmer architecture featuring hand-carved jharokha windows, quiet sandstone courtyards, and candlelit rooftop views of Sonar Quila.',
    duration: 'Per Night',
    bestTime: 'Year-round',
    priceFrom: '₹3,600 / night',
    highlights: [
      'Direct sunset views of the illuminated Jaisalmer Fort',
      'Personally verified cleanliness, linen quality & warm staff',
      'Preferential Shekhawat partner rates with complimentary pickup',
    ],
    inclusions: ['Heritage AC room', 'Complimentary breakfast', 'Railway/Bus station pickup'],
    image: IMAGES.heritage,
    featured: true,
  },
  {
    id: 'hotel-luxury-resort',
    categoryId: 'hotel',
    subCategory: 'Luxury Resort',
    title: 'Luxury Sandstone Resorts & Palaces',
    tagline: 'Courtyard pools, royal suites, spa, and fine dining',
    description:
      'Indulge in Jaisalmer’s finest 4-star and 5-star desert palace resorts offering lush courtyards, temperature-controlled pools, regal suites, and serene desert lawns.',
    duration: 'Per Night',
    bestTime: 'Year-round',
    priceFrom: '₹7,800 / night',
    highlights: [
      'Handpicked palace properties on Sam Road & city outskirts',
      'Room upgrades & honeymoon decor arranged on request',
      'Seamless pairing with private sightseeing & desert camp nights',
    ],
    inclusions: ['Luxury suite accommodation', 'Buffet breakfast', 'Pool & wellness access', 'Concierge support'],
    image: IMAGES.sightseeing,
  },
  {
    id: 'hotel-boutique-fort',
    categoryId: 'hotel',
    subCategory: 'Boutique Hotel',
    title: 'Boutique Fort-View Hotels',
    tagline: 'Clean modern comfort steps from Jaisalmer landmarks',
    description:
      'Thoughtfully designed contemporary sandstone hotels blending quiet soft-modern interiors, spotless bathrooms, fast Wi-Fi, and easy access to the fort and markets.',
    duration: 'Per Night',
    bestTime: 'Year-round',
    priceFrom: '₹2,600 / night',
    highlights: [
      'Modern rooms with warm sandstone accents and rooftop cafés',
      'Ideal for couples, solo travelers, and remote workcations',
      'Flexible check-in assistance via Shekhawat desk',
    ],
    inclusions: ['Deluxe AC room', 'Morning breakfast', 'High-speed Wi-Fi'],
    image: IMAGES.heritage,
  },
  {
    id: 'hotel-family-value',
    categoryId: 'hotel',
    subCategory: 'Family & Value',
    title: 'Verified Family & Value Stays',
    tagline: 'Spotless central rooms with easy parking and warm hosts',
    description:
      'Hand-inspected budget-friendly family rooms near Hanuman Circle and Fort Road — guaranteed clean linen, reliable hot water, safe parking, and honest pricing.',
    duration: 'Per Night',
    bestTime: 'Year-round',
    priceFrom: '₹1,650 / night',
    highlights: [
      'Triple and interconnecting family room layouts available',
      'Zero hidden charges — transparent local tariffs',
      'Minutes from Jaisalmer Fort, Gadisar Lake & bus/rail hubs',
    ],
    inclusions: ['Clean AC family room', '24-hour hot water', 'Free parking & travel desk'],
    image: IMAGES.sightseeing,
  },

  // 08. TAXI
  {
    id: 'taxi-airport-rail',
    categoryId: 'taxi',
    subCategory: 'Airport & Railway',
    title: 'Airport & Railway Station Transfers',
    tagline: 'Punctual meet-and-greet AC pickups across Jaisalmer',
    description:
      'Step off your flight at Jaisalmer Airport (JSA) or Jaisalmer Railway Station straight into a spotless air-conditioned sedan or SUV with a uniformed Shekhawat chauffeur waiting.',
    duration: '20 – 40 Minutes',
    bestTime: '24/7 Flight & Train Tracked',
    priceFrom: '₹650 / transfer',
    highlights: [
      'Real-time flight & train arrival tracking — zero waiting stress',
      'Spotless Dzire, Ertiga, or Innova Crysta with luggage assistance',
      'Fixed transparent fare to city hotels or Sam Desert Camps',
    ],
    inclusions: ['Private AC cab', 'Meet & greet chauffeur', 'Fuel & parking charges'],
    image: IMAGES.adventure,
  },
  {
    id: 'taxi-local-dunes',
    categoryId: 'taxi',
    subCategory: 'Local & Dunes Cab',
    title: 'Full-Day City & Sam Dunes Sightseeing Cab',
    tagline: 'Dedicated AC car for Fort, Kuldhara, Bada Bagh & Sam',
    description:
      'Explore Jaisalmer completely on your own schedule with a courteous local driver who knows every monument opening hour, quiet sunset ridge, and authentic dining spot.',
    duration: '10 – 12 Hours',
    bestTime: 'Flexible Departure',
    priceFrom: '₹2,200 / day',
    highlights: [
      'Covers City Fort, Havelis, Gadisar Lake, Kuldhara & Sam Dunes',
      'Zero rushing — stop wherever you want for photos or lunch',
      'Available in Sedan (4 pax), Ertiga (6 pax) & Innova Crysta (7 pax)',
    ],
    inclusions: ['Dedicated AC vehicle', 'Experienced Jaisalmer driver', 'City & Sam route fuel'],
    image: IMAGES.hero,
    featured: true,
  },
  {
    id: 'taxi-outstation',
    categoryId: 'taxi',
    subCategory: 'Outstation Cabs',
    title: 'Outstation Rajasthan One-Way & Round Trips',
    tagline: 'Jaisalmer to Jodhpur, Jaipur, Udaipur, Bikaner & Barmer',
    description:
      'Comfortable highway-ready cabs for intercity travel across Rajasthan. Transparent per-km or fixed one-way drop tariffs with verified highway drivers.',
    duration: 'One-Way / Multi-Day',
    bestTime: '24/7 Dispatch',
    priceFrom: '₹12 / km (Sedan)',
    highlights: [
      'Popular routes: Jaisalmer → Jodhpur (4.5 hrs), Bikaner (5.5 hrs), Udaipur & Jaipur',
      'Clean, well-serviced AC fleet with ample roof/boot luggage space',
      'Instant fare confirmation over WhatsApp before pickup',
    ],
    inclusions: ['Highway-tested AC vehicle', 'Experienced outstation driver', 'Transparent itemized quote'],
    image: IMAGES.adventure,
  },
  {
    id: 'taxi-tempo-coach',
    categoryId: 'taxi',
    subCategory: 'Group & Tempo',
    title: 'Tempo Traveller & Luxury Group Coaches',
    tagline: '12, 17 & 26-seater pushback AC fleet for families & weddings',
    description:
      'Keep your whole family, student group, or wedding guests traveling comfortably together in Maharaja-seat AC Tempo Travellers and luxury coaches.',
    duration: 'Local / Multi-Day',
    bestTime: 'Advance & Same-Day Booking',
    priceFrom: '₹4,500 / day',
    highlights: [
      '12-seater, 17-seater Maharaja & 26-seater luxury AC coaches',
      'Pushback seats, ice-box, charging ports & generous luggage bay',
      'Ideal for Rajasthan circuits, corporate groups & wedding shuttles',
    ],
    inclusions: ['AC Tempo Traveller / Coach', 'Uniformed highway driver', 'Music system & charging points'],
    image: IMAGES.sightseeing,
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
