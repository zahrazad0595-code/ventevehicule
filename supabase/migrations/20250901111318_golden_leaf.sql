/*
  # Fix RLS INSERT policies for sellers

  1. Security Updates
    - Update INSERT policies for parcelles table to allow property sellers
    - Update INSERT policies for rentals table to allow property sellers  
    - Update INSERT policies for vehicles table to allow vehicle sellers
    - Ensure sellers can only insert with their own seller_id

  2. Policy Changes
    - Allow property-seller and property-admin roles to insert parcelles
    - Allow property-seller and property-admin roles to insert rentals
    - Allow vehicle-seller and vehicle-admin roles to insert vehicles
    - Maintain admin access for all operations
*/

-- Drop existing policies that might conflict
DROP POLICY IF EXISTS "Sellers can manage their own parcelles" ON parcelles;
DROP POLICY IF EXISTS "Sellers can manage their own rentals" ON rentals;
DROP POLICY IF EXISTS "Sellers can manage their own vehicles" ON vehicles;

-- Create new INSERT policies for parcelles
CREATE POLICY "Property sellers can insert parcelles"
  ON parcelles
  FOR INSERT
  TO public
  WITH CHECK (
    seller_id = (
      SELECT id 
      FROM users 
      WHERE email = current_setting('app.current_user_email', true)::text
        AND role IN ('property-seller', 'property-admin', 'admin', 'seller')
        AND is_active = true
    )
  );

-- Create new SELECT/UPDATE/DELETE policies for parcelles
CREATE POLICY "Sellers can manage their own parcelles"
  ON parcelles
  FOR ALL
  TO public
  USING (
    seller_id = (
      SELECT id 
      FROM users 
      WHERE email = current_setting('app.current_user_email', true)::text
        AND role IN ('property-seller', 'property-admin', 'admin', 'seller')
        AND is_active = true
    )
  )
  WITH CHECK (
    seller_id = (
      SELECT id 
      FROM users 
      WHERE email = current_setting('app.current_user_email', true)::text
        AND role IN ('property-seller', 'property-admin', 'admin', 'seller')
        AND is_active = true
    )
  );

-- Create new INSERT policies for rentals
CREATE POLICY "Property sellers can insert rentals"
  ON rentals
  FOR INSERT
  TO public
  WITH CHECK (
    seller_id = (
      SELECT id 
      FROM users 
      WHERE email = current_setting('app.current_user_email', true)::text
        AND role IN ('property-seller', 'property-admin', 'admin', 'seller')
        AND is_active = true
    )
  );

-- Create new SELECT/UPDATE/DELETE policies for rentals
CREATE POLICY "Sellers can manage their own rentals"
  ON rentals
  FOR ALL
  TO public
  USING (
    seller_id = (
      SELECT id 
      FROM users 
      WHERE email = current_setting('app.current_user_email', true)::text
        AND role IN ('property-seller', 'property-admin', 'admin', 'seller')
        AND is_active = true
    )
  )
  WITH CHECK (
    seller_id = (
      SELECT id 
      FROM users 
      WHERE email = current_setting('app.current_user_email', true)::text
        AND role IN ('property-seller', 'property-admin', 'admin', 'seller')
        AND is_active = true
    )
  );

-- Create new INSERT policies for vehicles
CREATE POLICY "Vehicle sellers can insert vehicles"
  ON vehicles
  FOR INSERT
  TO public
  WITH CHECK (
    seller_id = (
      SELECT id 
      FROM users 
      WHERE email = current_setting('app.current_user_email', true)::text
        AND role IN ('vehicle-seller', 'vehicle-admin', 'admin', 'seller')
        AND is_active = true
    )
  );

-- Create new SELECT/UPDATE/DELETE policies for vehicles
CREATE POLICY "Sellers can manage their own vehicles"
  ON vehicles
  FOR ALL
  TO public
  USING (
    seller_id = (
      SELECT id 
      FROM users 
      WHERE email = current_setting('app.current_user_email', true)::text
        AND role IN ('vehicle-seller', 'vehicle-admin', 'admin', 'seller')
        AND is_active = true
    )
  )
  WITH CHECK (
    seller_id = (
      SELECT id 
      FROM users 
      WHERE email = current_setting('app.current_user_email', true)::text
        AND role IN ('vehicle-seller', 'vehicle-admin', 'admin', 'seller')
        AND is_active = true
    )
  );