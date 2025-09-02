/*
  # Créer les 3 utilisateurs administrateurs

  1. Utilisateurs créés
    - Admin Général: admingenerale@djibouti-auto.dj / admingenerale
    - Admin Véhicule: adminvehicule@djibouti-auto.dj / adminvehicule  
    - Admin Immobilier: adminimmobilier@djibouti-auto.dj / adminimmobilier

  2. Sécurité
    - Chaque utilisateur a son rôle spécifique
    - Profils automatiquement créés via trigger
    - Politiques RLS appropriées
*/

-- Insérer les utilisateurs dans auth.users (simulation pour développement)
-- Note: En production, ces utilisateurs devraient être créés via l'interface Supabase Auth

-- Supprimer les anciens utilisateurs s'ils existent
DELETE FROM auth.users WHERE email IN (
  'admingenerale@djibouti-auto.dj',
  'adminvehicule@djibouti-auto.dj', 
  'adminimmobilier@djibouti-auto.dj'
);

-- Insérer les nouveaux utilisateurs
INSERT INTO auth.users (
  id,
  instance_id,
  email,
  encrypted_password,
  email_confirmed_at,
  created_at,
  updated_at,
  raw_app_meta_data,
  raw_user_meta_data,
  is_super_admin,
  role
) VALUES 
(
  gen_random_uuid(),
  '00000000-0000-0000-0000-000000000000',
  'admingenerale@djibouti-auto.dj',
  crypt('admingenerale', gen_salt('bf')),
  now(),
  now(),
  now(),
  '{"provider": "email", "providers": ["email"]}',
  '{"name": "Admin Général"}',
  false,
  'authenticated'
),
(
  gen_random_uuid(),
  '00000000-0000-0000-0000-000000000000',
  'adminvehicule@djibouti-auto.dj',
  crypt('adminvehicule', gen_salt('bf')),
  now(),
  now(),
  now(),
  '{"provider": "email", "providers": ["email"]}',
  '{"name": "Admin Véhicule"}',
  false,
  'authenticated'
),
(
  gen_random_uuid(),
  '00000000-0000-0000-0000-000000000000',
  'adminimmobilier@djibouti-auto.dj',
  crypt('adminimmobilier', gen_salt('bf')),
  now(),
  now(),
  now(),
  '{"provider": "email", "providers": ["email"]}',
  '{"name": "Admin Immobilier"}',
  false,
  'authenticated'
);

-- Insérer les profils utilisateurs correspondants
INSERT INTO public.users (id, email, name, role, is_active) 
SELECT 
  au.id,
  au.email,
  CASE 
    WHEN au.email = 'admingenerale@djibouti-auto.dj' THEN 'Admin Général'
    WHEN au.email = 'adminvehicule@djibouti-auto.dj' THEN 'Admin Véhicule'
    WHEN au.email = 'adminimmobilier@djibouti-auto.dj' THEN 'Admin Immobilier'
  END,
  CASE 
    WHEN au.email = 'admingenerale@djibouti-auto.dj' THEN 'admin'
    WHEN au.email = 'adminvehicule@djibouti-auto.dj' THEN 'vehicle-admin'
    WHEN au.email = 'adminimmobilier@djibouti-auto.dj' THEN 'property-admin'
  END,
  true
FROM auth.users au 
WHERE au.email IN (
  'admingenerale@djibouti-auto.dj',
  'adminvehicule@djibouti-auto.dj',
  'adminimmobilier@djibouti-auto.dj'
)
ON CONFLICT (id) DO UPDATE SET
  email = EXCLUDED.email,
  name = EXCLUDED.name,
  role = EXCLUDED.role,
  is_active = EXCLUDED.is_active,
  updated_at = now();