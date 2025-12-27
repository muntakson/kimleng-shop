'use client'

import { useCart } from '@/hooks/useCart'
import { formatPrice } from '@/lib/utils'
import { Navbar } from '@/components/layout/Navbar'
import { Footer } from '@/components/layout/Footer'
import { Button } from '@/components/ui/button'
import { Plus, Minus, Trash2, ShoppingBag, ArrowRight } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'

export default function CartPage() {
  const { items, subtotal, updateQuantity, removeItem, itemCount } = useCart()

  const shippingCost = subtotal >= 50 ? 0 : 5
  const tax = subtotal * 0.1 // 10% tax
  const total = subtotal + shippingCost + tax

  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-cream py-8">
        <div className="container mx-auto px-4">
          <div className="mb-8">
            <h1 className="text-4xl font-serif font-bold text-brown mb-2">
              Shopping Cart
            </h1>
            <p className="text-brown/70">
              {itemCount} {itemCount === 1 ? 'item' : 'items'} in your cart
            </p>
          </div>

          {items.length === 0 ? (
            <div className="bg-white rounded-lg shadow-md p-12 text-center">
              <ShoppingBag className="h-20 w-20 text-brown/20 mx-auto mb-4" />
              <h2 className="text-2xl font-serif font-bold text-brown mb-2">
                Your cart is empty
              </h2>
              <p className="text-brown/70 mb-6">
                Add some delicious Khmer products to get started!
              </p>
              <Button asChild size="lg">
                <Link href="/products">
                  Browse Products
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {/* Cart Items */}
              <div className="lg:col-span-2 space-y-4">
                {items.map((item) => (
                  <div
                    key={item.product.id}
                    className="bg-white rounded-lg shadow-md p-6 animate-slide-up"
                  >
                    <div className="flex gap-6">
                      {/* Product Image */}
                      <div className="relative h-32 w-32 flex-shrink-0 rounded-md overflow-hidden bg-cream">
                        {item.product.image_url ? (
                          <Image
                            src={item.product.image_url}
                            alt={item.product.name}
                            fill
                            className="object-cover"
                          />
                        ) : (
                          <div className="flex items-center justify-center h-full text-6xl">
                            🐟
                          </div>
                        )}
                      </div>

                      {/* Product Details */}
                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between mb-2">
                          <div>
                            <h3 className="text-lg font-serif font-bold text-brown">
                              {item.product.name}
                            </h3>
                            <p className="text-brown/70">{item.product.category}</p>
                          </div>
                          <button
                            onClick={() => removeItem(item.product.id)}
                            className="p-2 hover:bg-red-50 rounded-full transition-colors"
                            title="Remove from cart"
                          >
                            <Trash2 className="h-5 w-5 text-red-600" />
                          </button>
                        </div>

                        <p className="text-brown/70 mb-4">
                          {formatPrice(item.product.price)} each
                        </p>

                        <div className="flex items-center justify-between">
                          {/* Quantity Controls */}
                          <div className="flex items-center gap-3">
                            <button
                              onClick={() =>
                                updateQuantity(item.product.id, item.quantity - 1)
                              }
                              className="p-2 border border-brown/20 rounded-md hover:bg-brown/5 transition-colors"
                              disabled={item.quantity <= 1}
                            >
                              <Minus className="h-4 w-4 text-brown" />
                            </button>
                            <span className="text-lg font-medium text-brown w-12 text-center">
                              {item.quantity}
                            </span>
                            <button
                              onClick={() =>
                                updateQuantity(item.product.id, item.quantity + 1)
                              }
                              className="p-2 border border-brown/20 rounded-md hover:bg-brown/5 transition-colors"
                              disabled={item.quantity >= item.product.stock}
                            >
                              <Plus className="h-4 w-4 text-brown" />
                            </button>
                          </div>

                          {/* Item Total */}
                          <p className="text-xl font-bold text-brown">
                            {formatPrice(item.product.price * item.quantity)}
                          </p>
                        </div>

                        {/* Stock Warning */}
                        {item.quantity >= item.product.stock && (
                          <p className="text-sm text-red-600 mt-2">
                            Maximum stock reached
                          </p>
                        )}
                      </div>
                    </div>
                  </div>
                ))}

                {/* Continue Shopping */}
                <Button asChild variant="outline" size="lg" className="w-full">
                  <Link href="/products">
                    Continue Shopping
                  </Link>
                </Button>
              </div>

              {/* Order Summary */}
              <div className="lg:col-span-1">
                <div className="bg-white rounded-lg shadow-md p-6 sticky top-24">
                  <h2 className="text-2xl font-serif font-bold text-brown mb-6">
                    Order Summary
                  </h2>

                  <div className="space-y-3 mb-6">
                    <div className="flex justify-between text-brown">
                      <span>Subtotal ({itemCount} items):</span>
                      <span className="font-medium">{formatPrice(subtotal)}</span>
                    </div>
                    <div className="flex justify-between text-brown">
                      <span>Shipping:</span>
                      <span className="font-medium">
                        {shippingCost === 0 ? (
                          <span className="text-green-600">FREE</span>
                        ) : (
                          formatPrice(shippingCost)
                        )}
                      </span>
                    </div>
                    {subtotal < 50 && subtotal > 0 && (
                      <p className="text-xs text-brown/60">
                        Add {formatPrice(50 - subtotal)} more for FREE shipping!
                      </p>
                    )}
                    <div className="flex justify-between text-brown">
                      <span>Estimated Tax:</span>
                      <span className="font-medium">{formatPrice(tax)}</span>
                    </div>
                    <div className="border-t border-brown/10 pt-3">
                      <div className="flex justify-between">
                        <span className="text-lg font-bold text-brown">Total:</span>
                        <span className="text-2xl font-bold text-brown">
                          {formatPrice(total)}
                        </span>
                      </div>
                    </div>
                  </div>

                  <Button asChild size="lg" className="w-full mb-3">
                    <Link href="/checkout">
                      Proceed to Checkout
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </Link>
                  </Button>

                  <p className="text-xs text-center text-brown/60">
                    Secure checkout powered by Stripe
                  </p>

                  {/* Trust Badges */}
                  <div className="mt-6 pt-6 border-t border-brown/10">
                    <div className="grid grid-cols-2 gap-4 text-center">
                      <div>
                        <div className="text-2xl mb-1">🔒</div>
                        <p className="text-xs text-brown/70">Secure Payment</p>
                      </div>
                      <div>
                        <div className="text-2xl mb-1">🚚</div>
                        <p className="text-xs text-brown/70">Fast Delivery</p>
                      </div>
                      <div>
                        <div className="text-2xl mb-1">💯</div>
                        <p className="text-xs text-brown/70">Quality Guaranteed</p>
                      </div>
                      <div>
                        <div className="text-2xl mb-1">📞</div>
                        <p className="text-xs text-brown/70">24/7 Support</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </main>
      <Footer />
    </>
  )
}
