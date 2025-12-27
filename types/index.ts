import type { Database } from './database'

// Extract types from database
export type Product = Database['public']['Tables']['products']['Row']
export type ProductInsert = Database['public']['Tables']['products']['Insert']
export type ProductUpdate = Database['public']['Tables']['products']['Update']

export type Order = Database['public']['Tables']['orders']['Row']
export type OrderInsert = Database['public']['Tables']['orders']['Insert']
export type OrderUpdate = Database['public']['Tables']['orders']['Update']

export type OrderItem = Database['public']['Tables']['order_items']['Row']
export type OrderItemInsert = Database['public']['Tables']['order_items']['Insert']

export type Profile = Database['public']['Tables']['profiles']['Row']
export type ProfileUpdate = Database['public']['Tables']['profiles']['Update']

export type Category = Database['public']['Tables']['categories']['Row']
export type SiteContent = Database['public']['Tables']['site_content']['Row']
export type Customer = Database['public']['Tables']['customers']['Row']
export type SalesReport = Database['public']['Tables']['sales_reports']['Row']

// Cart types
export interface CartItem {
  product: Product
  quantity: number
}

export interface Cart {
  items: CartItem[]
  subtotal: number
  total: number
}

// Shipping address type
export interface ShippingAddress {
  full_name: string
  phone: string
  address_line1: string
  address_line2?: string
  city: string
  state?: string
  postal_code?: string
  country: string
}

// Order with items
export interface OrderWithItems extends Order {
  items: OrderItem[]
}

// Product with category
export interface ProductWithCategory extends Product {
  category_info?: Category
}

// Filter types
export interface ProductFilter {
  category?: string
  search?: string
  minPrice?: number
  maxPrice?: number
  featured?: boolean
}

export interface OrderFilter {
  status?: Order['status']
  payment_status?: Order['payment_status']
  startDate?: string
  endDate?: string
  search?: string
}

// API response types
export interface ApiResponse<T> {
  data?: T
  error?: string
  message?: string
}

export interface PaginatedResponse<T> {
  data: T[]
  total: number
  page: number
  pageSize: number
  totalPages: number
}
