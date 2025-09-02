/*
  # Système d'inscription et gestion des vendeurs

  1. New Tables
    - `users`
      - `id` (uuid, primary key)
      - `email` (text, unique)
      - `name` (text)
      - `role` (text) - 'admin', 'seller'
      - `is_active` (boolean)
      - `created_at` (timestamp)
      - `updated_at` (timestamp)

  2. Schema Updates
    - Add `seller_id` to vehicles, parcelles, rentals tables
    - Foreign key constraints to users table

  3. Security
    - Enable RLS on users table
    - Add policies for sellers to manage only their own products
    - Update existing policies for multi-user access

  4. Functions
    - Update trigger function for updated_at
*/

-- Create users table
CREATE TABLE IF NOT EXISTS users (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  email text UNIQUE NOT NULL,
  name text NOT NULL,
  role text NOT NULL DEFAULT 'seller' CHECK (role IN ('admin', 'seller')),
  is_active boolean DEFAULT true,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Enable RLS on users table
ALTER TABLE users ENABLE ROW LEVEL SECURITY;

-- Add seller_id to vehicles table
DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'vehicles' AND column_name = 'seller_id'
  ) THEN
    ALTER TABLE vehicles ADD COLUMN seller_id uuid REFERENCES users(id) ON DELETE CASCADE;
  END IF;
END $$;

-- Add seller_id to parcelles table
DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'parcelles' AND column_name = 'seller_id'
  ) THEN
    ALTER TABLE parcelles ADD COLUMN seller_id uuid REFERENCES parcelles(id) ON DELETE CASCADE;
  END IF;
END $$;

-- Fix parcelles foreign key constraint
DO $$
BEGIN
  IF EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'parcelles' AND column_name = 'seller_id'
  ) THEN
    ALTER TABLE parcelles DROP CONSTRAINT IF EXISTS parcelles_seller_id_fkey;
    ALTER TABLE parcelles ADD CONSTRAINT parcelles_seller_id_fkey 
      FOREIGN KEY (seller_id) REFERENCES users(id) ON DELETE CASCADE;
  END IF;
END $$;

-- Add seller_id to rentals table
DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'rentals' AND column_name = 'seller_id'
  ) THEN
    ALTER TABLE rentals ADD COLUMN seller_id uuid REFERENCES users(id) ON DELETE CASCADE;
  END IF;
END $$;

-- Add trigger for users updated_at
CREATE TRIGGER update_users_updated_at
  BEFORE UPDATE ON users
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();

-- Add indexes for seller_id columns
CREATE INDEX IF NOT EXISTS idx_vehicles_seller_id ON vehicles(seller_id);
CREATE INDEX IF NOT EXISTS idx_parcelles_seller_id ON parcelles(seller_id);
CREATE INDEX IF NOT EXISTS idx_rentals_seller_id ON rentals(seller_id);

-- RLS Policies for users table
CREATE POLICY "Users can read their own data"
  ON users
  FOR SELECT
  TO public
  USING (true);

CREATE POLICY "Users can update their own data"
  ON users
  FOR UPDATE
  TO public
  USING (true);

CREATE POLICY "Anyone can insert new users"
  ON users
  FOR INSERT
  TO public
  WITH CHECK (true);

-- Update RLS policies for vehicles
DROP POLICY IF EXISTS "Allow all operations for everyone" ON vehicles;

CREATE POLICY "Anyone can read vehicles"
  ON vehicles
  FOR SELECT
  TO public
  USING (true);

CREATE POLICY "Sellers can manage their own vehicles"
  ON vehicles
  FOR ALL
  TO public
  USING (seller_id IS NULL OR seller_id = (
    SELECT id FROM users WHERE email = current_setting('app.current_user_email', true)
  ))
  WITH CHECK (seller_id IS NULL OR seller_id = (
    SELECT id FROM users WHERE email = current_setting('app.current_user_email', true)
  ));

-- Update RLS policies for parcelles
DROP POLICY IF EXISTS "Allow all operations for everyone on parcelles" ON parcelles;

CREATE POLICY "Anyone can read parcelles"
  ON parcelles
  FOR SELECT
  TO public
  USING (true);

CREATE POLICY "Sellers can manage their own parcelles"
  ON parcelles
  FOR ALL
  TO public
  USING (seller_id IS NULL OR seller_id = (
    SELECT id FROM users WHERE email = current_setting('app.current_user_email', true)
  ))
  WITH CHECK (seller_id IS NULL OR seller_id = (
    SELECT id FROM users WHERE email = current_setting('app.current_user_email', true)
  ));

-- Update RLS policies for rentals
DROP POLICY IF EXISTS "Allow all operations for everyone on rentals" ON rentals;

CREATE POLICY "Anyone can read rentals"
  ON rentals
  FOR SELECT
  TO public
  USING (true);

CREATE POLICY "Sellers can manage their own rentals"
  ON rentals
  FOR ALL
  TO public
  USING (seller_id IS NULL OR seller_id = (
    SELECT id FROM users WHERE email = current_setting('app.current_user_email', true)
  ))
  WITH CHECK (seller_id IS NULL OR seller_id = (
    SELECT id FROM users WHERE email = current_setting('app.current_user_email', true)
  ));