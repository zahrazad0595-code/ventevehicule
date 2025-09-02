/*
  # Update users role constraint

  1. Changes
    - Drop existing role check constraint
    - Add new role check constraint with all valid roles including seller types
  
  2. Valid Roles
    - admin (general admin)
    - vehicle-admin (vehicle administrator)  
    - property-admin (property administrator)
    - vehicle-seller (vehicle seller)
    - property-seller (property seller)
    - seller (legacy seller role)
*/

-- Drop existing constraint if it exists
DO $$
BEGIN
  IF EXISTS (
    SELECT 1 FROM information_schema.table_constraints 
    WHERE constraint_name = 'users_role_check' 
    AND table_name = 'users'
  ) THEN
    ALTER TABLE users DROP CONSTRAINT users_role_check;
  END IF;
END $$;

-- Add updated constraint with all valid roles
ALTER TABLE users ADD CONSTRAINT users_role_check 
CHECK (role = ANY (ARRAY[
  'admin'::text, 
  'vehicle-admin'::text,
  'property-admin'::text,
  'vehicle-seller'::text, 
  'property-seller'::text,
  'seller'::text
]));