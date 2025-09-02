/*
  # Schéma initial pour Djibouti Auto

  1. Nouvelles Tables
    - `brands` - Marques de véhicules
      - `id` (uuid, primary key)
      - `name` (text, unique)
      - `is_active` (boolean)
      - `created_at` (timestamp)
      - `updated_at` (timestamp)
    
    - `locations` - Localisations géographiques
      - `id` (uuid, primary key)
      - `name` (text, unique)
      - `is_active` (boolean)
      - `created_at` (timestamp)
      - `updated_at` (timestamp)
    
    - `vehicles` - Véhicules d'occasion
      - `id` (uuid, primary key)
      - `brand_id` (uuid, foreign key)
      - `model` (text)
      - `year` (integer)
      - `price` (bigint)
      - `mileage` (integer)
      - `fuel` (text)
      - `transmission` (text)
      - `color` (text)
      - `description` (text)
      - `photos` (jsonb)
      - `is_featured` (boolean)
      - `is_new` (boolean)
      - `created_at` (timestamp)
      - `updated_at` (timestamp)
    
    - `parcelles` - Parcelles et terrains
      - `id` (uuid, primary key)
      - `title` (text)
      - `location_id` (uuid, foreign key)
      - `area` (integer)
      - `price` (bigint)
      - `type` (text)
      - `zoning` (text)
      - `description` (text)
      - `photos` (jsonb)
      - `is_featured` (boolean)
      - `is_new` (boolean)
      - `has_electricity` (boolean)
      - `has_water` (boolean)
      - `has_road` (boolean)
      - `created_at` (timestamp)
      - `updated_at` (timestamp)
    
    - `rentals` - Locations d'appartements et maisons
      - `id` (uuid, primary key)
      - `title` (text)
      - `location_id` (uuid, foreign key)
      - `type` (text)
      - `rooms` (integer)
      - `bathrooms` (integer)
      - `area` (integer)
      - `monthly_rent` (bigint)
      - `deposit` (bigint)
      - `description` (text)
      - `photos` (jsonb)
      - `is_featured` (boolean)
      - `is_new` (boolean)
      - `is_furnished` (boolean)
      - `has_parking` (boolean)
      - `has_garden` (boolean)
      - `has_balcony` (boolean)
      - `has_air_conditioning` (boolean)
      - `created_at` (timestamp)
      - `updated_at` (timestamp)

  2. Sécurité
    - Enable RLS sur toutes les tables
    - Politiques pour lecture publique
    - Politiques pour modification par administrateurs authentifiés
*/

-- Create brands table
CREATE TABLE IF NOT EXISTS brands (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text UNIQUE NOT NULL,
  is_active boolean DEFAULT true,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Create locations table
CREATE TABLE IF NOT EXISTS locations (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text UNIQUE NOT NULL,
  is_active boolean DEFAULT true,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Create vehicles table
CREATE TABLE IF NOT EXISTS vehicles (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  brand_id uuid REFERENCES brands(id) ON DELETE CASCADE,
  model text NOT NULL,
  year integer NOT NULL,
  price bigint NOT NULL,
  mileage integer NOT NULL DEFAULT 0,
  fuel text NOT NULL DEFAULT 'Essence',
  transmission text NOT NULL DEFAULT 'Manuelle',
  color text NOT NULL,
  description text NOT NULL,
  photos jsonb DEFAULT '[]'::jsonb,
  is_featured boolean DEFAULT false,
  is_new boolean DEFAULT false,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Create parcelles table
CREATE TABLE IF NOT EXISTS parcelles (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  location_id uuid REFERENCES locations(id) ON DELETE CASCADE,
  area integer NOT NULL,
  price bigint NOT NULL,
  type text NOT NULL DEFAULT 'Résidentiel',
  zoning text NOT NULL DEFAULT 'Zone urbaine',
  description text NOT NULL,
  photos jsonb DEFAULT '[]'::jsonb,
  is_featured boolean DEFAULT false,
  is_new boolean DEFAULT false,
  has_electricity boolean DEFAULT false,
  has_water boolean DEFAULT false,
  has_road boolean DEFAULT false,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Create rentals table
CREATE TABLE IF NOT EXISTS rentals (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  location_id uuid REFERENCES locations(id) ON DELETE CASCADE,
  type text NOT NULL DEFAULT 'Appartement',
  rooms integer NOT NULL DEFAULT 1,
  bathrooms integer NOT NULL DEFAULT 1,
  area integer NOT NULL,
  monthly_rent bigint NOT NULL,
  deposit bigint NOT NULL,
  description text NOT NULL,
  photos jsonb DEFAULT '[]'::jsonb,
  is_featured boolean DEFAULT false,
  is_new boolean DEFAULT false,
  is_furnished boolean DEFAULT false,
  has_parking boolean DEFAULT false,
  has_garden boolean DEFAULT false,
  has_balcony boolean DEFAULT false,
  has_air_conditioning boolean DEFAULT false,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Enable RLS
ALTER TABLE brands ENABLE ROW LEVEL SECURITY;
ALTER TABLE locations ENABLE ROW LEVEL SECURITY;
ALTER TABLE vehicles ENABLE ROW LEVEL SECURITY;
ALTER TABLE parcelles ENABLE ROW LEVEL SECURITY;
ALTER TABLE rentals ENABLE ROW LEVEL SECURITY;

-- Public read policies
CREATE POLICY "Public can read active brands"
  ON brands FOR SELECT
  TO anon, authenticated
  USING (is_active = true);

CREATE POLICY "Public can read active locations"
  ON locations FOR SELECT
  TO anon, authenticated
  USING (is_active = true);

CREATE POLICY "Public can read vehicles"
  ON vehicles FOR SELECT
  TO anon, authenticated
  USING (true);

CREATE POLICY "Public can read parcelles"
  ON parcelles FOR SELECT
  TO anon, authenticated
  USING (true);

CREATE POLICY "Public can read rentals"
  ON rentals FOR SELECT
  TO anon, authenticated
  USING (true);

-- Admin policies for brands
CREATE POLICY "Authenticated users can manage brands"
  ON brands FOR ALL
  TO authenticated
  USING (true)
  WITH CHECK (true);

-- Admin policies for locations
CREATE POLICY "Authenticated users can manage locations"
  ON locations FOR ALL
  TO authenticated
  USING (true)
  WITH CHECK (true);

-- Admin policies for vehicles
CREATE POLICY "Authenticated users can manage vehicles"
  ON vehicles FOR ALL
  TO authenticated
  USING (true)
  WITH CHECK (true);

-- Admin policies for parcelles
CREATE POLICY "Authenticated users can manage parcelles"
  ON parcelles FOR ALL
  TO authenticated
  USING (true)
  WITH CHECK (true);

-- Admin policies for rentals
CREATE POLICY "Authenticated users can manage rentals"
  ON rentals FOR ALL
  TO authenticated
  USING (true)
  WITH CHECK (true);

-- Create indexes for better performance
CREATE INDEX IF NOT EXISTS idx_vehicles_brand_id ON vehicles(brand_id);
CREATE INDEX IF NOT EXISTS idx_vehicles_is_featured ON vehicles(is_featured);
CREATE INDEX IF NOT EXISTS idx_vehicles_is_new ON vehicles(is_new);
CREATE INDEX IF NOT EXISTS idx_vehicles_price ON vehicles(price);
CREATE INDEX IF NOT EXISTS idx_vehicles_year ON vehicles(year);

CREATE INDEX IF NOT EXISTS idx_parcelles_location_id ON parcelles(location_id);
CREATE INDEX IF NOT EXISTS idx_parcelles_is_featured ON parcelles(is_featured);
CREATE INDEX IF NOT EXISTS idx_parcelles_is_new ON parcelles(is_new);
CREATE INDEX IF NOT EXISTS idx_parcelles_price ON parcelles(price);
CREATE INDEX IF NOT EXISTS idx_parcelles_type ON parcelles(type);

CREATE INDEX IF NOT EXISTS idx_rentals_location_id ON rentals(location_id);
CREATE INDEX IF NOT EXISTS idx_rentals_is_featured ON rentals(is_featured);
CREATE INDEX IF NOT EXISTS idx_rentals_is_new ON rentals(is_new);
CREATE INDEX IF NOT EXISTS idx_rentals_monthly_rent ON rentals(monthly_rent);
CREATE INDEX IF NOT EXISTS idx_rentals_type ON rentals(type);
CREATE INDEX IF NOT EXISTS idx_rentals_rooms ON rentals(rooms);

-- Add updated_at trigger function
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$ language 'plpgsql';

-- Create triggers for updated_at
CREATE TRIGGER update_brands_updated_at BEFORE UPDATE ON brands FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_locations_updated_at BEFORE UPDATE ON locations FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_vehicles_updated_at BEFORE UPDATE ON vehicles FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_parcelles_updated_at BEFORE UPDATE ON parcelles FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_rentals_updated_at BEFORE UPDATE ON rentals FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();