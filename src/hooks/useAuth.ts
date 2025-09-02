import { useState, useEffect } from 'react';
import { User, LoginCredentials } from '../types/auth';

export interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
}

// Utilisateurs locaux
const LOCAL_USERS = [
  {
    id: '1',
    email: 'admingenerale@djibouti-auto.dj',
    password: 'admingenerale',
    name: 'Admin Général',
    role: 'admin' as const,
    isActive: true,
    createdAt: '2025-01-21T10:00:00Z'
  },
  {
    id: '2',
    email: 'adminvehicule@djibouti-auto.dj',
    password: 'adminvehicule',
    name: 'Admin Véhicule',
    role: 'vehicle-admin' as const,
    isActive: true,
    createdAt: '2025-01-21T10:00:00Z'
  },
  {
    id: '3',
    email: 'adminimmobilier@djibouti-auto.dj',
    password: 'adminimmobilier',
    name: 'Admin Immobilier',
    role: 'property-admin' as const,
    isActive: true,
    createdAt: '2025-01-21T10:00:00Z'
  }
];

export const useAuth = () => {
  const [authState, setAuthState] = useState<AuthState>({
    user: null,
    isAuthenticated: false,
    isLoading: true
  });

  useEffect(() => {
    // Vérifier s'il y a une session sauvegardée
    const savedUser = localStorage.getItem('currentUser');
    if (savedUser) {
      try {
        const user = JSON.parse(savedUser);
        setAuthState({
          user,
          isAuthenticated: true,
          isLoading: false
        });
      } catch (error) {
        console.error('Erreur lors de la récupération de la session:', error);
        localStorage.removeItem('currentUser');
        setAuthState({
          user: null,
          isAuthenticated: false,
          isLoading: false
        });
      }
    } else {
      setAuthState({
        user: null,
        isAuthenticated: false,
        isLoading: false
      });
    }
  }, []);

  const login = async (credentials: LoginCredentials): Promise<{ success: boolean; error?: string }> => {
    try {
      setAuthState(prev => ({ ...prev, isLoading: true }));

      // Simuler un délai de connexion
      await new Promise(resolve => setTimeout(resolve, 500));

      // Vérifier les identifiants
      const user = LOCAL_USERS.find(u => 
        u.email === credentials.email && u.password === credentials.password
      );

      if (!user) {
        setAuthState(prev => ({ ...prev, isLoading: false }));
        return { success: false, error: 'Email ou mot de passe incorrect' };
      }

      if (!user.isActive) {
        setAuthState(prev => ({ ...prev, isLoading: false }));
        return { success: false, error: 'Compte désactivé' };
      }

      // Créer l'objet utilisateur sans le mot de passe
      const authenticatedUser: User = {
        id: user.id,
        email: user.email,
        name: user.name,
        role: user.role,
        isActive: user.isActive,
        createdAt: user.createdAt
      };

      // Sauvegarder la session
      localStorage.setItem('currentUser', JSON.stringify(authenticatedUser));

      setAuthState({
        user: authenticatedUser,
        isAuthenticated: true,
        isLoading: false
      });

      return { success: true };
    } catch (error) {
      console.error('Erreur de connexion:', error);
      setAuthState(prev => ({ ...prev, isLoading: false }));
      return { success: false, error: 'Erreur de connexion' };
    }
  };

  const logout = async () => {
    try {
      localStorage.removeItem('currentUser');
      setAuthState({
        user: null,
        isAuthenticated: false,
        isLoading: false
      });
    } catch (error) {
      console.error('Erreur de déconnexion:', error);
    }
  };

  const signUp = async (email: string, password: string, name: string, role: User['role'] = 'vehicle-admin'): Promise<{ success: boolean; error?: string }> => {
    // Pour l'authentification locale, on ne permet pas l'inscription
    return { success: false, error: 'Inscription non disponible en mode local' };
  };

  return {
    ...authState,
    login,
    logout,
    signUp
  };
};