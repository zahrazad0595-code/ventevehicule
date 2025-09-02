/*
  # Corriger la visibilité des produits pour les vendeurs

  1. Sécurité RLS
    - Mise à jour des politiques pour que les vendeurs ne voient que leurs propres produits
    - Les admins continuent de voir tous les produits
    - Le public voit tous les produits

  2. Politiques mises à jour
    - Véhicules : vendeurs voient seulement leurs véhicules
    - Parcelles : vendeurs voient seulement leurs parcelles  
    - Locations : vendeurs voient seulement leurs locations
*/

-- Supprimer les anciennes politiques pour les véhicules
DROP POLICY IF EXISTS "Sellers can manage their own vehicles" ON vehicles;

-- Créer de nouvelles politiques pour les véhicules
CREATE POLICY "Public can read all vehicles"
  ON vehicles
  FOR SELECT
  TO public
  USING (true);

CREATE POLICY "Admins can manage all vehicles"
  ON vehicles
  FOR ALL
  TO public
  USING (
    EXISTS (
      SELECT 1 FROM users 
      WHERE users.email = current_setting('app.current_user_email', true)
      AND users.role IN ('admin', 'vehicle-admin')
      AND users.is_active = true
    )
  )
  WITH CHECK (
    EXISTS (
      SELECT 1 FROM users 
      WHERE users.email = current_setting('app.current_user_email', true)
      AND users.role IN ('admin', 'vehicle-admin')
      AND users.is_active = true
    )
  );

CREATE POLICY "Sellers can manage their own vehicles"
  ON vehicles
  FOR ALL
  TO public
  USING (
    seller_id = (
      SELECT users.id FROM users 
      WHERE users.email = current_setting('app.current_user_email', true)
      AND users.role IN ('vehicle-seller', 'seller')
      AND users.is_active = true
    )
  )
  WITH CHECK (
    seller_id = (
      SELECT users.id FROM users 
      WHERE users.email = current_setting('app.current_user_email', true)
      AND users.role IN ('vehicle-seller', 'seller')
      AND users.is_active = true
    )
  );

-- Supprimer les anciennes politiques pour les parcelles
DROP POLICY IF EXISTS "Sellers can manage their own parcelles" ON parcelles;

-- Créer de nouvelles politiques pour les parcelles
CREATE POLICY "Public can read all parcelles"
  ON parcelles
  FOR SELECT
  TO public
  USING (true);

CREATE POLICY "Admins can manage all parcelles"
  ON parcelles
  FOR ALL
  TO public
  USING (
    EXISTS (
      SELECT 1 FROM users 
      WHERE users.email = current_setting('app.current_user_email', true)
      AND users.role IN ('admin', 'property-admin')
      AND users.is_active = true
    )
  )
  WITH CHECK (
    EXISTS (
      SELECT 1 FROM users 
      WHERE users.email = current_setting('app.current_user_email', true)
      AND users.role IN ('admin', 'property-admin')
      AND users.is_active = true
    )
  );

CREATE POLICY "Sellers can manage their own parcelles"
  ON parcelles
  FOR ALL
  TO public
  USING (
    seller_id = (
      SELECT users.id FROM users 
      WHERE users.email = current_setting('app.current_user_email', true)
      AND users.role IN ('property-seller', 'seller')
      AND users.is_active = true
    )
  )
  WITH CHECK (
    seller_id = (
      SELECT users.id FROM users 
      WHERE users.email = current_setting('app.current_user_email', true)
      AND users.role IN ('property-seller', 'seller')
      AND users.is_active = true
    )
  );

-- Supprimer les anciennes politiques pour les locations
DROP POLICY IF EXISTS "Sellers can manage their own rentals" ON rentals;

-- Créer de nouvelles politiques pour les locations
CREATE POLICY "Public can read all rentals"
  ON rentals
  FOR SELECT
  TO public
  USING (true);

CREATE POLICY "Admins can manage all rentals"
  ON rentals
  FOR ALL
  TO public
  USING (
    EXISTS (
      SELECT 1 FROM users 
      WHERE users.email = current_setting('app.current_user_email', true)
      AND users.role IN ('admin', 'property-admin')
      AND users.is_active = true
    )
  )
  WITH CHECK (
    EXISTS (
      SELECT 1 FROM users 
      WHERE users.email = current_setting('app.current_user_email', true)
      AND users.role IN ('admin', 'property-admin')
      AND users.is_active = true
    )
  );

CREATE POLICY "Sellers can manage their own rentals"
  ON rentals
  FOR ALL
  TO public
  USING (
    seller_id = (
      SELECT users.id FROM users 
      WHERE users.email = current_setting('app.current_user_email', true)
      AND users.role IN ('property-seller', 'seller')
      AND users.is_active = true
    )
  )
  WITH CHECK (
    seller_id = (
      SELECT users.id FROM users 
      WHERE users.email = current_setting('app.current_user_email', true)
      AND users.role IN ('property-seller', 'seller')
      AND users.is_active = true
    )
  );