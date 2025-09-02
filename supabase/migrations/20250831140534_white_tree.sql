/*
  # Activer RLS avec politiques permissives

  1. Sécurité
    - Réactiver RLS sur la table `vehicles`
    - Créer des politiques permissives qui permettent l'accès sans authentification Supabase
    - Permettre toutes les opérations (SELECT, INSERT, UPDATE, DELETE) pour tous les utilisateurs
  
  2. Politiques
    - `Allow all operations for everyone` - Permet toutes les opérations sans restriction d'authentification
    - Utilise `true` comme condition pour permettre l'accès à tous
  
  3. Notes
    - Cette approche maintient RLS activé tout en permettant l'accès complet
    - Compatible avec l'authentification locale de l'application
*/

-- Réactiver RLS sur la table vehicles
ALTER TABLE vehicles ENABLE ROW LEVEL SECURITY;

-- Supprimer toutes les politiques existantes
DROP POLICY IF EXISTS "Allow authenticated users to insert vehicles" ON vehicles;
DROP POLICY IF EXISTS "Allow authenticated users to update vehicles" ON vehicles;
DROP POLICY IF EXISTS "Allow authenticated users to delete vehicles" ON vehicles;
DROP POLICY IF EXISTS "Allow public to read vehicles" ON vehicles;

-- Créer une politique permissive pour toutes les opérations
CREATE POLICY "Allow all operations for everyone"
  ON vehicles
  FOR ALL
  TO public
  USING (true)
  WITH CHECK (true);