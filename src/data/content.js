export const images = {
  hero: 'https://images.unsplash.com/photo-1510414842594-a61c69b5ae57?auto=format&fit=crop&w=2400&q=92',
  architecture: 'https://images.unsplash.com/photo-1759472077408-a4cdfd4ff3dd?auto=format&fit=crop&w=2200&q=88',
  aerialSriLanka: 'https://images.unsplash.com/photo-1672289945029-817528cf089b?auto=format&fit=crop&w=2200&q=88',
  oceanHouse: 'https://images.unsplash.com/photo-1759472077408-a4cdfd4ff3dd?auto=format&fit=crop&w=2000&q=88',
  cliffPavilion: 'https://images.unsplash.com/photo-1776876648949-63ccabf63b10?auto=format&fit=crop&w=2000&q=88',
  gardenResidence: 'https://images.unsplash.com/photo-1774280960001-ce8169cfc38f?auto=format&fit=crop&w=2000&q=88',
  yacht: 'https://images.unsplash.com/photo-1778509391861-01926717d1fc?auto=format&fit=crop&w=2000&q=88',
  dining: 'https://images.unsplash.com/photo-1778694276945-a3ee92331709?auto=format&fit=crop&w=2000&q=88',
  wellness: 'https://images.unsplash.com/photo-1750271329147-a0d3418bae41?auto=format&fit=crop&w=2000&q=88',
  sunsetPool: 'https://images.unsplash.com/photo-1758778689622-b756560264ef?auto=format&fit=crop&w=2200&q=88',
  tropicalPool: 'https://images.unsplash.com/photo-1774280960001-ce8169cfc38f?auto=format&fit=crop&w=1800&q=86',
  spaDetail: 'https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=1800&q=86',
  coast: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=2200&q=88',
};

export const villas = [
  {
    number: '01',
    name: 'Ocean House',
    eyebrow: 'The horizon residence',
    meta: '2 guests · private infinity pool · 185 m²',
    copy: 'A timber-framed sanctuary opening completely toward the Indian Ocean, with a private host and a horizon that belongs only to you.',
    image: images.oceanHouse,
    features: ['Ocean-facing bedroom', 'Private infinity pool', 'Dedicated host'],
  },
  {
    number: '02',
    name: 'Cliff Pavilion',
    eyebrow: 'Suspended above the coast',
    meta: '2 guests · plunge pool · 160 m²',
    copy: 'Carved into the highest edge of AYORA, where every room follows the sea and sunset arrives without interruption.',
    image: images.cliffPavilion,
    features: ['Clifftop terrace', 'Sunset lounge', 'Open-air bathing'],
  },
  {
    number: '03',
    name: 'Garden Residence',
    eyebrow: 'Hidden inside the canopy',
    meta: '4 guests · two bedrooms · 240 m²',
    copy: 'A secluded tropical residence wrapped around water, shade and a private garden alive with the sounds of the island.',
    image: images.gardenResidence,
    features: ['Two private suites', 'Courtyard pool', 'Family host service'],
  },
];

export const experiences = [
  {
    number: '01',
    title: 'Sail beyond sunset',
    label: 'The Indian Ocean · privately',
    text: 'Leave Mirissa as the coast turns gold, with a private crew, chilled champagne and no itinerary beyond the horizon.',
    image: images.yacht,
  },
  {
    number: '02',
    title: 'Dine where the island ends',
    label: 'A table for two · after dark',
    text: 'A fire-lit dinner at the cliff’s quietest edge, composed from the day’s catch, southern spices and the garden.',
    image: images.dining,
  },
  {
    number: '03',
    title: 'Return to your own rhythm',
    label: 'Wellbeing · intuitively shaped',
    text: 'Ayurvedic ritual, ocean air and unhurried treatments designed around how your body feels that day.',
    image: images.wellness,
  },
];

export const diningItems = [
  {
    number: '01',
    name: 'The Edge',
    eyebrow: 'Clifftop dining',
    copy: 'Sri Lankan produce and fire-led cooking served above the ocean, from the first light of breakfast to candlelit evenings.',
    image: images.dining,
  },
  {
    number: '02',
    name: 'The Garden Table',
    eyebrow: 'Eight seats only',
    copy: 'A daily tasting menu shaped by what is gathered from AYORA’s garden, nearby farms and the morning market.',
    image: images.architecture,
  },
  {
    number: '03',
    name: 'Anywhere, privately',
    eyebrow: 'No fixed address',
    copy: 'Your villa, a hidden cove or a table among cinnamon trees—private dining follows the moment rather than a venue.',
    image: images.sunsetPool,
  },
];

export const wellnessItems = [
  {
    number: '01',
    name: 'Ayurvedic Grounding',
    eyebrow: '90 minutes · private pavilion',
    copy: 'A warm-oil ritual guided by a personal consultation and Sri Lankan botanicals selected for your present state.',
    image: images.spaDetail,
  },
  {
    number: '02',
    name: 'Ocean Breath',
    eyebrow: 'At sunrise · cliff deck',
    copy: 'Breathwork and slow movement held above the sea before the resort wakes.',
    image: images.sunsetPool,
  },
  {
    number: '03',
    name: 'The Seven-Day Return',
    eyebrow: 'A private wellness journey',
    copy: 'Treatments, nutrition, movement and rest shaped daily by AYORA’s wellness team rather than a fixed programme.',
    image: images.wellness,
  },
];

export const galleryItems = [
  { image: images.hero, caption: 'The southern edge' },
  { image: images.oceanHouse, caption: 'Ocean House' },
  { image: images.yacht, caption: 'Mirissa at dusk' },
  { image: images.gardenResidence, caption: 'Garden Residence' },
  { image: images.dining, caption: 'Dinner after sunset' },
  { image: images.sunsetPool, caption: 'The quiet hour' },
  { image: images.aerialSriLanka, caption: 'Inside the canopy' },
  { image: images.wellness, caption: 'An evening without time' },
];

export const pageContent = {
  villas: {
    eyebrow: 'Fourteen private sanctuaries',
    title: 'Spaces made for disappearing.',
    intro: 'Every residence is open to the landscape and closed to interruption—private pools, personal hosts and room to become unreachable.',
    hero: images.oceanHouse,
    statement: 'Privacy is not an amenity here. It is the architecture.',
    items: villas,
  },
  experiences: {
    eyebrow: 'The island, privately',
    title: 'Not itineraries. Encounters.',
    intro: 'Journeys shaped by tides, seasons and local knowledge, with enough freedom for the unforgettable to arrive on its own.',
    hero: images.yacht,
    statement: 'The best moments at AYORA are never scheduled too precisely.',
    items: experiences.map((item) => ({ ...item, name: item.title, eyebrow: item.label, copy: item.text })),
  },
  dining: {
    eyebrow: 'Coast, garden and fire',
    title: 'The island, served slowly.',
    intro: 'Menus move with the fishermen, the garden and the southern seasons. Nothing travels farther than it needs to.',
    hero: images.dining,
    statement: 'Dinner begins with the place, not the plate.',
    items: diningItems,
  },
  wellness: {
    eyebrow: 'Ritual and restoration',
    title: 'Come back to yourself.',
    intro: 'Sri Lankan healing traditions and contemporary wellbeing, interpreted quietly and shaped around the individual.',
    hero: images.wellness,
    statement: 'There is no standard journey because no two bodies arrive the same.',
    items: wellnessItems,
  },
  gallery: {
    eyebrow: 'A glimpse of AYORA',
    title: 'Light. Stone. Water. Stillness.',
    intro: 'Fragments of the landscape, architecture and unhurried moments that define life on this private edge of Sri Lanka.',
    hero: images.sunsetPool,
    statement: 'Some places can be photographed. Others can only be remembered.',
    items: galleryItems,
  },
  about: {
    eyebrow: 'Our philosophy',
    title: 'Built gently into the island.',
    intro: 'AYORA was imagined as a retreat that belongs to its landscape—quiet in architecture, generous in spirit and unmistakably Sri Lankan.',
    hero: images.aerialSriLanka,
    statement: 'Architecture that yields to the wild.',
    items: [
      {
        number: '01',
        name: 'The land came first',
        eyebrow: 'Architecture',
        copy: 'Existing trees, the natural fall of the cliff and monsoon paths determined where every residence could sit.',
        image: images.architecture,
      },
      {
        number: '02',
        name: 'Southern by nature',
        eyebrow: 'A sense of place',
        copy: 'Cinnamon, clay, local stone, coastal timber and the instinctive warmth of Sri Lankan hospitality shape every stay.',
        image: images.aerialSriLanka,
      },
      {
        number: '03',
        name: 'Only fourteen keys',
        eyebrow: 'Privacy by design',
        copy: 'AYORA remains intentionally small so space, silence and personal service are never diluted.',
        image: images.hero,
      },
    ],
  },
  contact: {
    eyebrow: 'A personal invitation',
    title: 'Your journey begins quietly.',
    intro: 'Share the shape of your stay with our reservations team. Every arrival is considered individually.',
    hero: images.coast,
  },
};
