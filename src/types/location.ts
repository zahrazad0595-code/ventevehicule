export interface Location {
  id: string;
  name: string;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface LocationFormData {
  name: string;
  isActive: boolean;
}