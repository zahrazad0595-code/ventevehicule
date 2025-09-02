export interface Parcelle {
  id: string;
  title: string;
  location: string;
  area: number; // en m²
  price: number;
  type: string; // Résidentiel, Commercial, Industriel, etc.
  zoning: string; // Zone urbaine, rurale, etc.
  description: string;
  photos: string[];
  isFeatured: boolean;
  isNew: boolean;
  hasElectricity: boolean;
  hasWater: boolean;
  hasRoad: boolean;
  phone: string;
  createdAt: string;
  updatedAt: string;
}

export interface ParcelleFormData {
  title: string;
  location: string;
  area: number;
  price: number;
  type: string;
  zoning: string;
  description: string;
  photos: string[];
  isFeatured: boolean;
  isNew: boolean;
  hasElectricity: boolean;
  hasWater: boolean;
  hasRoad: boolean;
  phone: string;
}