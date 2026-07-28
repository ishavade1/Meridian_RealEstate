const img = (id) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=600&h=700&q=80`;

export const agents = [
  {
    id: 'a-01',
    name: 'Isabella Moreau',
    role: 'Senior Partner, Luxury Estates',
    photo: img('photo-1580489944761-15a19d654956'),
    phone: '+1 (212) 555-0148',
    email: 'isabella.moreau@meridianestates.com',
    bio: 'With over 15 years in ultra-prime real estate, Isabella has closed over $900M in transactions across New York and the Hamptons.',
    specialties: ['Penthouses', 'Waterfront Estates', 'New Development'],
    deals: 214,
    rating: 4.9,
  },
  {
    id: 'a-02',
    name: 'Marcus Chen',
    role: 'Director of Architectural Sales',
    photo: img('photo-1519085360753-af0119f7cbe7'),
    phone: '+1 (310) 555-0172',
    email: 'marcus.chen@meridianestates.com',
    bio: 'Marcus specializes in architecturally significant homes across California, pairing design expertise with sharp market strategy.',
    specialties: ['Modern Villas', 'Architectural Homes', 'Relocation'],
    deals: 176,
    rating: 4.8,
  },
  {
    id: 'a-03',
    name: 'Sophia Ramirez',
    role: 'Senior Agent, Urban Residences',
    photo: img('photo-1544005313-94ddf0286df2'),
    phone: '+1 (415) 555-0136',
    email: 'sophia.ramirez@meridianestates.com',
    bio: 'Sophia guides first-time buyers and seasoned investors alike through the fast-moving urban condo and rental markets.',
    specialties: ['Condominiums', 'Rentals', 'First-Time Buyers'],
    deals: 143,
    rating: 4.9,
  },
  {
    id: 'a-04',
    name: 'Daniel Whitfield',
    role: 'Agent, Historic & Family Homes',
    photo: img('photo-1500648767791-00dcc994a43e'),
    phone: '+1 (617) 555-0159',
    email: 'daniel.whitfield@meridianestates.com',
    bio: 'Daniel brings a preservationist’s eye to historic and family homes, helping clients find character without compromise.',
    specialties: ['Historic Homes', 'Family Residences', 'Renovation Advisory'],
    deals: 128,
    rating: 4.7,
  },
];

export const getAgentById = (id) => agents.find((a) => a.id === id);
