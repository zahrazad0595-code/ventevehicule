/*
  # Politiques de suppression en cascade pour les vendeurs

  1. Nouvelles politiques
    - Politique pour supprimer automatiquement les véhicules d'un vendeur supprimé
    - Politique pour supprimer automatiquement les parcelles d'un vendeur supprimé  
    - Politique pour supprimer automatiquement les locations d'un vendeur supprimé

  2. Sécurité
    - Les politiques s'appliquent uniquement aux admins
    - Suppression automatique via les contraintes de clé étrangère CASCADE
*/

-- Les contraintes CASCADE existent déjà dans le schéma, mais ajoutons des politiques
-- pour permettre la suppression des données liées lors de la suppression d'un vendeur

-- Politique pour permettre la suppression des véhicules lors de la suppression du vendeur
CREATE POLICY "Allow cascade delete for vehicles when seller deleted"
  ON vehicles
  FOR DELETE
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM users 
      WHERE users.email = current_setting('app.current_user_email', true) 
      AND users.role = ANY(ARRAY['admin', 'vehicle-admin']) 
      AND users.is_active = true
    )
  );

-- Politique pour permettre la suppression des parcelles lors de la suppression du vendeur
CREATE POLICY "Allow cascade delete for parcelles when seller deleted"
  ON parcelles
  FOR DELETE
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM users 
      WHERE users.email = current_setting('app.current_user_email', true) 
      AND users.role = ANY(ARRAY['admin', 'property-admin']) 
      AND users.is_active = true
    )
  );

-- Politique pour permettre la suppression des locations lors de la suppression du vendeur
CREATE POLICY "Allow cascade delete for rentals when seller deleted"
  ON rentals
  FOR DELETE
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM users 
      WHERE users.email = current_setting('app.current_user_email', true) 
      AND users.role = ANY(ARRAY['admin', 'property-admin']) 
      AND users.is_active = true
    )
  );