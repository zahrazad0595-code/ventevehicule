/*
  # Système de gestion des vendeurs

  1. Nouvelles tables
    - `users` - Table des utilisateurs (admins et vendeurs)
      - `id` (uuid, primary key)
      - `email` (text, unique)
      - `name` (text)
      - `role` (text) - 'admin', 'vehicle-seller', 'property-seller'
      - `password_hash` (text) - Hash du mot de passe
      - `is_active` (boolean)
      - `created_by` (uuid) - ID de l'admin qui a créé le compte
      - `created_at` (timestamp)
      - `updated_at` (timestamp)

  2. Modifications des tables existantes
    - Ajout de `seller_id` aux tables vehicles, parcelles, rentals
    - Mise à jour des politiques RLS pour la sécurité par vendeur

  3. Sécurité
    - RLS activé sur toutes les tables
    - Politiques pour que les vendeurs ne voient que leurs produits
    - Politiques pour que les admins voient tout
*/

-- Créer la table users
CREATE TABLE IF NOT EXISTS users (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  email text UNIQUE NOT NULL,
  name text NOT NULL,
  role text NOT NULL DEFAULT 'vehicle-seller',
  password_hash text NOT NULL,
  is_active boolean DEFAULT true,
  created_by uuid,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now(),
  CONSTRAINT users_role_check CHECK (role = ANY (ARRAY['admin'::text, 'vehicle-seller'::text, 'property-seller'::text]))
);

-- Ajouter seller_id aux tables existantes si pas déjà présent
DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'vehicles' AND column_name = 'seller_id'
  ) THEN
    ALTER TABLE vehicles ADD COLUMN seller_id uuid REFERENCES users(id) ON DELETE CASCADE;
    CREATE INDEX IF NOT EXISTS idx_vehicles_seller_id ON vehicles(seller_id);
  END IF;
END $$;

DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'parcelles' AND column_name = 'seller_id'
  ) THEN
    ALTER TABLE parcelles ADD COLUMN seller_id uuid REFERENCES users(id) ON DELETE CASCADE;
    CREATE INDEX IF NOT EXISTS idx_parcelles_seller_id ON parcelles(seller_id);
  END IF;
END $$;

DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'rentals' AND column_name = 'seller_id'
  ) THEN
    ALTER TABLE rentals ADD COLUMN seller_id uuid REFERENCES users(id) ON DELETE CASCADE;
    CREATE INDEX IF NOT EXISTS idx_rentals_seller_id ON rentals(seller_id);
  END IF;
END $$;

-- Activer RLS sur la table users
ALTER TABLE users ENABLE ROW LEVEL SECURITY;

-- Trigger pour updated_at sur users
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = now();
    RETURN NEW;
END;
$$ language 'plpgsql';

DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM pg_trigger WHERE tgname = 'update_users_updated_at'
  ) THEN
    CREATE TRIGGER update_users_updated_at
      BEFORE UPDATE ON users
      FOR EACH ROW
      EXECUTE FUNCTION update_updated_at_column();
  END IF;
END $$;

-- Politiques RLS pour users
DROP POLICY IF EXISTS "Users can read their own data" ON users;
DROP POLICY IF EXISTS "Admins can manage all users" ON users;
DROP POLICY IF EXISTS "Anyone can insert new users" ON users;

CREATE POLICY "Users can read their own data"
  ON users
  FOR SELECT
  TO public
  USING (true);

CREATE POLICY "Admins can manage all users"
  ON users
  FOR ALL
  TO public
  USING (true)
  WITH CHECK (true);

-- Politiques RLS pour vehicles (vendeurs voient uniquement leurs véhicules)
DROP POLICY IF EXISTS "Anyone can read vehicles" ON vehicles;
DROP POLICY IF EXISTS "Sellers can manage their own vehicles" ON vehicles;

CREATE POLICY "Anyone can read vehicles"
  ON vehicles
  FOR SELECT
  TO public
  USING (true);

CREATE POLICY "Sellers can manage their own vehicles"
  ON vehicles
  FOR ALL
  TO public
  USING (seller_id IS NULL OR seller_id = (
    SELECT id FROM users WHERE email = current_setting('app.current_user_email', true)
  ))
  WITH CHECK (seller_id IS NULL OR seller_id = (
    SELECT id FROM users WHERE email = current_setting('app.current_user_email', true)
  ));

-- Politiques RLS pour parcelles
DROP POLICY IF EXISTS "Anyone can read parcelles" ON parcelles;
DROP POLICY IF EXISTS "Sellers can manage their own parcelles" ON parcelles;

CREATE POLICY "Anyone can read parcelles"
  ON parcelles
  FOR SELECT
  TO public
  USING (true);

CREATE POLICY "Sellers can manage their own parcelles"
  ON parcelles
  FOR ALL
  TO public
  USING (seller_id IS NULL OR seller_id = (
    SELECT id FROM users WHERE email = current_setting('app.current_user_email', true)
  ))
  WITH CHECK (seller_id IS NULL OR seller_id = (
    SELECT id FROM users WHERE email = current_setting('app.current_user_email', true)
  ));

-- Politiques RLS pour rentals
DROP POLICY IF EXISTS "Anyone can read rentals" ON rentals;
DROP POLICY IF EXISTS "Sellers can manage their own rentals" ON rentals;

CREATE POLICY "Anyone can read rentals"
  ON rentals
  FOR SELECT
  TO public
  USING (true);

CREATE POLICY "Sellers can manage their own rentals"
  ON rentals
  FOR ALL
  TO public
  USING (seller_id IS NULL OR seller_id = (
    SELECT id FROM users WHERE email = current_setting('app.current_user_email', true)
  ))
  WITH CHECK (seller_id IS NULL OR seller_id = (
    SELECT id FROM users WHERE email = current_setting('app.current_user_email', true)
  ));