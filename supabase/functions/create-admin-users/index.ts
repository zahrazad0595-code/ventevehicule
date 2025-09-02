import { createClient } from 'npm:@supabase/supabase-js@2'

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
}

interface CreateUserRequest {
  email: string
  password: string
  name: string
  role: string
}

Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response('ok', { headers: corsHeaders })
  }

  try {
    // Créer un client Supabase avec la clé service role
    const supabaseAdmin = createClient(
      Deno.env.get('SUPABASE_URL') ?? '',
      Deno.env.get('SUPABASE_SERVICE_ROLE_KEY') ?? ''
    )

    // Utilisateurs à créer
    const usersToCreate: CreateUserRequest[] = [
      {
        email: 'admingenerale@djibouti-auto.dj',
        password: 'admingenerale',
        name: 'Admin Général',
        role: 'admin'
      },
      {
        email: 'adminvehicule@djibouti-auto.dj',
        password: 'adminvehicule',
        name: 'Admin Véhicule',
        role: 'vehicle-admin'
      },
      {
        email: 'adminimmobilier@djibouti-auto.dj',
        password: 'adminimmobilier',
        name: 'Admin Immobilier',
        role: 'property-admin'
      }
    ]

    const results = []

    for (const userData of usersToCreate) {
      try {
        // Créer l'utilisateur dans Supabase Auth
        const { data: authUser, error: authError } = await supabaseAdmin.auth.admin.createUser({
          email: userData.email,
          password: userData.password,
          email_confirm: true, // Confirmer automatiquement l'email
          user_metadata: {
            name: userData.name,
            role: userData.role
          }
        })

        if (authError) {
          console.error(`Erreur création auth user ${userData.email}:`, authError)
          results.push({
            email: userData.email,
            success: false,
            error: authError.message
          })
          continue
        }

        // Créer ou mettre à jour le profil dans la table users
        const { error: profileError } = await supabaseAdmin
          .from('users')
          .upsert({
            id: authUser.user.id,
            email: userData.email,
            name: userData.name,
            role: userData.role,
            is_active: true
          })

        if (profileError) {
          console.error(`Erreur création profil ${userData.email}:`, profileError)
          results.push({
            email: userData.email,
            success: false,
            error: profileError.message
          })
        } else {
          results.push({
            email: userData.email,
            success: true,
            userId: authUser.user.id
          })
        }

      } catch (error) {
        console.error(`Erreur générale pour ${userData.email}:`, error)
        results.push({
          email: userData.email,
          success: false,
          error: error.message
        })
      }
    }

    return new Response(
      JSON.stringify({
        message: 'Création des utilisateurs terminée',
        results
      }),
      {
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        status: 200,
      },
    )

  } catch (error) {
    console.error('Erreur générale:', error)
    return new Response(
      JSON.stringify({
        error: error.message
      }),
      {
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        status: 500,
      },
    )
  }
})