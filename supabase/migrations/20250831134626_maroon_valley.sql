/*
  # Fix RLS policies for vehicles table

  1. Security Changes
    - Drop existing restrictive policies on vehicles table
    - Create new permissive policies for authenticated users
    - Allow all CRUD operations for authenticated users
    - Keep public read access for anonymous users

  2. Policy Details
    - INSERT: Allow authenticated users to add vehicles
    - UPDATE: Allow authenticated users to modify vehicles
    - DELETE: Allow authenticated users to remove vehicles
    - SELECT: Allow everyone to read vehicles (public access)
*/

-- Drop existing policies
DROP POLICY IF EXISTS "Authenticated users can delete vehicles" ON vehicles;
DROP POLICY IF EXISTS "Authenticated users can insert vehicles" ON vehicles;
DROP POLICY IF EXISTS "Authenticated users can update vehicles" ON vehicles;
DROP POLICY IF EXISTS "Public can read vehicles" ON vehicles;

-- Create new permissive policies
CREATE POLICY "Allow authenticated users to insert vehicles"
  ON vehicles
  FOR INSERT
  TO authenticated
  WITH CHECK (true);

CREATE POLICY "Allow authenticated users to update vehicles"
  ON vehicles
  FOR UPDATE
  TO authenticated
  USING (true)
  WITH CHECK (true);

CREATE POLICY "Allow authenticated users to delete vehicles"
  ON vehicles
  FOR DELETE
  TO authenticated
  USING (true);

CREATE POLICY "Allow public to read vehicles"
  ON vehicles
  FOR SELECT
  TO anon, authenticated
  USING (true);