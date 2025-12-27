'use client'

import { useState } from 'react'
import { ShoppingCart } from 'lucide-react'
import { useCart } from '@/hooks/useCart'
import { CartDrawer } from '@/components/cart/CartDrawer'

export function CartButton() {
  const [isDrawerOpen, setIsDrawerOpen] = useState(false)
  const { itemCount } = useCart()

  return (
    <>
      <button
        onClick={() => setIsDrawerOpen(true)}
        className="relative text-brown hover:text-red-kimleng transition-colors p-2"
      >
        <ShoppingCart className="w-6 h-6" />
        {itemCount > 0 && (
          <span className="absolute -top-1 -right-1 bg-red-kimleng text-white text-xs w-5 h-5 rounded-full flex items-center justify-center font-bold animate-scale-in">
            {itemCount}
          </span>
        )}
      </button>

      <CartDrawer isOpen={isDrawerOpen} onClose={() => setIsDrawerOpen(false)} />
    </>
  )
}
