export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export interface Database {
  public: {
    Tables: {
      brands: {
        Row: {
          id: string
          name: string
          is_active: boolean
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          name: string
          is_active?: boolean
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          name?: string
          is_active?: boolean
          created_at?: string
          updated_at?: string
        }
      }
      locations: {
        Row: {
          id: string
          name: string
          is_active: boolean
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          name: string
          is_active?: boolean
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          name?: string
          is_active?: boolean
          created_at?: string
          updated_at?: string
        }
      }
      vehicles: {
        Row: {
          id: string
          brand_id: string
          model: string
          year: number
          price: number
          mileage: number
          fuel: string
          transmission: string
          color: string
          description: string
          photos: Json
          is_featured: boolean
          is_new: boolean
          phone: string
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          brand_id: string
          model: string
          year: number
          price: number
          mileage?: number
          fuel?: string
          transmission?: string
          color: string
          description: string
          photos?: Json
          is_featured?: boolean
          is_new?: boolean
          phone?: string
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          brand_id?: string
          model?: string
          year?: number
          price?: number
          mileage?: number
          fuel?: string
          transmission?: string
          color?: string
          description?: string
          photos?: Json
          is_featured?: boolean
          is_new?: boolean
          phone?: string
          created_at?: string
          updated_at?: string
        }
      }
      parcelles: {
        Row: {
          id: string
          title: string
          location_id: string
          area: number
          price: number
          type: string
          zoning: string
          description: string
          photos: Json
          is_featured: boolean
          is_new: boolean
          has_electricity: boolean
          has_water: boolean
          has_road: boolean
          phone: string
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          title: string
          location_id: string
          area: number
          price: number
          type?: string
          zoning?: string
          description: string
          photos?: Json
          is_featured?: boolean
          is_new?: boolean
          has_electricity?: boolean
          has_water?: boolean
          has_road?: boolean
          phone?: string
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          title?: string
          location_id?: string
          area?: number
          price?: number
          type?: string
          zoning?: string
          description?: string
          photos?: Json
          is_featured?: boolean
          is_new?: boolean
          has_electricity?: boolean
          has_water?: boolean
          has_road?: boolean
          phone?: string
          created_at?: string
          updated_at?: string
        }
      }
      rentals: {
        Row: {
          id: string
          title: string
          location_id: string
          type: string
          rooms: number
          bathrooms: number
          area: number
          monthly_rent: number
          deposit: number
          description: string
          photos: Json
          is_featured: boolean
          is_new: boolean
          is_furnished: boolean
          has_parking: boolean
          has_garden: boolean
          has_balcony: boolean
          has_air_conditioning: boolean
          phone: string
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          title: string
          location_id: string
          type?: string
          rooms?: number
          bathrooms?: number
          area: number
          monthly_rent: number
          deposit: number
          description: string
          photos?: Json
          is_featured?: boolean
          is_new?: boolean
          is_furnished?: boolean
          has_parking?: boolean
          has_garden?: boolean
          has_balcony?: boolean
          has_air_conditioning?: boolean
          phone?: string
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          title?: string
          location_id?: string
          type?: string
          rooms?: number
          bathrooms?: number
          area?: number
          monthly_rent?: number
          deposit?: number
          description?: string
          photos?: Json
          is_featured?: boolean
          is_new?: boolean
          is_furnished?: boolean
          has_parking?: boolean
          has_garden?: boolean
          has_balcony?: boolean
          has_air_conditioning?: boolean
          phone?: string
          created_at?: string
          updated_at?: string
        }
      }
      users: {
        Row: {
          id: string
          email: string
          name: string
          role: string
          is_active: boolean
          created_at: string
          updated_at: string
          created_by: string | null
        }
        Insert: {
          id?: string
          email: string
          name: string
          role?: string
          is_active?: boolean
          created_at?: string
          updated_at?: string
          created_by?: string | null
        }
        Update: {
          id?: string
          email?: string
          name?: string
          role?: string
          is_active?: boolean
          created_at?: string
          updated_at?: string
          created_by?: string | null
        }
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      [_ in never]: never
    }
    Enums: {
      [_ in never]: never
    }
  }
}