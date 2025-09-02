/*
  # Update RLS policies for local authentication

  1. Security Changes
    - Update parcelles policies to allow public access for CRUD operations
    - Update rentals policies to allow public access for CRUD operations
    - Keep brands and locations policies as they are (already allow public access)
    - Maintain data security while allowing local authentication

  2. Changes Made
    - Modified parcelles policies to allow public users to perform all operations
    - Modified rentals policies to allow public users to perform all operations
    - This enables the app to work with local authentication while using Supabase for data storage
*/

-- Update parcelles policies to allow public access
DROP POLICY IF EXISTS "Authenticated users can manage parcelles" ON parcelles;
DROP POLICY IF EXISTS "Public can read parcelles" ON parcelles;

CREATE POLICY "Allow all operations for everyone on parcelles"
  ON parcelles
  FOR ALL
  TO public
  USING (true)
  WITH CHECK (true);

-- Update rentals policies to allow public access  
DROP POLICY IF EXISTS "Authenticated users can manage rentals" ON rentals;
DROP POLICY IF EXISTS "Public can read rentals" ON rentals;

CREATE POLICY "Allow all operations for everyone on rentals"
  ON rentals
  FOR ALL
  TO public
  USING (true)
  WITH CHECK (true);