/*
  # Simplifier les politiques RLS

  1. Modifications des politiques
    - Supprimer les politiques complexes liées aux vendeurs
    - Créer des politiques simples pour les utilisateurs authentifiés
    - Permettre la lecture publique et la gestion par les authentifiés

  2. Tables affectées
    - vehicles: Lecture publique, gestion par authentifiés
    - parcelles: Lecture publique, gestion par authentifiés  
    - rentals: Lecture publique, gestion par authentifiés
*/

-- Supprimer toutes les politiques existantes pour vehicles
DROP POLICY IF EXISTS "Allow cascade delete for vehicles when seller deleted" ON vehicles;
DROP POLICY IF EXISTS "Anyone can read vehicles" ON vehicles;
DROP POLICY IF EXISTS "Public can read all vehicles" ON vehicles;
DROP POLICY IF EXISTS "Vehicle sellers and admins can insert vehicles" ON vehicles;
DROP POLICY IF EXISTS "Vehicle sellers and admins can manage vehicles" ON vehicles;
DROP POLICY IF EXISTS "Vehicle sellers can read own vehicles" ON vehicles;

-- Créer des politiques simples pour vehicles
CREATE POLICY "Public can read vehicles"
  ON vehicles
  FOR SELECT
  TO public
  USING (true);

CREATE POLICY "Authenticated users can manage vehicles"
  ON vehicles
  FOR ALL
  TO authenticated
  USING (true)
  WITH CHECK (true);

-- Supprimer toutes les politiques existantes pour parcelles
DROP POLICY IF EXISTS "Allow cascade delete for parcelles when seller deleted" ON parcelles;
DROP POLICY IF EXISTS "Anyone can read parcelles" ON parcelles;
DROP POLICY IF EXISTS "Property sellers and admins can insert parcelles" ON parcelles;
DROP POLICY IF EXISTS "Property sellers and admins can manage parcelles" ON parcelles;
DROP POLICY IF EXISTS "Property sellers can read own parcelles" ON parcelles;
DROP POLICY IF EXISTS "Public can read all parcelles" ON parcelles;

-- Créer des politiques simples pour parcelles
CREATE POLICY "Public can read parcelles"
  ON parcelles
  FOR SELECT
  TO public
  USING (true);

CREATE POLICY "Authenticated users can manage parcelles"
  ON parcelles
  FOR ALL
  TO authenticated
  USING (true)
  WITH CHECK (true);

-- Supprimer toutes les politiques existantes pour rentals
DROP POLICY IF EXISTS "Allow cascade delete for rentals when seller deleted" ON rentals;
DROP POLICY IF EXISTS "Anyone can read rentals" ON rentals;
DROP POLICY IF EXISTS "Property sellers and admins can insert rentals" ON rentals;
DROP POLICY IF EXISTS "Property sellers and admins can manage rentals" ON rentals;
DROP POLICY IF EXISTS "Property sellers can read own rentals" ON rentals;
DROP POLICY IF EXISTS "Public can read all rentals" ON rentals;

-- Créer des politiques simples pour rentals
CREATE POLICY "Public can read rentals"
  ON rentals
  FOR SELECT
  TO public
  USING (true);

CREATE POLICY "Authenticated users can manage rentals"
  ON rentals
  FOR ALL
  TO authenticated
  USING (true)
  WITH CHECK (true);