/*
  # Politiques RLS hybrides pour authentification locale/Supabase

  1. Mise à jour des politiques
    - Admins locaux : utilisation du contexte email
    - Vendeurs Supabase : utilisation de auth.uid()
  
  2. Nouvelles politiques
    - Support des deux types d'authentification
    - Validation des rôles appropriés
*/

-- Supprimer les anciennes politiques
DROP POLICY IF EXISTS "Admins can manage all vehicles" ON vehicles;
DROP POLICY IF EXISTS "Sellers can manage their own vehicles" ON vehicles;
DROP POLICY IF EXISTS "Vehicle sellers can insert vehicles" ON vehicles;

DROP POLICY IF EXISTS "Admins can manage all parcelles" ON parcelles;
DROP POLICY IF EXISTS "Sellers can manage their own parcelles" ON parcelles;
DROP POLICY IF EXISTS "Property sellers can insert parcelles" ON parcelles;

DROP POLICY IF EXISTS "Admins can manage all rentals" ON rentals;
DROP POLICY IF EXISTS "Sellers can manage their own rentals" ON rentals;
DROP POLICY IF EXISTS "Property sellers can insert rentals" ON rentals;

-- Nouvelles politiques pour véhicules
CREATE POLICY "Hybrid admin access for vehicles"
  ON vehicles
  FOR ALL
  TO public
  USING (
    -- Admin local via contexte email
    EXISTS (
      SELECT 1 FROM users 
      WHERE email = current_setting('app.current_user_email', true) 
      AND role IN ('admin', 'vehicle-admin') 
      AND is_active = true
    )
    OR
    -- Vendeur Supabase authentifié
    (auth.uid() IS NOT NULL AND seller_id = auth.uid())
  )
  WITH CHECK (
    -- Admin local via contexte email
    EXISTS (
      SELECT 1 FROM users 
      WHERE email = current_setting('app.current_user_email', true) 
      AND role IN ('admin', 'vehicle-admin') 
      AND is_active = true
    )
    OR
    -- Vendeur Supabase authentifié
    (auth.uid() IS NOT NULL AND seller_id = auth.uid())
  );

CREATE POLICY "Vehicle sellers can insert"
  ON vehicles
  FOR INSERT
  TO public
  WITH CHECK (
    -- Admin local via contexte email
    EXISTS (
      SELECT 1 FROM users 
      WHERE email = current_setting('app.current_user_email', true) 
      AND role IN ('admin', 'vehicle-admin', 'vehicle-seller') 
      AND is_active = true
    )
    OR
    -- Vendeur Supabase authentifié
    (auth.uid() IS NOT NULL AND seller_id = auth.uid())
  );

-- Nouvelles politiques pour parcelles
CREATE POLICY "Hybrid admin access for parcelles"
  ON parcelles
  FOR ALL
  TO public
  USING (
    -- Admin local via contexte email
    EXISTS (
      SELECT 1 FROM users 
      WHERE email = current_setting('app.current_user_email', true) 
      AND role IN ('admin', 'property-admin') 
      AND is_active = true
    )
    OR
    -- Vendeur Supabase authentifié
    (auth.uid() IS NOT NULL AND seller_id = auth.uid())
  )
  WITH CHECK (
    -- Admin local via contexte email
    EXISTS (
      SELECT 1 FROM users 
      WHERE email = current_setting('app.current_user_email', true) 
      AND role IN ('admin', 'property-admin') 
      AND is_active = true
    )
    OR
    -- Vendeur Supabase authentifié
    (auth.uid() IS NOT NULL AND seller_id = auth.uid())
  );

CREATE POLICY "Property sellers can insert parcelles"
  ON parcelles
  FOR INSERT
  TO public
  WITH CHECK (
    -- Admin local via contexte email
    EXISTS (
      SELECT 1 FROM users 
      WHERE email = current_setting('app.current_user_email', true) 
      AND role IN ('admin', 'property-admin', 'property-seller') 
      AND is_active = true
    )
    OR
    -- Vendeur Supabase authentifié
    (auth.uid() IS NOT NULL AND seller_id = auth.uid())
  );

-- Nouvelles politiques pour locations
CREATE POLICY "Hybrid admin access for rentals"
  ON rentals
  FOR ALL
  TO public
  USING (
    -- Admin local via contexte email
    EXISTS (
      SELECT 1 FROM users 
      WHERE email = current_setting('app.current_user_email', true) 
      AND role IN ('admin', 'property-admin') 
      AND is_active = true
    )
    OR
    -- Vendeur Supabase authentifié
    (auth.uid() IS NOT NULL AND seller_id = auth.uid())
  )
  WITH CHECK (
    -- Admin local via contexte email
    EXISTS (
      SELECT 1 FROM users 
      WHERE email = current_setting('app.current_user_email', true) 
      AND role IN ('admin', 'property-admin') 
      AND is_active = true
    )
    OR
    -- Vendeur Supabase authentifié
    (auth.uid() IS NOT NULL AND seller_id = auth.uid())
  );

CREATE POLICY "Property sellers can insert rentals"
  ON rentals
  FOR INSERT
  TO public
  WITH CHECK (
    -- Admin local via contexte email
    EXISTS (
      SELECT 1 FROM users 
      WHERE email = current_setting('app.current_user_email', true) 
      AND role IN ('admin', 'property-admin', 'property-seller') 
      AND is_active = true
    )
    OR
    -- Vendeur Supabase authentifié
    (auth.uid() IS NOT NULL AND seller_id = auth.uid())
  );