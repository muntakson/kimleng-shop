'use client'

import { useCart } from '@/hooks/useCart'
import { formatPrice } from '@/lib/utils'
import { X, Plus, Minus, ShoppingBag, Trash2 } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'
import { Button } from '@/components/ui/button'

interface CartDrawerProps {
  isOpen: boolean
  onClose: () => void
}

export function CartDrawer({ isOpen, onClose }: CartDrawerProps) {
  const { items, subtotal, itemCount, updateQuantity, removeItem } = useCart()

  return (
    <>
      {/* Overlay */}
      <div
        className={`fixed inset-0 bg-black/50 z-40 transition-opacity duration-300 ${
          isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'
        }`}
        onClick={onClose}
      />

      {/* Drawer */}
      <div
        className={`fixed right-0 top-0 h-full w-full max-w-md bg-white shadow-2xl z-50 transform transition-transform duration-300 ease-in-out ${
          isOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        <div className="flex flex-col h-full">
          {/* Header */}
          <div className="flex items-center justify-between p-4 border-b border-brown/10">
            <div className="flex items-center gap-2">
              <ShoppingBag className="h-5 w-5 text-brown" />
              <h2 className="text-xl font-serif font-bold text-brown">
                Shopping Cart
              </h2>
              {itemCount > 0 && (
                <span className="bg-red-kimleng text-white text-xs font-bold rounded-full h-5 w-5 flex items-center justify-center">
                  {itemCount}
                </span>
              )}
            </div>
            <button
              onClick={onClose}
              className="p-2 hover:bg-brown/5 rounded-full transition-colors"
            >
              <X className="h-5 w-5 text-brown" />
            </button>
          </div>

          {/* Cart Items */}
          <div className="flex-1 overflow-y-auto p-4">
            {items.length === 0 ? (
              <div className="flex flex-col items-center justify-center h-full text-center py-12">
                <ShoppingBag className="h-16 w-16 text-brown/20 mb-4" />
                <h3 className="text-lg font-semibold text-brown mb-2">
                  Your cart is empty
                </h3>
                <p className="text-brown/70 mb-6">
                  Add some delicious Khmer products to get started!
                </p>
                <Button onClick={onClose} asChild>
                  <Link href="/products">Browse Products</Link>
                </Button>
              </div>
            ) : (
              <div className="space-y-4">
                {items.map((item) => (
                  <div
                    key={item.product.id}
                    className="flex gap-4 p-3 bg-cream/50 rounded-lg animate-slide-up"
                  >
                    {/* Product Image */}
                    <div className="relative h-20 w-20 flex-shrink-0 rounded-md overflow-hidden bg-cream">
                      {item.product.image_url ? (
                        <Image
                          src={item.product.image_url}
                          alt={item.product.name}
                          fill
                          className="object-cover"
                        />
                      ) : (
                        <div className="flex items-center justify-center h-full text-4xl">
                          🐟
                        </div>
                      )}
                    </div>

                    {/* Product Details */}
                    <div className="flex-1 min-w-0">
                      <h3 className="font-medium text-brown truncate">
                        {item.product.name}
                      </h3>
                      <p className="text-sm text-brown/70">
                        {formatPrice(item.product.price)} each
                      </p>

                      {/* Quantity Controls */}
                      <div className="flex items-center gap-2 mt-2">
                        <button
                          onClick={() =>
                            updateQuantity(item.product.id, item.quantity - 1)
                          }
                          className="p-1 hover:bg-brown/10 rounded transition-colors"
                          disabled={item.quantity <= 1}
                        >
                          <Minus className="h-3 w-3 text-brown" />
                        </button>
                        <span className="text-sm font-medium text-brown w-8 text-center">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() =>
                            updateQuantity(item.product.id, item.quantity + 1)
                          }
                          className="p-1 hover:bg-brown/10 rounded transition-colors"
                          disabled={item.quantity >= item.product.stock}
                        >
                          <Plus className="h-3 w-3 text-brown" />
                        </button>
                      </div>
                    </div>

                    {/* Price & Remove */}
                    <div className="flex flex-col items-end justify-between">
                      <button
                        onClick={() => removeItem(item.product.id)}
                        className="p-1 hover:bg-red-50 rounded transition-colors"
                        title="Remove from cart"
                      >
                        <Trash2 className="h-4 w-4 text-red-600" />
                      </button>
                      <p className="font-bold text-brown">
                        {formatPrice(item.product.price * item.quantity)}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Footer */}
          {items.length > 0 && (
            <div className="border-t border-brown/10 p-4 space-y-4 bg-cream/30">
              {/* Subtotal */}
              <div className="flex items-center justify-between">
                <span className="text-lg font-medium text-brown">Subtotal:</span>
                <span className="text-2xl font-bold text-brown">
                  {formatPrice(subtotal)}
                </span>
              </div>

              {/* Buttons */}
              <div className="space-y-2">
                <Button asChild className="w-full" size="lg">
                  <Link href="/checkout" onClick={onClose}>
                    Proceed to Checkout
                  </Link>
                </Button>
                <Button
                  asChild
                  variant="outline"
                  className="w-full"
                  size="lg"
                  onClick={onClose}
                >
                  <Link href="/cart">View Cart</Link>
                </Button>
              </div>

              <p className="text-xs text-center text-brown/60">
                Shipping and taxes calculated at checkout
              </p>
            </div>
          )}
        </div>
      </div>
    </>
  )
}
