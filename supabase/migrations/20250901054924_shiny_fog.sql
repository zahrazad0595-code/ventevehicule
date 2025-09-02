/*
  # Ajouter les colonnes phone aux tables

  1. Modifications des tables
    - Ajouter colonne `phone` à la table `vehicles`
    - Ajouter colonne `phone` à la table `parcelles` 
    - Ajouter colonne `phone` à la table `rentals`
  
  2. Détails des colonnes
    - Type: text
    - Valeur par défaut: chaîne vide
    - Nullable: true pour compatibilité avec données existantes
*/

-- Ajouter la colonne phone à la table vehicles
DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'vehicles' AND column_name = 'phone'
  ) THEN
    ALTER TABLE vehicles ADD COLUMN phone text DEFAULT '';
  END IF;
END $$;

-- Ajouter la colonne phone à la table parcelles
DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'parcelles' AND column_name = 'phone'
  ) THEN
    ALTER TABLE parcelles ADD COLUMN phone text DEFAULT '';
  END IF;
END $$;

-- Ajouter la colonne phone à la table rentals
DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'rentals' AND column_name = 'phone'
  ) THEN
    ALTER TABLE rentals ADD COLUMN phone text DEFAULT '';
  END IF;
END $$;