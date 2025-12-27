'use client'

import { create } from 'zustand'
import { persist, createJSONStorage } from 'zustand/middleware'
import type { Product, CartItem, Cart } from '@/types'

interface CartStore extends Cart {
  addItem: (product: Product, quantity?: number) => void
  removeItem: (productId: string) => void
  updateQuantity: (productId: string, quantity: number) => void
  clearCart: () => void
  itemCount: number
}

export const useCart = create<CartStore>()(
  persist(
    (set, get) => ({
      items: [],
      subtotal: 0,
      total: 0,
      itemCount: 0,

      addItem: (product: Product, quantity = 1) => {
        const items = get().items
        const existingItem = items.find((item) => item.product.id === product.id)

        let newItems: CartItem[]
        if (existingItem) {
          newItems = items.map((item) =>
            item.product.id === product.id
              ? { ...item, quantity: item.quantity + quantity }
              : item
          )
        } else {
          newItems = [...items, { product, quantity }]
        }

        const subtotal = newItems.reduce(
          (sum, item) => sum + item.product.price * item.quantity,
          0
        )
        const itemCount = newItems.reduce((sum, item) => sum + item.quantity, 0)

        set({
          items: newItems,
          subtotal,
          total: subtotal,
          itemCount,
        })
      },

      removeItem: (productId: string) => {
        const items = get().items.filter((item) => item.product.id !== productId)
        const subtotal = items.reduce(
          (sum, item) => sum + item.product.price * item.quantity,
          0
        )
        const itemCount = items.reduce((sum, item) => sum + item.quantity, 0)

        set({
          items,
          subtotal,
          total: subtotal,
          itemCount,
        })
      },

      updateQuantity: (productId: string, quantity: number) => {
        if (quantity <= 0) {
          get().removeItem(productId)
          return
        }

        const items = get().items.map((item) =>
          item.product.id === productId ? { ...item, quantity } : item
        )
        const subtotal = items.reduce(
          (sum, item) => sum + item.product.price * item.quantity,
          0
        )
        const itemCount = items.reduce((sum, item) => sum + item.quantity, 0)

        set({
          items,
          subtotal,
          total: subtotal,
          itemCount,
        })
      },

      clearCart: () => {
        set({
          items: [],
          subtotal: 0,
          total: 0,
          itemCount: 0,
        })
      },
    }),
    {
      name: 'kimleng-cart',
      storage: createJSONStorage(() => localStorage),
    }
  )
)
