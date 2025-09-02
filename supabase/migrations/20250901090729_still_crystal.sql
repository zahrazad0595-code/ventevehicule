/*
  # Ajouter la colonne created_by à la table users

  1. Modifications de table
    - Ajouter la colonne `created_by` à la table `users`
    - Cette colonne permet de traquer quel admin a créé chaque vendeur
    - Référence vers la table `users` (auto-référence)

  2. Contraintes
    - Clé étrangère vers la table `users`
    - Cascade en cas de suppression de l'admin créateur
*/

-- Ajouter la colonne created_by à la table users
DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'users' AND column_name = 'created_by'
  ) THEN
    ALTER TABLE users ADD COLUMN created_by uuid;
  END IF;
END $$;

-- Ajouter la contrainte de clé étrangère
DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.table_constraints
    WHERE constraint_name = 'users_created_by_fkey'
  ) THEN
    ALTER TABLE users 
    ADD CONSTRAINT users_created_by_fkey 
    FOREIGN KEY (created_by) REFERENCES users(id) ON DELETE SET NULL;
  END IF;
END $$;