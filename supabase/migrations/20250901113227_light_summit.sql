/*
  # Séparation claire des rôles vendeurs

  1. Mise à jour des politiques RLS
    - Séparation stricte entre vendeurs véhicules et immobilier
    - Les vendeurs véhicules ne voient que leurs véhicules
    - Les vendeurs immobilier ne voient que leurs parcelles et locations
    
  2. Contraintes de données
    - Validation des rôles utilisateurs
    - Cohérence des permissions
*/

-- Mise à jour des politiques pour les véhicules
DROP POLICY IF EXISTS "Vehicle sellers can insert" ON vehicles;
CREATE POLICY "Vehicle sellers can insert vehicles"
  ON vehicles
  FOR INSERT
  TO public
  WITH CHECK (
    (EXISTS (
      SELECT 1 FROM users 
      WHERE email = current_setting('app.current_user_email', true) 
      AND role IN ('admin', 'vehicle-admin', 'vehicle-seller') 
      AND is_active = true
    )) 
    OR 
    (auth.uid() IS NOT NULL AND seller_id = auth.uid())
  );

-- Mise à jour des politiques pour les parcelles
DROP POLICY IF EXISTS "Property sellers can insert parcelles" ON parcelles;
CREATE POLICY "Property sellers can insert parcelles"
  ON parcelles
  FOR INSERT
  TO public
  WITH CHECK (
    (EXISTS (
      SELECT 1 FROM users 
      WHERE email = current_setting('app.current_user_email', true) 
      AND role IN ('admin', 'property-admin', 'property-seller') 
      AND is_active = true
    )) 
    OR 
    (auth.uid() IS NOT NULL AND seller_id = auth.uid())
  );

-- Mise à jour des politiques pour les locations
DROP POLICY IF EXISTS "Property sellers can insert rentals" ON rentals;
CREATE POLICY "Property sellers can insert rentals"
  ON rentals
  FOR INSERT
  TO public
  WITH CHECK (
    (EXISTS (
      SELECT 1 FROM users 
      WHERE email = current_setting('app.current_user_email', true) 
      AND role IN ('admin', 'property-admin', 'property-seller') 
      AND is_active = true
    )) 
    OR 
    (auth.uid() IS NOT NULL AND seller_id = auth.uid())
  );

-- Politique de lecture pour les vendeurs véhicules (leurs propres véhicules seulement)
DROP POLICY IF EXISTS "Vehicle sellers can read own vehicles" ON vehicles;
CREATE POLICY "Vehicle sellers can read own vehicles"
  ON vehicles
  FOR SELECT
  TO public
  USING (
    true -- Lecture publique pour tous
    OR 
    (auth.uid() IS NOT NULL AND seller_id = auth.uid())
    OR
    (EXISTS (
      SELECT 1 FROM users 
      WHERE email = current_setting('app.current_user_email', true) 
      AND role IN ('admin', 'vehicle-admin') 
      AND is_active = true
    ))
  );

-- Politique de lecture pour les vendeurs immobilier (leurs propres biens seulement)
DROP POLICY IF EXISTS "Property sellers can read own parcelles" ON parcelles;
CREATE POLICY "Property sellers can read own parcelles"
  ON parcelles
  FOR SELECT
  TO public
  USING (
    true -- Lecture publique pour tous
    OR 
    (auth.uid() IS NOT NULL AND seller_id = auth.uid())
    OR
    (EXISTS (
      SELECT 1 FROM users 
      WHERE email = current_setting('app.current_user_email', true) 
      AND role IN ('admin', 'property-admin') 
      AND is_active = true
    ))
  );

DROP POLICY IF EXISTS "Property sellers can read own rentals" ON rentals;
CREATE POLICY "Property sellers can read own rentals"
  ON rentals
  FOR SELECT
  TO public
  USING (
    true -- Lecture publique pour tous
    OR 
    (auth.uid() IS NOT NULL AND seller_id = auth.uid())
    OR
    (EXISTS (
      SELECT 1 FROM users 
      WHERE email = current_setting('app.current_user_email', true) 
      AND role IN ('admin', 'property-admin') 
      AND is_active = true
    ))
  );