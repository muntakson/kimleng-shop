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
      profiles: {
        Row: {
          id: string
          email: string
          full_name: string | null
          phone: string | null
          role: 'customer' | 'admin'
          created_at: string
          updated_at: string
        }
        Insert: {
          id: string
          email: string
          full_name?: string | null
          phone?: string | null
          role?: 'customer' | 'admin'
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          email?: string
          full_name?: string | null
          phone?: string | null
          role?: 'customer' | 'admin'
          created_at?: string
          updated_at?: string
        }
      }
      products: {
        Row: {
          id: string
          name: string
          slug: string
          description: string | null
          price: number
          compare_at_price: number | null
          category: string
          image_url: string | null
          images: string[] | null
          stock: number
          is_featured: boolean
          is_published: boolean
          metadata: Json
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          name: string
          slug: string
          description?: string | null
          price: number
          compare_at_price?: number | null
          category: string
          image_url?: string | null
          images?: string[] | null
          stock?: number
          is_featured?: boolean
          is_published?: boolean
          metadata?: Json
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          name?: string
          slug?: string
          description?: string | null
          price?: number
          compare_at_price?: number | null
          category?: string
          image_url?: string | null
          images?: string[] | null
          stock?: number
          is_featured?: boolean
          is_published?: boolean
          metadata?: Json
          created_at?: string
          updated_at?: string
        }
      }
      categories: {
        Row: {
          id: string
          name: string
          slug: string
          description: string | null
          image_url: string | null
          parent_id: string | null
          created_at: string
        }
        Insert: {
          id?: string
          name: string
          slug: string
          description?: string | null
          image_url?: string | null
          parent_id?: string | null
          created_at?: string
        }
        Update: {
          id?: string
          name?: string
          slug?: string
          description?: string | null
          image_url?: string | null
          parent_id?: string | null
          created_at?: string
        }
      }
      orders: {
        Row: {
          id: string
          order_number: string
          user_id: string | null
          status: 'pending' | 'processing' | 'shipped' | 'delivered' | 'cancelled'
          subtotal: number
          shipping_cost: number
          tax: number
          total: number
          customer_name: string
          customer_email: string
          customer_phone: string | null
          shipping_address: Json
          payment_method: string
          payment_status: 'pending' | 'paid' | 'failed' | 'refunded'
          stripe_payment_intent_id: string | null
          customer_notes: string | null
          admin_notes: string | null
          delivery_date: string | null
          tracking_number: string | null
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          order_number: string
          user_id?: string | null
          status?: 'pending' | 'processing' | 'shipped' | 'delivered' | 'cancelled'
          subtotal: number
          shipping_cost?: number
          tax?: number
          total: number
          customer_name: string
          customer_email: string
          customer_phone?: string | null
          shipping_address: Json
          payment_method?: string
          payment_status?: 'pending' | 'paid' | 'failed' | 'refunded'
          stripe_payment_intent_id?: string | null
          customer_notes?: string | null
          admin_notes?: string | null
          delivery_date?: string | null
          tracking_number?: string | null
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          order_number?: string
          user_id?: string | null
          status?: 'pending' | 'processing' | 'shipped' | 'delivered' | 'cancelled'
          subtotal?: number
          shipping_cost?: number
          tax?: number
          total?: number
          customer_name?: string
          customer_email?: string
          customer_phone?: string | null
          shipping_address?: Json
          payment_method?: string
          payment_status?: 'pending' | 'paid' | 'failed' | 'refunded'
          stripe_payment_intent_id?: string | null
          customer_notes?: string | null
          admin_notes?: string | null
          delivery_date?: string | null
          tracking_number?: string | null
          created_at?: string
          updated_at?: string
        }
      }
      order_items: {
        Row: {
          id: string
          order_id: string
          product_id: string | null
          product_name: string
          product_image_url: string | null
          price: number
          quantity: number
          subtotal: number
          created_at: string
        }
        Insert: {
          id?: string
          order_id: string
          product_id?: string | null
          product_name: string
          product_image_url?: string | null
          price: number
          quantity: number
          subtotal: number
          created_at?: string
        }
        Update: {
          id?: string
          order_id?: string
          product_id?: string | null
          product_name?: string
          product_image_url?: string | null
          price?: number
          quantity?: number
          subtotal?: number
          created_at?: string
        }
      }
      site_content: {
        Row: {
          id: string
          key: string
          type: string
          title: string | null
          subtitle: string | null
          content: string | null
          image_url: string | null
          cta_text: string | null
          cta_link: string | null
          is_active: boolean
          metadata: Json
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          key: string
          type: string
          title?: string | null
          subtitle?: string | null
          content?: string | null
          image_url?: string | null
          cta_text?: string | null
          cta_link?: string | null
          is_active?: boolean
          metadata?: Json
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          key?: string
          type?: string
          title?: string | null
          subtitle?: string | null
          content?: string | null
          image_url?: string | null
          cta_text?: string | null
          cta_link?: string | null
          is_active?: boolean
          metadata?: Json
          created_at?: string
          updated_at?: string
        }
      }
      customers: {
        Row: {
          id: string
          email: string
          full_name: string | null
          phone: string | null
          addresses: Json
          total_orders: number
          total_spent: number
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          email: string
          full_name?: string | null
          phone?: string | null
          addresses?: Json
          total_orders?: number
          total_spent?: number
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          email?: string
          full_name?: string | null
          phone?: string | null
          addresses?: Json
          total_orders?: number
          total_spent?: number
          created_at?: string
          updated_at?: string
        }
      }
      sales_reports: {
        Row: {
          id: string
          date: string
          total_orders: number
          total_revenue: number
          total_expenses: number
          total_profit: number
          metadata: Json
          created_at: string
        }
        Insert: {
          id?: string
          date: string
          total_orders?: number
          total_revenue?: number
          total_expenses?: number
          total_profit?: number
          metadata?: Json
          created_at?: string
        }
        Update: {
          id?: string
          date?: string
          total_orders?: number
          total_revenue?: number
          total_expenses?: number
          total_profit?: number
          metadata?: Json
          created_at?: string
        }
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      generate_order_number: {
        Args: Record<string, never>
        Returns: string
      }
    }
    Enums: {
      [_ in never]: never
    }
  }
}
