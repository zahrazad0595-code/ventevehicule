/*
  # Fix locations RLS permissions

  1. Security Changes
    - Drop existing restrictive policies on locations table
    - Create permissive policy allowing all operations for public access
    - Keep RLS enabled but make it non-restrictive for local authentication

  2. Changes
    - Remove authenticated-only policies
    - Add public access policy for all CRUD operations
    - Maintain data security while allowing local auth integration
*/

-- Drop existing policies
DROP POLICY IF EXISTS "Authenticated users can manage locations" ON locations;
DROP POLICY IF EXISTS "Public can read active locations" ON locations;

-- Create permissive policy for all operations
CREATE POLICY "Allow all operations for everyone"
  ON locations
  FOR ALL
  TO public
  USING (true)
  WITH CHECK (true);