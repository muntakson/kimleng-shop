'use client'

import { useState } from 'react'
import { useCart } from '@/hooks/useCart'
import { toast } from 'sonner'
import type { Product } from '@/types'
import { ShoppingCart, Minus, Plus } from 'lucide-react'

interface AddToCartButtonProps {
  product: Product
}

export function AddToCartButton({ product }: AddToCartButtonProps) {
  const { addItem } = useCart()
  const [quantity, setQuantity] = useState(1)

  const handleAddToCart = () => {
    if (product.stock === 0) {
      toast.error('This product is out of stock')
      return
    }

    if (quantity > product.stock) {
      toast.error(`Only ${product.stock} items available`)
      return
    }

    addItem(product, quantity)
    toast.success(`${product.name} added to cart!`)
  }

  if (product.stock === 0) {
    return (
      <button
        disabled
        className="w-full bg-gray-300 text-gray-500 py-4 px-6 rounded-md cursor-not-allowed text-lg font-medium"
      >
        Out of Stock
      </button>
    )
  }

  return (
    <div className="space-y-4">
      {/* Quantity Selector */}
      <div className="flex items-center gap-4">
        <span className="text-brown font-medium">Quantity:</span>
        <div className="flex items-center border border-brown/20 rounded-md">
          <button
            onClick={() => setQuantity((q) => Math.max(1, q - 1))}
            className="px-3 py-2 hover:bg-brown/5 transition-colors"
          >
            <Minus className="w-4 h-4 text-brown" />
          </button>
          <input
            type="number"
            min="1"
            max={product.stock}
            value={quantity}
            onChange={(e) => {
              const val = parseInt(e.target.value) || 1
              setQuantity(Math.min(product.stock, Math.max(1, val)))
            }}
            className="w-16 text-center py-2 focus:outline-none text-brown font-medium"
          />
          <button
            onClick={() => setQuantity((q) => Math.min(product.stock, q + 1))}
            className="px-3 py-2 hover:bg-brown/5 transition-colors"
          >
            <Plus className="w-4 h-4 text-brown" />
          </button>
        </div>
      </div>

      {/* Add to Cart Button */}
      <button
        onClick={handleAddToCart}
        className="w-full bg-red-kimleng text-white py-4 px-6 rounded-md hover:bg-red-dark transition-all text-lg font-medium flex items-center justify-center gap-3 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
      >
        <ShoppingCart className="w-5 h-5" />
        Add to Cart
      </button>
    </div>
  )
}
