export interface Vehicle {
  id: string;
  brand: string;
  brandId?: string;
  sellerId?: string;
  model: string;
  year: number;
  price: number;
  mileage: number;
  fuel: string;
  transmission: string;
  color: string;
  description: string;
  photos: string[];
  isFeatured: boolean;
  isNew: boolean;
  phone: string;
  createdAt: string;
  updatedAt: string;
}

export interface VehicleFormData {
  brand: string;
  model: string;
  year: number;
  price: number;
  mileage: number;
  fuel: string;
  transmission: string;
  color: string;
  description: string;
  photos: string[];
  isFeatured: boolean;
  isNew: boolean;
  phone: string;
}