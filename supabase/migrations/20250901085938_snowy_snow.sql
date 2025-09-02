/*
  # Add set_config function for RLS user context

  1. New Functions
    - `set_config` - Wrapper function to set PostgreSQL configuration parameters
      - Allows setting user context for Row Level Security policies
      - Parameters: setting_name (text), setting_value (text), is_local (boolean)
      - Returns: text (the value that was set)

  2. Security
    - Function is accessible to all authenticated users
    - Required for RLS policies that check current user context
*/

CREATE OR REPLACE FUNCTION public.set_config(setting_name text, setting_value text, is_local boolean DEFAULT true)
RETURNS text AS $$
  SELECT set_config(setting_name, setting_value, is_local);
$$ LANGUAGE SQL;