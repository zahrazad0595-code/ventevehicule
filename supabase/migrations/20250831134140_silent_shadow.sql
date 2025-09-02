/*
  # Fix RLS policies for vehicles table

  1. Security Updates
    - Update RLS policy for vehicles table to allow authenticated users to insert
    - Ensure authenticated users can manage all vehicle operations
    - Keep public read access for vehicles

  2. Changes
    - Modify existing policies to be more permissive for authenticated users
    - Add explicit INSERT policy for authenticated users
*/

-- Drop existing policies
DROP POLICY IF EXISTS "Authenticated users can manage vehicles" ON vehicles;
DROP POLICY IF EXISTS "Public can read vehicles" ON vehicles;

-- Create new comprehensive policies
CREATE POLICY "Public can read vehicles"
  ON vehicles
  FOR SELECT
  TO anon, authenticated
  USING (true);

CREATE POLICY "Authenticated users can insert vehicles"
  ON vehicles
  FOR INSERT
  TO authenticated
  WITH CHECK (true);

CREATE POLICY "Authenticated users can update vehicles"
  ON vehicles
  FOR UPDATE
  TO authenticated
  USING (true)
  WITH CHECK (true);

CREATE POLICY "Authenticated users can delete vehicles"
  ON vehicles
  FOR DELETE
  TO authenticated
  USING (true);