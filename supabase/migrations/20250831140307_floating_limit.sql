/*
  # Désactiver RLS pour les véhicules

  1. Sécurité
    - Désactive RLS sur la table `vehicles` pour permettre l'accès libre
    - Supprime toutes les politiques existantes
    - Permet l'accès complet aux données véhicules

  Note: Cette approche simplifie l'accès aux données en désactivant 
  complètement la sécurité au niveau des lignes pour la table vehicles.
*/

-- Supprimer toutes les politiques existantes sur vehicles
DROP POLICY IF EXISTS "Allow authenticated users to insert vehicles" ON vehicles;
DROP POLICY IF EXISTS "Allow authenticated users to update vehicles" ON vehicles;
DROP POLICY IF EXISTS "Allow authenticated users to delete vehicles" ON vehicles;
DROP POLICY IF EXISTS "Allow public to read vehicles" ON vehicles;
DROP POLICY IF EXISTS "Authenticated users can manage vehicles" ON vehicles;
DROP POLICY IF EXISTS "Public can read vehicles" ON vehicles;

-- Désactiver RLS sur la table vehicles
ALTER TABLE vehicles DISABLE ROW LEVEL SECURITY;