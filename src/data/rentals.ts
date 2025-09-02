import { Rental } from '../types/rental';

export const initialRentals: Rental[] = [
  {
    id: '1',
    title: 'Appartement 3 pièces - Héron',
    location: 'Héron',
    type: 'Appartement',
    rooms: 3,
    bathrooms: 2,
    area: 85,
    monthlyRent: 180000,
    deposit: 360000,
    description: 'Bel appartement moderne avec vue sur mer, proche des commodités.',
    photos: [
      'https://images.pexels.com/photos/1571460/pexels-photo-1571460.jpeg',
      'https://images.pexels.com/photos/1571453/pexels-photo-1571453.jpeg'
    ],
    isFeatured: true,
    isNew: false,
    isFurnished: true,
    hasParking: true,
    hasGarden: false,
    hasBalcony: true,
    hasAirConditioning: true,
    phone: '+253 77 98 76 54',
    createdAt: '2025-01-21T10:00:00Z',
    updatedAt: '2025-01-21T10:00:00Z'
  },
  {
    id: '2',
    title: 'Villa 4 chambres - Plateau du Serpent',
    location: 'Plateau du Serpent',
    type: 'Villa',
    rooms: 4,
    bathrooms: 3,
    area: 200,
    monthlyRent: 450000,
    deposit: 900000,
    description: 'Villa spacieuse avec jardin, idéale pour famille.',
    photos: [
      'https://images.pexels.com/photos/1396132/pexels-photo-1396132.jpeg',
      'https://images.pexels.com/photos/1396122/pexels-photo-1396122.jpeg',
      'https://images.pexels.com/photos/2724749/pexels-photo-2724749.jpeg'
    ],
    isFeatured: false,
    isNew: true,
    isFurnished: false,
    hasParking: true,
    hasGarden: true,
    hasBalcony: false,
    hasAirConditioning: true,
    phone: '+253 77 98 76 55',
    createdAt: '2025-01-21T11:00:00Z',
    updatedAt: '2025-01-21T11:00:00Z'
  },
  {
    id: '3',
    title: 'Studio meublé - Centre-ville',
    location: 'Centre-ville',
    type: 'Studio',
    rooms: 1,
    bathrooms: 1,
    area: 35,
    monthlyRent: 120000,
    deposit: 240000,
    description: 'Studio moderne entièrement meublé, parfait pour jeune professionnel.',
    photos: [
      'https://images.pexels.com/photos/1571468/pexels-photo-1571468.jpeg'
    ],
    isFeatured: true,
    isNew: true,
    isFurnished: true,
    hasParking: false,
    hasGarden: false,
    hasBalcony: true,
    hasAirConditioning: true,
    phone: '+253 77 98 76 56',
    createdAt: '2025-01-21T12:00:00Z',
    updatedAt: '2025-01-21T12:00:00Z'
  }
];