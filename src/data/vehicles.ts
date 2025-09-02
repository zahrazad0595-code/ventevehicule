import { Vehicle } from '../types/vehicle';

export const initialVehicles: Vehicle[] = [
  {
    id: '1',
    brand: 'BMW',
    model: 'Serie 3',
    year: 2020,
    price: 5070000,
    mileage: 45000,
    fuel: 'Essence',
    transmission: 'Automatique',
    color: 'Noir',
    description: 'BMW Serie 3 en excellent état, entretien régulier, un seul propriétaire.',
    photos: [
      'https://images.pexels.com/photos/244206/pexels-photo-244206.jpeg',
      'https://images.pexels.com/photos/136872/pexels-photo-136872.jpeg',
      'https://images.pexels.com/photos/3802510/pexels-photo-3802510.jpeg'
    ],
    isFeatured: true,
    isNew: false,
    phone: '+253 77 12 34 56',
    createdAt: '2025-01-21T10:00:00Z',
    updatedAt: '2025-01-21T10:00:00Z'
  },
  {
    id: '2',
    brand: 'Audi',
    model: 'A4',
    year: 2019,
    price: 4428000,
    mileage: 62000,
    fuel: 'Diesel',
    transmission: 'Manuelle',
    color: 'Blanc',
    description: 'Audi A4 diesel économique, parfaite pour les longs trajets.',
    photos: [
      'https://images.pexels.com/photos/3874748/pexels-photo-3874748.jpeg',
      'https://images.pexels.com/photos/1213294/pexels-photo-1213294.jpeg'
    ],
    isFeatured: false,
    isNew: true,
    phone: '+253 77 12 34 57',
    createdAt: '2025-01-21T11:00:00Z',
    updatedAt: '2025-01-21T11:00:00Z'
  },
  {
    id: '3',
    brand: 'Mercedes',
    model: 'Classe C',
    year: 2021,
    price: 6364000,
    mileage: 28000,
    fuel: 'Hybride',
    transmission: 'Automatique',
    color: 'Gris',
    description: 'Mercedes Classe C hybride, technologie de pointe et confort premium.',
    photos: [
      'https://images.pexels.com/photos/1118786/pexels-photo-1118786.jpeg',
      'https://images.pexels.com/photos/909907/pexels-photo-909907.jpeg',
      'https://images.pexels.com/photos/1719648/pexels-photo-1719648.jpeg',
      'https://images.pexels.com/photos/3311574/pexels-photo-3311574.jpeg'
    ],
    isFeatured: true,
    isNew: true,
    phone: '+253 77 12 34 58',
    createdAt: '2025-01-21T12:00:00Z',
    updatedAt: '2025-01-21T12:00:00Z'
  }
];