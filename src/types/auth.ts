export interface User {
  id: string;
  email: string;
  name: string;
  role: 'admin' | 'vehicle-admin' | 'property-admin' | 'vehicle-seller' | 'property-seller' | 'seller';
  isActive?: boolean;
  createdAt: string;
}

export interface LoginCredentials {
  email: string;
  password: string;
}

export interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
}