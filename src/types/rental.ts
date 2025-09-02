export interface Rental {
  id: string;
  title: string;
  location: string;
  type: string; // Appartement, Maison, Studio, Villa
  rooms: number;
  bathrooms: number;
  area: number; // en m²
  monthlyRent: number;
  deposit: number; // caution
  description: string;
  photos: string[];
  isFeatured: boolean;
  isNew: boolean;
  isFurnished: boolean;
  hasParking: boolean;
  hasGarden: boolean;
  hasBalcony: boolean;
  hasAirConditioning: boolean;
  phone: string;
  createdAt: string;
  updatedAt: string;
}

export interface RentalFormData {
  title: string;
  location: string;
  type: string;
  rooms: number;
  bathrooms: number;
  area: number;
  monthlyRent: number;
  deposit: number;
  description: string;
  photos: string[];
  isFeatured: boolean;
  isNew: boolean;
  isFurnished: boolean;
  hasParking: boolean;
  hasGarden: boolean;
  hasBalcony: boolean;
  hasAirConditioning: boolean;
  phone: string;
}