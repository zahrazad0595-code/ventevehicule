/*
  # Ajouter des vendeurs de démonstration

  1. Nouveaux utilisateurs
    - Vendeur véhicules : Jean Dupont
    - Vendeur immobilier : Marie Martin
    - Vendeur mixte : Ahmed Hassan

  2. Sécurité
    - Utilise les politiques RLS existantes
    - Comptes actifs par défaut
*/

-- Insérer des vendeurs de démonstration
INSERT INTO users (email, name, role, is_active, created_by) VALUES
  ('jean.dupont@vendeur.dj', 'Jean Dupont', 'vehicle-seller', true, null),
  ('marie.martin@vendeur.dj', 'Marie Martin', 'property-seller', true, null),
  ('ahmed.hassan@vendeur.dj', 'Ahmed Hassan', 'seller', true, null)
ON CONFLICT (email) DO NOTHING;