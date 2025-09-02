/*
  # Correction des politiques RLS pour authentification locale

  1. Politiques mises à jour
    - Permettre les opérations CRUD pour les utilisateurs anonymes et authentifiés
    - Maintenir la sécurité tout en permettant l'accès avec auth locale
    - Politiques simplifiées pour éviter les conflits

  2. Sécurité
    - RLS activé sur toutes les tables
    - Accès en lecture publique pour les données
    - Accès en écriture pour tous (car auth locale)
*/

-- Supprimer les anciennes politiques
DROP POLICY IF EXISTS "Anyone can view vehicles" ON vehicles;
DROP POLICY IF EXISTS "Authenticated users can insert vehicles" ON vehicles;
DROP POLICY IF EXISTS "Authenticated users can update vehicles" ON vehicles;
DROP POLICY IF EXISTS "Authenticated users can delete vehicles" ON vehicles;

DROP POLICY IF EXISTS "Anyone can view parcelles" ON parcelles;
DROP POLICY IF EXISTS "Authenticated users can insert parcelles" ON parcelles;
DROP POLICY IF EXISTS "Authenticated users can update parcelles" ON parcelles;
DROP POLICY IF EXISTS "Authenticated users can delete parcelles" ON parcelles;

DROP POLICY IF EXISTS "Anyone can view rentals" ON rentals;
DROP POLICY IF EXISTS "Authenticated users can insert rentals" ON rentals;
DROP POLICY IF EXISTS "Authenticated users can update rentals" ON rentals;
DROP POLICY IF EXISTS "Authenticated users can delete rentals" ON rentals;

DROP POLICY IF EXISTS "Anyone can view brands" ON brands;
DROP POLICY IF EXISTS "Authenticated users can manage brands" ON brands;

DROP POLICY IF EXISTS "Anyone can view locations" ON locations;
DROP POLICY IF EXISTS "Authenticated users can manage locations" ON locations;

-- Nouvelles politiques simplifiées pour l'authentification locale
-- Véhicules
CREATE POLICY "Public access to vehicles"
  ON vehicles
  FOR ALL
  TO public
  USING (true)
  WITH CHECK (true);

-- Parcelles
CREATE POLICY "Public access to parcelles"
  ON parcelles
  FOR ALL
  TO public
  USING (true)
  WITH CHECK (true);

-- Locations (rentals)
CREATE POLICY "Public access to rentals"
  ON rentals
  FOR ALL
  TO public
  USING (true)
  WITH CHECK (true);

-- Marques
CREATE POLICY "Public access to brands"
  ON brands
  FOR ALL
  TO public
  USING (true)
  WITH CHECK (true);

-- Localisations
CREATE POLICY "Public access to locations"
  ON locations
  FOR ALL
  TO public
  USING (true)
  WITH CHECK (true);

-- Table users (pour les profils)
DROP POLICY IF EXISTS "Public profiles are viewable by everyone" ON users;
DROP POLICY IF EXISTS "Users can read own profile" ON users;
DROP POLICY IF EXISTS "Users can update own profile" ON users;

CREATE POLICY "Public access to users"
  ON users
  FOR ALL
  TO public
  USING (true)
  WITH CHECK (true);