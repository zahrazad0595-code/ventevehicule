import { Parcelle } from '../types/parcelle';

export const initialParcelles: Parcelle[] = [
  {
    id: '1',
    title: 'Terrain Résidentiel - Balbala',
    location: 'Balbala',
    area: 500,
    price: 15000000,
    type: 'Résidentiel',
    zoning: 'Zone urbaine',
    description: 'Excellent terrain résidentiel dans un quartier en développement, proche des commodités.',
    photos: [
      'https://images.pexels.com/photos/1396122/pexels-photo-1396122.jpeg',
      'https://images.pexels.com/photos/2724749/pexels-photo-2724749.jpeg'
    ],
    isFeatured: true,
    isNew: false,
    hasElectricity: true,
    hasWater: true,
    hasRoad: true,
    phone: '+253 77 65 43 21',
    createdAt: '2025-01-21T10:00:00Z',
    updatedAt: '2025-01-21T10:00:00Z'
  },
  {
    id: '2',
    title: 'Terrain Commercial - Centre-ville',
    location: 'Centre-ville',
    area: 800,
    price: 35000000,
    type: 'Commercial',
    zoning: 'Zone commerciale',
    description: 'Terrain commercial stratégiquement situé en centre-ville, idéal pour commerce ou bureau.',
    photos: [
      'https://images.pexels.com/photos/1115804/pexels-photo-1115804.jpeg',
      'https://images.pexels.com/photos/2724748/pexels-photo-2724748.jpeg',
      'https://images.pexels.com/photos/1370704/pexels-photo-1370704.jpeg'
    ],
    isFeatured: false,
    isNew: true,
    hasElectricity: true,
    hasWater: true,
    hasRoad: true,
    phone: '+253 77 65 43 22',
    createdAt: '2025-01-21T11:00:00Z',
    updatedAt: '2025-01-21T11:00:00Z'
  },
  {
    id: '3',
    title: 'Grande Parcelle - Doraleh',
    location: 'Doraleh',
    area: 2000,
    price: 25000000,
    type: 'Industriel',
    zoning: 'Zone industrielle',
    description: 'Grande parcelle industrielle près du port, parfaite pour activités logistiques.',
    photos: [
      'https://images.pexels.com/photos/2724748/pexels-photo-2724748.jpeg'
    ],
    isFeatured: true,
    isNew: true,
    hasElectricity: false,
    hasWater: false,
    hasRoad: true,
    phone: '+253 77 65 43 23',
    createdAt: '2025-01-21T12:00:00Z',
    updatedAt: '2025-01-21T12:00:00Z'
  }
];