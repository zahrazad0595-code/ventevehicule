/*
  # Désactiver RLS et permettre l'accès anonyme

  1. Désactivation temporaire de RLS
    - Désactive RLS sur toutes les tables pour permettre l'accès anonyme
    - Solution temporaire pour l'authentification locale
  
  2. Politiques permissives
    - Permet toutes les opérations pour le rôle anonyme
    - À remplacer par des politiques plus strictes en production
*/

-- Désactiver RLS sur toutes les tables
ALTER TABLE brands DISABLE ROW LEVEL SECURITY;
ALTER TABLE locations DISABLE ROW LEVEL SECURITY;
ALTER TABLE vehicles DISABLE ROW LEVEL SECURITY;
ALTER TABLE parcelles DISABLE ROW LEVEL SECURITY;
ALTER TABLE rentals DISABLE ROW LEVEL SECURITY;

-- Supprimer toutes les politiques existantes
DROP POLICY IF EXISTS "Public can read brands" ON brands;
DROP POLICY IF EXISTS "Authenticated can manage brands" ON brands;
DROP POLICY IF EXISTS "Public can read locations" ON locations;
DROP POLICY IF EXISTS "Authenticated can manage locations" ON locations;
DROP POLICY IF EXISTS "Public can read vehicles" ON vehicles;
DROP POLICY IF EXISTS "Authenticated can manage vehicles" ON vehicles;
DROP POLICY IF EXISTS "Public can read parcelles" ON parcelles;
DROP POLICY IF EXISTS "Authenticated can manage parcelles" ON parcelles;
DROP POLICY IF EXISTS "Public can read rentals" ON rentals;
DROP POLICY IF EXISTS "Authenticated can manage rentals" ON rentals;

-- Accorder tous les privilèges au rôle anonyme
GRANT ALL ON brands TO anon;
GRANT ALL ON locations TO anon;
GRANT ALL ON vehicles TO anon;
GRANT ALL ON parcelles TO anon;
GRANT ALL ON rentals TO anon;

-- Accorder les privilèges sur les séquences si elles existent
GRANT USAGE ON ALL SEQUENCES IN SCHEMA public TO anon;
GRANT SELECT, UPDATE ON ALL SEQUENCES IN SCHEMA public TO anon;