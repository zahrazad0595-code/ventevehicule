/*
  # Données initiales pour Djibouti Auto

  1. Données de base
    - Marques de véhicules populaires
    - Localisations de Djibouti
    - Véhicules d'exemple
    - Parcelles d'exemple
    - Locations d'exemple

  2. Configuration
    - Toutes les marques et localisations actives par défaut
    - Quelques éléments en vedette pour démonstration
*/

-- Insert initial brands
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
  ('Kia', true)
ON CONFLICT (name) DO NOTHING;

-- Insert initial locations
INSERT INTO locations (name, is_active) VALUES
  ('Balbala', true),
  ('Centre-ville', true),
  ('Doraleh', true),
  ('Plateau du Serpent', true),
  ('Héron', true),
  ('Arhiba', true),
  ('Ambouli', true),
  ('Boulaos', true)
ON CONFLICT (name) DO NOTHING;

-- Insert sample vehicles
INSERT INTO vehicles (brand_id, model, year, price, mileage, fuel, transmission, color, description, photos, is_featured, is_new)
SELECT 
  b.id,
  'Serie 3',
  2020,
  5070000,
  45000,
  'Essence',
  'Automatique',
  'Noir',
  'BMW Serie 3 en excellent état, entretien régulier, un seul propriétaire.',
  '["https://images.pexels.com/photos/244206/pexels-photo-244206.jpeg", "https://images.pexels.com/photos/136872/pexels-photo-136872.jpeg"]'::jsonb,
  true,
  false
FROM brands b WHERE b.name = 'BMW'
ON CONFLICT DO NOTHING;

INSERT INTO vehicles (brand_id, model, year, price, mileage, fuel, transmission, color, description, photos, is_featured, is_new)
SELECT 
  b.id,
  'A4',
  2019,
  4428000,
  62000,
  'Diesel',
  'Manuelle',
  'Blanc',
  'Audi A4 diesel économique, parfaite pour les longs trajets.',
  '["https://images.pexels.com/photos/3874748/pexels-photo-3874748.jpeg", "https://images.pexels.com/photos/1213294/pexels-photo-1213294.jpeg"]'::jsonb,
  false,
  true
FROM brands b WHERE b.name = 'Audi'
ON CONFLICT DO NOTHING;

INSERT INTO vehicles (brand_id, model, year, price, mileage, fuel, transmission, color, description, photos, is_featured, is_new)
SELECT 
  b.id,
  'Classe C',
  2021,
  6364000,
  28000,
  'Hybride',
  'Automatique',
  'Gris',
  'Mercedes Classe C hybride, technologie de pointe et confort premium.',
  '["https://images.pexels.com/photos/1118786/pexels-photo-1118786.jpeg", "https://images.pexels.com/photos/909907/pexels-photo-909907.jpeg"]'::jsonb,
  true,
  true
FROM brands b WHERE b.name = 'Mercedes'
ON CONFLICT DO NOTHING;

-- Insert sample parcelles
INSERT INTO parcelles (title, location_id, area, price, type, zoning, description, photos, is_featured, is_new, has_electricity, has_water, has_road)
SELECT 
  'Terrain Résidentiel - Balbala',
  l.id,
  500,
  15000000,
  'Résidentiel',
  'Zone urbaine',
  'Excellent terrain résidentiel dans un quartier en développement, proche des commodités.',
  '["https://images.pexels.com/photos/1396122/pexels-photo-1396122.jpeg", "https://images.pexels.com/photos/2724749/pexels-photo-2724749.jpeg"]'::jsonb,
  true,
  false,
  true,
  true,
  true
FROM locations l WHERE l.name = 'Balbala'
ON CONFLICT DO NOTHING;

INSERT INTO parcelles (title, location_id, area, price, type, zoning, description, photos, is_featured, is_new, has_electricity, has_water, has_road)
SELECT 
  'Terrain Commercial - Centre-ville',
  l.id,
  800,
  35000000,
  'Commercial',
  'Zone commerciale',
  'Terrain commercial stratégiquement situé en centre-ville, idéal pour commerce ou bureau.',
  '["https://images.pexels.com/photos/1115804/pexels-photo-1115804.jpeg", "https://images.pexels.com/photos/2724748/pexels-photo-2724748.jpeg"]'::jsonb,
  false,
  true,
  true,
  true,
  true
FROM locations l WHERE l.name = 'Centre-ville'
ON CONFLICT DO NOTHING;

-- Insert sample rentals
INSERT INTO rentals (title, location_id, type, rooms, bathrooms, area, monthly_rent, deposit, description, photos, is_featured, is_new, is_furnished, has_parking, has_garden, has_balcony, has_air_conditioning)
SELECT 
  'Appartement 3 pièces - Héron',
  l.id,
  'Appartement',
  3,
  2,
  85,
  180000,
  360000,
  'Bel appartement moderne avec vue sur mer, proche des commodités.',
  '["https://images.pexels.com/photos/1571460/pexels-photo-1571460.jpeg", "https://images.pexels.com/photos/1571453/pexels-photo-1571453.jpeg"]'::jsonb,
  true,
  false,
  true,
  true,
  false,
  true,
  true
FROM locations l WHERE l.name = 'Héron'
ON CONFLICT DO NOTHING;

INSERT INTO rentals (title, location_id, type, rooms, bathrooms, area, monthly_rent, deposit, description, photos, is_featured, is_new, is_furnished, has_parking, has_garden, has_balcony, has_air_conditioning)
SELECT 
  'Villa 4 chambres - Plateau du Serpent',
  l.id,
  'Villa',
  4,
  3,
  200,
  450000,
  900000,
  'Villa spacieuse avec jardin, idéale pour famille.',
  '["https://images.pexels.com/photos/1396132/pexels-photo-1396132.jpeg", "https://images.pexels.com/photos/1396122/pexels-photo-1396122.jpeg"]'::jsonb,
  false,
  true,
  false,
  true,
  true,
  false,
  true
FROM locations l WHERE l.name = 'Plateau du Serpent'
ON CONFLICT DO NOTHING;