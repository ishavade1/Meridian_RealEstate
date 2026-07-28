const img = (id, w = 200, h = 200) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&h=${h}&q=80`;
const cityImg = (id) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=800&h=1000&q=80`;

export const testimonials = [
  {
    id: 't1',
    name: 'Charlotte Bennett',
    role: 'Bought a home in Manhattan',
    photo: img('photo-1544005313-94ddf0286df2'),
    quote:
      'Meridian Estates found us a home we didn’t know we were looking for. Isabella’s market knowledge and negotiation made a competitive deal feel effortless.',
    rating: 5,
  },
  {
    id: 't2',
    name: 'James Alderman',
    role: 'Sold a property in Malibu',
    photo: img('photo-1500648767791-00dcc994a43e'),
    quote:
      'From staging to closing, the team handled every detail with precision. We sold above asking within eleven days of listing.',
    rating: 5,
  },
  {
    id: 't3',
    name: 'Priya Nair',
    role: 'Rented in San Francisco',
    photo: img('photo-1573497019940-1c28c88b4f3e'),
    quote:
      'Sophia understood exactly what we needed and respected our timeline. The whole process felt personal, not transactional.',
    rating: 5,
  },
  {
    id: 't4',
    name: 'Robert & Elena Diaz',
    role: 'Bought an estate in Napa Valley',
    photo: img('photo-1519085360753-af0119f7cbe7'),
    quote:
      'Their attention to the details that mattered to us — the vineyard, the light, the privacy — made all the difference in our search.',
    rating: 5,
  },
];

export const stats = [
  { id: 's1', label: 'Properties Sold', value: 1280, suffix: '+' },
  { id: 's2', label: 'Happy Clients', value: 3400, suffix: '+' },
  { id: 's3', label: 'Years of Experience', value: 18, suffix: '' },
  { id: 's4', label: 'Cities Served', value: 24, suffix: '' },
];

export const featuredLocations = [
  { id: 'l1', city: 'Manhattan, New York', count: 42, image: cityImg('photo-1496442226666-8d4d0e62e6e9') },
  { id: 'l2', city: 'Beverly Hills, California', count: 27, image: cityImg('photo-1444723121867-7a241cacace9') },
  { id: 'l3', city: 'Miami, Florida', count: 35, image: cityImg('photo-1506966953602-c20cc11f75e3') },
  { id: 'l4', city: 'Napa Valley, California', count: 14, image: cityImg('photo-1506905925346-21bda4d32df4') },
];

export const whyChooseUs = [
  {
    id: 'w1',
    icon: 'ShieldCheck',
    title: 'Trusted Expertise',
    description: 'Eighteen years guiding buyers and sellers through the most significant transaction of their lives.',
  },
  {
    id: 'w2',
    icon: 'Gem',
    title: 'Curated Portfolio',
    description: 'Every listing is personally vetted for quality, location, and long-term value.',
  },
  {
    id: 'w3',
    icon: 'Handshake',
    title: 'White-Glove Service',
    description: 'A dedicated agent manages your journey end-to-end, from first tour to closing day.',
  },
  {
    id: 'w4',
    icon: 'TrendingUp',
    title: 'Market Intelligence',
    description: 'Proprietary data and local insight ensure every price and offer is grounded in reality.',
  },
];

export const timeline = [
  { year: '2008', title: 'Founded in Manhattan', description: 'Meridian Estates opened its first office with a team of three, focused on boutique residential sales.' },
  { year: '2013', title: 'Expanded to the West Coast', description: 'Opened our Beverly Hills office to serve California’s luxury and architectural home market.' },
  { year: '2017', title: 'Launched Rental Division', description: 'Introduced a dedicated leasing team to serve urban professionals across our core markets.' },
  { year: '2020', title: '$1B in Career Sales', description: 'Crossed one billion dollars in cumulative transaction volume across the firm.' },
  { year: '2024', title: 'National Recognition', description: 'Named a top-25 boutique brokerage by Real Estate Weekly, with offices in six states.' },
];

export const awards = [
  { id: 'aw1', title: 'Top Boutique Brokerage', year: '2024', org: 'Real Estate Weekly' },
  { id: 'aw2', title: 'Best Client Experience', year: '2023', org: 'National Association of Realtors' },
  { id: 'aw3', title: 'Luxury Marketing Excellence', year: '2022', org: 'Sotheby’s Alliance Awards' },
  { id: 'aw4', title: 'Rising Brokerage of the Year', year: '2015', org: 'Real Estate Weekly' },
];

export const faqs = [
  {
    id: 'f1',
    question: 'How do I schedule a private viewing?',
    answer:
      'Reach out through the contact form, call our office directly, or message the listing agent on any property page. We typically arrange viewings within 24–48 hours.',
  },
  {
    id: 'f2',
    question: 'Do you work with buyers relocating from another city or country?',
    answer:
      'Yes — relocation is one of our core specialties. We offer virtual tours, neighborhood briefings, and coordination with local partners for a smooth transition.',
  },
  {
    id: 'f3',
    question: 'What fees should I expect when buying or selling?',
    answer:
      'Standard brokerage commission applies to sales, typically covered by the seller. Buyers are never charged agency fees. We’ll walk you through the specifics before you sign anything.',
  },
  {
    id: 'f4',
    question: 'Can you help with mortgage pre-approval?',
    answer:
      'We partner with a network of trusted lenders and can make introductions, plus our built-in mortgage calculator helps you estimate monthly payments before you apply.',
  },
  {
    id: 'f5',
    question: 'Do you handle rental properties as well as sales?',
    answer:
      'Yes. Our leasing division manages rentals across all our markets, with the same level of service and vetting as our sales listings.',
  },
];
