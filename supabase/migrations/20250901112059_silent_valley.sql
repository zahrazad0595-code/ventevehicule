/*
  # Update RLS policies to use auth.uid() instead of custom context

  1. Security Updates
    - Update all RLS policies to use Supabase's built-in auth.uid()
    - Remove dependency on custom user context
    - Ensure proper authentication flow

  2. Policy Changes
    - Vehicles: Use auth.uid() for seller operations
    - Parcelles: Use auth.uid() for seller operations  
    - Rentals: Use auth.uid() for seller operations
*/

-- Update vehicles policies
DROP POLICY IF EXISTS "Sellers can manage their own vehicles" ON vehicles;
DROP POLICY IF EXISTS "Vehicle sellers can insert vehicles" ON vehicles;

CREATE POLICY "Sellers can manage their own vehicles"
  ON vehicles
  FOR ALL
  TO public
  USING (seller_id = auth.uid())
  WITH CHECK (seller_id = auth.uid());

CREATE POLICY "Vehicle sellers can insert vehicles"
  ON vehicles
  FOR INSERT
  TO public
  WITH CHECK (seller_id = auth.uid());

-- Update parcelles policies
DROP POLICY IF EXISTS "Sellers can manage their own parcelles" ON parcelles;
DROP POLICY IF EXISTS "Property sellers can insert parcelles" ON parcelles;

CREATE POLICY "Sellers can manage their own parcelles"
  ON parcelles
  FOR ALL
  TO public
  USING (seller_id = auth.uid())
  WITH CHECK (seller_id = auth.uid());

CREATE POLICY "Property sellers can insert parcelles"
  ON parcelles
  FOR INSERT
  TO public
  WITH CHECK (seller_id = auth.uid());

-- Update rentals policies
DROP POLICY IF EXISTS "Sellers can manage their own rentals" ON rentals;
DROP POLICY IF EXISTS "Property sellers can insert rentals" ON rentals;

CREATE POLICY "Sellers can manage their own rentals"
  ON rentals
  FOR ALL
  TO public
  USING (seller_id = auth.uid())
  WITH CHECK (seller_id = auth.uid());

CREATE POLICY "Property sellers can insert rentals"
  ON rentals
  FOR INSERT
  TO public
  WITH CHECK (seller_id = auth.uid());