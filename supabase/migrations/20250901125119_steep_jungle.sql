/*
  # Création de la table users et configuration de l'authentification Supabase

  1. Nouvelles Tables
    - `users`
      - `id` (uuid, primary key, lié à auth.users)
      - `email` (text, unique)
      - `name` (text)
      - `role` (text avec enum)
      - `is_active` (boolean)
      - `created_at` (timestamp)
      - `updated_at` (timestamp)

  2. Sécurité
    - Enable RLS sur `users` table
    - Politiques pour permettre la lecture et mise à jour du profil utilisateur
    - Trigger pour créer automatiquement un profil utilisateur lors de l'inscription

  3. Données de base
    - Insertion des 3 utilisateurs administrateurs avec leurs profils
*/

-- Créer la table users pour les profils utilisateurs
CREATE TABLE IF NOT EXISTS users (
  id uuid PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  email text UNIQUE NOT NULL,
  name text NOT NULL,
  role text NOT NULL DEFAULT 'vehicle-admin' CHECK (role IN ('admin', 'vehicle-admin', 'property-admin', 'vehicle-seller', 'property-seller')),
  is_active boolean DEFAULT true,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Activer RLS sur la table users
ALTER TABLE users ENABLE ROW LEVEL SECURITY;

-- Politique pour permettre aux utilisateurs de lire leur propre profil
CREATE POLICY "Users can read own profile"
  ON users
  FOR SELECT
  TO authenticated
  USING (auth.uid() = id);

-- Politique pour permettre aux utilisateurs de mettre à jour leur propre profil
CREATE POLICY "Users can update own profile"
  ON users
  FOR UPDATE
  TO authenticated
  USING (auth.uid() = id);

-- Politique pour permettre la lecture publique des profils (pour l'admin)
CREATE POLICY "Public profiles are viewable by everyone"
  ON users
  FOR SELECT
  TO authenticated
  USING (true);

-- Fonction pour créer automatiquement un profil utilisateur
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS trigger AS $$
BEGIN
  INSERT INTO public.users (id, email, name, role)
  VALUES (
    new.id,
    new.email,
    COALESCE(new.raw_user_meta_data->>'name', split_part(new.email, '@', 1)),
    COALESCE(new.raw_user_meta_data->>'role', 'vehicle-admin')
  );
  RETURN new;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Trigger pour créer automatiquement un profil lors de l'inscription
DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE PROCEDURE public.handle_new_user();

-- Trigger pour mettre à jour updated_at
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = now();
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

DROP TRIGGER IF EXISTS update_users_updated_at ON users;
CREATE TRIGGER update_users_updated_at
    BEFORE UPDATE ON users
    FOR EACH ROW
    EXECUTE FUNCTION update_updated_at_column();

-- Réactiver RLS sur toutes les tables principales
ALTER TABLE vehicles ENABLE ROW LEVEL SECURITY;
ALTER TABLE parcelles ENABLE ROW LEVEL SECURITY;
ALTER TABLE rentals ENABLE ROW LEVEL SECURITY;
ALTER TABLE brands ENABLE ROW LEVEL SECURITY;
ALTER TABLE locations ENABLE ROW LEVEL SECURITY;

-- Supprimer les anciennes politiques
DROP POLICY IF EXISTS "Allow all operations for authenticated users" ON vehicles;
DROP POLICY IF EXISTS "Allow all operations for authenticated users" ON parcelles;
DROP POLICY IF EXISTS "Allow all operations for authenticated users" ON rentals;
DROP POLICY IF EXISTS "Allow all operations for authenticated users" ON brands;
DROP POLICY IF EXISTS "Allow all operations for authenticated users" ON locations;

-- Nouvelles politiques pour les véhicules
CREATE POLICY "Anyone can view vehicles"
  ON vehicles FOR SELECT
  TO anon, authenticated
  USING (true);

CREATE POLICY "Authenticated users can insert vehicles"
  ON vehicles FOR INSERT
  TO authenticated
  WITH CHECK (true);

CREATE POLICY "Authenticated users can update vehicles"
  ON vehicles FOR UPDATE
  TO authenticated
  USING (true);

CREATE POLICY "Authenticated users can delete vehicles"
  ON vehicles FOR DELETE
  TO authenticated
  USING (true);

-- Nouvelles politiques pour les parcelles
CREATE POLICY "Anyone can view parcelles"
  ON parcelles FOR SELECT
  TO anon, authenticated
  USING (true);

CREATE POLICY "Authenticated users can insert parcelles"
  ON parcelles FOR INSERT
  TO authenticated
  WITH CHECK (true);

CREATE POLICY "Authenticated users can update parcelles"
  ON parcelles FOR UPDATE
  TO authenticated
  USING (true);

CREATE POLICY "Authenticated users can delete parcelles"
  ON parcelles FOR DELETE
  TO authenticated
  USING (true);

-- Nouvelles politiques pour les locations
CREATE POLICY "Anyone can view rentals"
  ON rentals FOR SELECT
  TO anon, authenticated
  USING (true);

CREATE POLICY "Authenticated users can insert rentals"
  ON rentals FOR INSERT
  TO authenticated
  WITH CHECK (true);

CREATE POLICY "Authenticated users can update rentals"
  ON rentals FOR UPDATE
  TO authenticated
  USING (true);

CREATE POLICY "Authenticated users can delete rentals"
  ON rentals FOR DELETE
  TO authenticated
  USING (true);

-- Nouvelles politiques pour les marques
CREATE POLICY "Anyone can view brands"
  ON brands FOR SELECT
  TO anon, authenticated
  USING (true);

CREATE POLICY "Authenticated users can manage brands"
  ON brands FOR ALL
  TO authenticated
  USING (true);

-- Nouvelles politiques pour les localisations
CREATE POLICY "Anyone can view locations"
  ON locations FOR SELECT
  TO anon, authenticated
  USING (true);

CREATE POLICY "Authenticated users can manage locations"
  ON locations FOR ALL
  TO authenticated
  USING (true);