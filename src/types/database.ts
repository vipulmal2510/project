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
      phones: {
        Row: {
          id: number
          brand: string
          model: string
          slug: string
          specifications: Json
          images: string[]
          launch_date: string | null
          india_availability: boolean
          launch_price_inr: number | null
          rating: number | null
          review_count: number | null
          created_at: string
          updated_at: string | null
        }
        Insert: {
          id?: number
          brand: string
          model: string
          slug: string
          specifications: Json
          images: string[]
          launch_date?: string | null
          india_availability?: boolean
          launch_price_inr?: number | null
          rating?: number | null
          review_count?: number | null
          created_at?: string
          updated_at?: string | null
        }
        Update: {
          id?: number
          brand?: string
          model?: string
          slug?: string
          specifications?: Json
          images?: string[]
          launch_date?: string | null
          india_availability?: boolean
          launch_price_inr?: number | null
          rating?: number | null
          review_count?: number | null
          created_at?: string
          updated_at?: string | null
        }
      }
      retailers: {
        Row: {
          id: number
          name: string
          display_name: string
          display_name_hindi: string | null
          base_url: string
          logo_url: string | null
          is_indian_retailer: boolean
          commission_rate: number | null
          rating: number | null
          created_at: string
        }
        Insert: {
          id?: number
          name: string
          display_name: string
          display_name_hindi?: string | null
          base_url: string
          logo_url?: string | null
          is_indian_retailer?: boolean
          commission_rate?: number | null
          rating?: number | null
          created_at?: string
        }
        Update: {
          id?: number
          name?: string
          display_name?: string
          display_name_hindi?: string | null
          base_url?: string
          logo_url?: string | null
          is_indian_retailer?: boolean
          commission_rate?: number | null
          rating?: number | null
          created_at?: string
        }
      }
      prices: {
        Row: {
          id: number
          phone_id: number | null
          retailer_id: number | null
          current_price_inr: number
          original_price_inr: number | null
          discount_percent: number | null
          availability_status: string
          last_updated: string
        }
        Insert: {
          id?: number
          phone_id?: number | null
          retailer_id?: number | null
          current_price_inr: number
          original_price_inr?: number | null
          discount_percent?: number | null
          availability_status?: string
          last_updated?: string
        }
        Update: {
          id?: number
          phone_id?: number | null
          retailer_id?: number | null
          current_price_inr?: number
          original_price_inr?: number | null
          discount_percent?: number | null
          availability_status?: string
          last_updated?: string
        }
      }
      users: {
        Row: {
          id: string
          email: string
          phone_number: string | null
          password_hash: string | null
          preferred_language: string | null
          created_at: string
          updated_at: string | null
        }
        Insert: {
          id?: string
          email: string
          phone_number?: string | null
          password_hash?: string | null
          preferred_language?: string | null
          created_at?: string
          updated_at?: string | null
        }
        Update: {
          id?: string
          email?: string
          phone_number?: string | null
          password_hash?: string | null
          preferred_language?: string | null
          created_at?: string
          updated_at?: string | null
        }
      }
      price_alerts: {
        Row: {
          id: number
          user_id: string | null
          phone_id: number | null
          target_price_inr: number
          is_active: boolean
          email: string
          phone_number: string | null
          notification_method: string | null
          created_at: string
        }
        Insert: {
          id?: number
          user_id?: string | null
          phone_id?: number | null
          target_price_inr: number
          is_active?: boolean
          email: string
          phone_number?: string | null
          notification_method?: string | null
          created_at?: string
        }
        Update: {
          id?: number
          user_id?: string | null
          phone_id?: number | null
          target_price_inr?: number
          is_active?: boolean
          email?: string
          phone_number?: string | null
          notification_method?: string | null
          created_at?: string
        }
      }
      reviews: {
        Row: {
          id: number
          phone_id: number | null
          user_id: string | null
          rating: number | null
          comment: string | null
          is_verified_purchase: boolean
          helpful_count: number | null
          created_at: string
        }
        Insert: {
          id?: number
          phone_id?: number | null
          user_id?: string | null
          rating?: number | null
          comment?: string | null
          is_verified_purchase?: boolean
          helpful_count?: number | null
          created_at?: string
        }
        Update: {
          id?: number
          phone_id?: number | null
          user_id?: string | null
          rating?: number | null
          comment?: string | null
          is_verified_purchase?: boolean
          helpful_count?: number | null
          created_at?: string
        }
      }
      deals: {
        Row: {
          id: number
          phone_id: number | null
          retailer_id: number | null
          deal_type: string
          title: string
          title_hindi: string | null
          discount_amount: number | null
          discount_percent: number | null
          terms: string | null
          valid_from: string | null
          valid_until: string
          is_active: boolean
        }
        Insert: {
          id?: number
          phone_id?: number | null
          retailer_id?: number | null
          deal_type: string
          title: string
          title_hindi?: string | null
          discount_amount?: number | null
          discount_percent?: number | null
          terms?: string | null
          valid_from?: string | null
          valid_until: string
          is_active?: boolean
        }
        Update: {
          id?: number
          phone_id?: number | null
          retailer_id?: number | null
          deal_type?: string
          title?: string
          title_hindi?: string | null
          discount_amount?: number | null
          discount_percent?: number | null
          terms?: string | null
          valid_from?: string | null
          valid_until?: string
          is_active?: boolean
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
    CompositeTypes: {
      [_ in never]: never
    }
  }
}