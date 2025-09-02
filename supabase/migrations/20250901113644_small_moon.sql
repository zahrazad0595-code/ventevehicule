/*
  # Correction des permissions vendeurs

  1. Politiques mises à jour
    - Permissions correctes pour vendeurs véhicules et immobilier
    - Support authentification hybride (admin local + vendeurs Supabase)
    - Lecture publique maintenue

  2. Sécurité
    - RLS activé sur toutes les tables
    - Vendeurs ne peuvent gérer que leurs propres produits
    - Admins ont accès complet via contexte email
*/

-- Supprimer les anciennes politiques
DROP POLICY IF EXISTS "Vehicle sellers can insert vehicles" ON vehicles;
DROP POLICY IF EXISTS "Property sellers can insert parcelles" ON parcelles;
DROP POLICY IF EXISTS "Property sellers can insert rentals" ON rentals;

-- Nouvelles politiques pour l'insertion de véhicules
CREATE POLICY "Vehicle sellers and admins can insert vehicles"
  ON vehicles
  FOR INSERT
  TO public
  WITH CHECK (
    -- Vendeurs véhicules authentifiés via Supabase
    (auth.uid() IS NOT NULL AND seller_id = auth.uid()) OR
    -- Admins via contexte email
    (EXISTS (
      SELECT 1 FROM users 
      WHERE email = current_setting('app.current_user_email', true) 
      AND role IN ('admin', 'vehicle-admin') 
      AND is_active = true
    ))
  );

-- Nouvelles politiques pour l'insertion de parcelles
CREATE POLICY "Property sellers and admins can insert parcelles"
  ON parcelles
  FOR INSERT
  TO public
  WITH CHECK (
    -- Vendeurs immobilier authentifiés via Supabase
    (auth.uid() IS NOT NULL AND seller_id = auth.uid()) OR
    -- Admins via contexte email
    (EXISTS (
      SELECT 1 FROM users 
      WHERE email = current_setting('app.current_user_email', true) 
      AND role IN ('admin', 'property-admin') 
      AND is_active = true
    ))
  );

-- Nouvelles politiques pour l'insertion de locations
CREATE POLICY "Property sellers and admins can insert rentals"
  ON rentals
  FOR INSERT
  TO public
  WITH CHECK (
    -- Vendeurs immobilier authentifiés via Supabase
    (auth.uid() IS NOT NULL AND seller_id = auth.uid()) OR
    -- Admins via contexte email
    (EXISTS (
      SELECT 1 FROM users 
      WHERE email = current_setting('app.current_user_email', true) 
      AND role IN ('admin', 'property-admin') 
      AND is_active = true
    ))
  );

-- Mettre à jour les politiques de modification pour véhicules
DROP POLICY IF EXISTS "Hybrid admin access for vehicles" ON vehicles;
CREATE POLICY "Vehicle sellers and admins can manage vehicles"
  ON vehicles
  FOR ALL
  TO public
  USING (
    -- Vendeurs véhicules peuvent voir/modifier leurs véhicules
    (auth.uid() IS NOT NULL AND seller_id = auth.uid()) OR
    -- Admins peuvent tout voir/modifier
    (EXISTS (
      SELECT 1 FROM users 
      WHERE email = current_setting('app.current_user_email', true) 
      AND role IN ('admin', 'vehicle-admin') 
      AND is_active = true
    ))
  )
  WITH CHECK (
    -- Même logique pour les modifications
    (auth.uid() IS NOT NULL AND seller_id = auth.uid()) OR
    (EXISTS (
      SELECT 1 FROM users 
      WHERE email = current_setting('app.current_user_email', true) 
      AND role IN ('admin', 'vehicle-admin') 
      AND is_active = true
    ))
  );

-- Mettre à jour les politiques de modification pour parcelles
DROP POLICY IF EXISTS "Hybrid admin access for parcelles" ON parcelles;
CREATE POLICY "Property sellers and admins can manage parcelles"
  ON parcelles
  FOR ALL
  TO public
  USING (
    -- Vendeurs immobilier peuvent voir/modifier leurs parcelles
    (auth.uid() IS NOT NULL AND seller_id = auth.uid()) OR
    -- Admins peuvent tout voir/modifier
    (EXISTS (
      SELECT 1 FROM users 
      WHERE email = current_setting('app.current_user_email', true) 
      AND role IN ('admin', 'property-admin') 
      AND is_active = true
    ))
  )
  WITH CHECK (
    -- Même logique pour les modifications
    (auth.uid() IS NOT NULL AND seller_id = auth.uid()) OR
    (EXISTS (
      SELECT 1 FROM users 
      WHERE email = current_setting('app.current_user_email', true) 
      AND role IN ('admin', 'property-admin') 
      AND is_active = true
    ))
  );

-- Mettre à jour les politiques de modification pour locations
DROP POLICY IF EXISTS "Hybrid admin access for rentals" ON rentals;
CREATE POLICY "Property sellers and admins can manage rentals"
  ON rentals
  FOR ALL
  TO public
  USING (
    -- Vendeurs immobilier peuvent voir/modifier leurs locations
    (auth.uid() IS NOT NULL AND seller_id = auth.uid()) OR
    -- Admins peuvent tout voir/modifier
    (EXISTS (
      SELECT 1 FROM users 
      WHERE email = current_setting('app.current_user_email', true) 
      AND role IN ('admin', 'property-admin') 
      AND is_active = true
    ))
  )
  WITH CHECK (
    -- Même logique pour les modifications
    (auth.uid() IS NOT NULL AND seller_id = auth.uid()) OR
    (EXISTS (
      SELECT 1 FROM users 
      WHERE email = current_setting('app.current_user_email', true) 
      AND role IN ('admin', 'property-admin') 
      AND is_active = true
    ))
  );