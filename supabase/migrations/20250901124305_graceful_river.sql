/*
  # Refonte complète du schéma de base de données

  1. Nouvelles Tables
    - `brands` - Marques de véhicules
    - `locations` - Localisations géographiques  
    - `vehicles` - Véhicules avec référence à brand
    - `parcelles` - Parcelles avec référence à location
    - `rentals` - Locations avec référence à location

  2. Sécurité
    - RLS activé sur toutes les tables
    - Politiques simples : lecture publique, écriture pour authentifiés
    - Pas de gestion de vendeurs/utilisateurs

  3. Contraintes
    - Clés étrangères avec CASCADE
    - Valeurs par défaut appropriées
*/

-- Supprimer toutes les tables existantes
DROP TABLE IF EXISTS vehicles CASCADE;
DROP TABLE IF EXISTS parcelles CASCADE;
DROP TABLE IF EXISTS rentals CASCADE;
DROP TABLE IF EXISTS brands CASCADE;
DROP TABLE IF EXISTS locations CASCADE;
DROP TABLE IF EXISTS users CASCADE;

-- Fonction pour mettre à jour updated_at
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = now();
    RETURN NEW;
END;
$$ language 'plpgsql';

-- Table des marques
CREATE TABLE brands (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text UNIQUE NOT NULL,
  is_active boolean DEFAULT true,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Table des localisations
CREATE TABLE locations (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text UNIQUE NOT NULL,
  is_active boolean DEFAULT true,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Table des véhicules
CREATE TABLE vehicles (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  brand_id uuid REFERENCES brands(id) ON DELETE SET NULL,
  model text NOT NULL,
  year integer NOT NULL,
  price bigint NOT NULL,
  mileage integer DEFAULT 0,
  fuel text DEFAULT 'Essence',
  transmission text DEFAULT 'Manuelle',
  color text NOT NULL,
  description text NOT NULL,
  photos jsonb DEFAULT '[]'::jsonb,
  is_featured boolean DEFAULT false,
  is_new boolean DEFAULT false,
  phone text DEFAULT '',
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Table des parcelles
CREATE TABLE parcelles (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  location_id uuid REFERENCES locations(id) ON DELETE SET NULL,
  area integer NOT NULL,
  price bigint NOT NULL,
  type text DEFAULT 'Résidentiel',
  zoning text DEFAULT 'Zone urbaine',
  description text NOT NULL,
  photos jsonb DEFAULT '[]'::jsonb,
  is_featured boolean DEFAULT false,
  is_new boolean DEFAULT false,
  has_electricity boolean DEFAULT false,
  has_water boolean DEFAULT false,
  has_road boolean DEFAULT false,
  phone text DEFAULT '',
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Table des locations
CREATE TABLE rentals (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  location_id uuid REFERENCES locations(id) ON DELETE SET NULL,
  type text DEFAULT 'Appartement',
  rooms integer DEFAULT 1,
  bathrooms integer DEFAULT 1,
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
  phone text DEFAULT '',
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Triggers pour updated_at
CREATE TRIGGER update_brands_updated_at BEFORE UPDATE ON brands FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_locations_updated_at BEFORE UPDATE ON locations FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_vehicles_updated_at BEFORE UPDATE ON vehicles FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_parcelles_updated_at BEFORE UPDATE ON parcelles FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_rentals_updated_at BEFORE UPDATE ON rentals FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- Index pour les performances
CREATE INDEX idx_vehicles_brand_id ON vehicles(brand_id);
CREATE INDEX idx_vehicles_is_featured ON vehicles(is_featured);
CREATE INDEX idx_vehicles_is_new ON vehicles(is_new);
CREATE INDEX idx_vehicles_price ON vehicles(price);
CREATE INDEX idx_vehicles_year ON vehicles(year);

CREATE INDEX idx_parcelles_location_id ON parcelles(location_id);
CREATE INDEX idx_parcelles_is_featured ON parcelles(is_featured);
CREATE INDEX idx_parcelles_is_new ON parcelles(is_new);
CREATE INDEX idx_parcelles_price ON parcelles(price);
CREATE INDEX idx_parcelles_type ON parcelles(type);

CREATE INDEX idx_rentals_location_id ON rentals(location_id);
CREATE INDEX idx_rentals_is_featured ON rentals(is_featured);
CREATE INDEX idx_rentals_is_new ON rentals(is_new);
CREATE INDEX idx_rentals_monthly_rent ON rentals(monthly_rent);
CREATE INDEX idx_rentals_rooms ON rentals(rooms);
CREATE INDEX idx_rentals_type ON rentals(type);

-- Activer RLS sur toutes les tables
ALTER TABLE brands ENABLE ROW LEVEL SECURITY;
ALTER TABLE locations ENABLE ROW LEVEL SECURITY;
ALTER TABLE vehicles ENABLE ROW LEVEL SECURITY;
ALTER TABLE parcelles ENABLE ROW LEVEL SECURITY;
ALTER TABLE rentals ENABLE ROW LEVEL SECURITY;

-- Politiques RLS simples : lecture publique, écriture pour authentifiés
CREATE POLICY "Public can read brands" ON brands FOR SELECT TO public USING (true);
CREATE POLICY "Authenticated can manage brands" ON brands FOR ALL TO authenticated USING (true) WITH CHECK (true);

CREATE POLICY "Public can read locations" ON locations FOR SELECT TO public USING (true);
CREATE POLICY "Authenticated can manage locations" ON locations FOR ALL TO authenticated USING (true) WITH CHECK (true);

CREATE POLICY "Public can read vehicles" ON vehicles FOR SELECT TO public USING (true);
CREATE POLICY "Authenticated can manage vehicles" ON vehicles FOR ALL TO authenticated USING (true) WITH CHECK (true);

CREATE POLICY "Public can read parcelles" ON parcelles FOR SELECT TO public USING (true);
CREATE POLICY "Authenticated can manage parcelles" ON parcelles FOR ALL TO authenticated USING (true) WITH CHECK (true);

CREATE POLICY "Public can read rentals" ON rentals FOR SELECT TO public USING (true);
CREATE POLICY "Authenticated can manage rentals" ON rentals FOR ALL TO authenticated USING (true) WITH CHECK (true);

-- Insérer des données de base
INSERT INTO brands (name, is_active) VALUES
  ('BMW', true),
  ('Mercedes', true),
  ('Audi', true),
  ('Toyota', true),
  ('Honda', true),
  ('Nissan', true),
  ('Volkswagen', true),
  ('Ford', true),
  ('Hyundai', true),
  ('Kia', true);

INSERT INTO locations (name, is_active) VALUES
  ('Balbala', true),
  ('Centre-ville', true),
  ('Doraleh', true),
  ('Plateau du Serpent', true),
  ('Héron', true),
  ('Arhiba', true),
  ('Ambouli', true),
  ('Boulaos', true);