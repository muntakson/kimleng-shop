'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { useCart } from '@/hooks/useCart'
import { useAuth } from '@/hooks/useAuth'
import { createOrder } from '@/app/actions/create-order'
import { Navbar } from '@/components/layout/Navbar'
import { Footer } from '@/components/layout/Footer'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { formatPrice } from '@/lib/utils'
import { toast } from 'sonner'
import { Lock, CreditCard, Truck, ArrowLeft } from 'lucide-react'
import Link from 'next/link'
import Image from 'next/image'

export default function CheckoutPage() {
  const router = useRouter()
  const { items, subtotal, clearCart, itemCount } = useCart()
  const { user, profile } = useAuth()
  const [loading, setLoading] = useState(false)

  const shippingCost = subtotal >= 50 ? 0 : 5
  const tax = subtotal * 0.1
  const total = subtotal + shippingCost + tax

  const [formData, setFormData] = useState({
    // Customer Info
    customer_name: profile?.full_name || '',
    customer_email: user?.email || '',
    customer_phone: profile?.phone || '',

    // Shipping Address
    address_line1: '',
    address_line2: '',
    city: '',
    state: '',
    postal_code: '',
    country: 'Cambodia',

    // Payment
    payment_method: 'cash_on_delivery' as 'stripe' | 'cash_on_delivery',

    // Notes
    customer_notes: '',
  })

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (items.length === 0) {
      toast.error('Your cart is empty')
      return
    }

    setLoading(true)

    try {
      const result = await createOrder({
        items: items.map((item) => ({
          product_id: item.product.id,
          product_name: item.product.name,
          product_image_url: item.product.image_url,
          price: item.product.price,
          quantity: item.quantity,
        })),
        customer_name: formData.customer_name,
        customer_email: formData.customer_email,
        customer_phone: formData.customer_phone,
        shipping_address: {
          full_name: formData.customer_name,
          phone: formData.customer_phone,
          address_line1: formData.address_line1,
          address_line2: formData.address_line2,
          city: formData.city,
          state: formData.state,
          postal_code: formData.postal_code,
          country: formData.country,
        },
        payment_method: formData.payment_method,
        customer_notes: formData.customer_notes,
        subtotal,
        shipping_cost: shippingCost,
        tax,
        total,
      })

      if (!result.success) {
        throw new Error(result.error || 'Failed to create order')
      }

      // Clear cart
      clearCart()

      // Show success message
      toast.success('Order placed successfully!', {
        description: `Order #${result.order.order_number}`,
      })

      // Redirect to order confirmation or payment
      if (formData.payment_method === 'stripe' && result.clientSecret) {
        // Redirect to Stripe payment page
        router.push(`/checkout/payment?order_id=${result.order.id}&client_secret=${result.clientSecret}`)
      } else {
        // Redirect to order confirmation
        router.push(`/orders/${result.order.id}?success=true`)
      }
    } catch (error: any) {
      console.error('Checkout error:', error)
      toast.error(error.message || 'Failed to place order')
    } finally {
      setLoading(false)
    }
  }

  if (items.length === 0) {
    return (
      <>
        <Navbar />
        <main className="min-h-screen bg-cream py-16">
          <div className="container mx-auto px-4 text-center">
            <h1 className="text-3xl font-serif font-bold text-brown mb-4">
              Your cart is empty
            </h1>
            <p className="text-brown/70 mb-8">
              Add some products before checking out
            </p>
            <Button asChild size="lg">
              <Link href="/products">Browse Products</Link>
            </Button>
          </div>
        </main>
        <Footer />
      </>
    )
  }

  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-cream py-8">
        <div className="container mx-auto px-4">
          {/* Back to Cart */}
          <Link
            href="/cart"
            className="inline-flex items-center text-brown hover:text-red-kimleng transition-colors mb-6"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Cart
          </Link>

          <h1 className="text-4xl font-serif font-bold text-brown mb-8">
            Checkout
          </h1>

          <form onSubmit={handleSubmit}>
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {/* Checkout Form */}
              <div className="lg:col-span-2 space-y-6">
                {/* Customer Information */}
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <div className="w-8 h-8 rounded-full bg-red-kimleng text-white flex items-center justify-center font-bold">
                        1
                      </div>
                      Customer Information
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="customer_name">Full Name *</Label>
                        <Input
                          id="customer_name"
                          name="customer_name"
                          value={formData.customer_name}
                          onChange={handleChange}
                          required
                          placeholder="John Doe"
                        />
                      </div>
                      <div>
                        <Label htmlFor="customer_email">Email *</Label>
                        <Input
                          id="customer_email"
                          name="customer_email"
                          type="email"
                          value={formData.customer_email}
                          onChange={handleChange}
                          required
                          placeholder="john@example.com"
                        />
                      </div>
                    </div>
                    <div>
                      <Label htmlFor="customer_phone">Phone Number</Label>
                      <Input
                        id="customer_phone"
                        name="customer_phone"
                        type="tel"
                        value={formData.customer_phone}
                        onChange={handleChange}
                        placeholder="+855 12 345 678"
                      />
                    </div>
                  </CardContent>
                </Card>

                {/* Shipping Address */}
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <div className="w-8 h-8 rounded-full bg-red-kimleng text-white flex items-center justify-center font-bold">
                        2
                      </div>
                      <Truck className="w-5 h-5" />
                      Shipping Address
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div>
                      <Label htmlFor="address_line1">Street Address *</Label>
                      <Input
                        id="address_line1"
                        name="address_line1"
                        value={formData.address_line1}
                        onChange={handleChange}
                        required
                        placeholder="123 Main Street"
                      />
                    </div>
                    <div>
                      <Label htmlFor="address_line2">
                        Apartment, suite, etc. (optional)
                      </Label>
                      <Input
                        id="address_line2"
                        name="address_line2"
                        value={formData.address_line2}
                        onChange={handleChange}
                        placeholder="Apt 4B"
                      />
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="city">City *</Label>
                        <Input
                          id="city"
                          name="city"
                          value={formData.city}
                          onChange={handleChange}
                          required
                          placeholder="Phnom Penh"
                        />
                      </div>
                      <div>
                        <Label htmlFor="postal_code">Postal Code</Label>
                        <Input
                          id="postal_code"
                          name="postal_code"
                          value={formData.postal_code}
                          onChange={handleChange}
                          placeholder="12000"
                        />
                      </div>
                    </div>
                    <div>
                      <Label htmlFor="country">Country *</Label>
                      <Input
                        id="country"
                        name="country"
                        value={formData.country}
                        onChange={handleChange}
                        required
                        disabled
                      />
                    </div>
                  </CardContent>
                </Card>

                {/* Payment Method */}
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <div className="w-8 h-8 rounded-full bg-red-kimleng text-white flex items-center justify-center font-bold">
                        3
                      </div>
                      <CreditCard className="w-5 h-5" />
                      Payment Method
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="space-y-3">
                      <label className="flex items-center gap-3 p-4 border-2 border-brown/20 rounded-md cursor-pointer hover:border-red-kimleng transition-colors">
                        <input
                          type="radio"
                          name="payment_method"
                          value="cash_on_delivery"
                          checked={formData.payment_method === 'cash_on_delivery'}
                          onChange={handleChange}
                          className="text-red-kimleng focus:ring-red-kimleng"
                        />
                        <div>
                          <p className="font-medium text-brown">Cash on Delivery</p>
                          <p className="text-sm text-brown/70">
                            Pay when you receive your order
                          </p>
                        </div>
                      </label>

                      <label className="flex items-center gap-3 p-4 border-2 border-brown/20 rounded-md cursor-pointer hover:border-red-kimleng transition-colors">
                        <input
                          type="radio"
                          name="payment_method"
                          value="stripe"
                          checked={formData.payment_method === 'stripe'}
                          onChange={handleChange}
                          className="text-red-kimleng focus:ring-red-kimleng"
                        />
                        <div className="flex-1">
                          <p className="font-medium text-brown">Credit / Debit Card</p>
                          <p className="text-sm text-brown/70">
                            Secure payment with Stripe
                          </p>
                        </div>
                        <div className="flex gap-1">
                          <CreditCard className="w-6 h-6 text-brown/40" />
                        </div>
                      </label>
                    </div>
                  </CardContent>
                </Card>

                {/* Order Notes */}
                <Card>
                  <CardHeader>
                    <CardTitle>Order Notes (Optional)</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <Textarea
                      name="customer_notes"
                      value={formData.customer_notes}
                      onChange={handleChange}
                      placeholder="Special instructions for delivery..."
                      rows={4}
                    />
                  </CardContent>
                </Card>
              </div>

              {/* Order Summary */}
              <div className="lg:col-span-1">
                <div className="bg-white rounded-lg shadow-md p-6 sticky top-24">
                  <h2 className="text-2xl font-serif font-bold text-brown mb-6">
                    Order Summary
                  </h2>

                  {/* Order Items */}
                  <div className="space-y-3 mb-6 max-h-64 overflow-y-auto">
                    {items.map((item) => (
                      <div key={item.product.id} className="flex gap-3">
                        <div className="relative h-16 w-16 flex-shrink-0 rounded-md overflow-hidden bg-cream">
                          {item.product.image_url ? (
                            <Image
                              src={item.product.image_url}
                              alt={item.product.name}
                              fill
                              className="object-cover"
                            />
                          ) : (
                            <div className="flex items-center justify-center h-full text-3xl">
                              🐟
                            </div>
                          )}
                          <div className="absolute -top-1 -right-1 bg-red-kimleng text-white text-xs w-5 h-5 rounded-full flex items-center justify-center font-bold">
                            {item.quantity}
                          </div>
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="font-medium text-brown text-sm truncate">
                            {item.product.name}
                          </p>
                          <p className="text-sm text-brown/70">
                            {formatPrice(item.product.price)} × {item.quantity}
                          </p>
                        </div>
                        <p className="font-medium text-brown">
                          {formatPrice(item.product.price * item.quantity)}
                        </p>
                      </div>
                    ))}
                  </div>

                  {/* Totals */}
                  <div className="space-y-3 border-t border-brown/10 pt-4">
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
                    <div className="flex justify-between text-brown">
                      <span>Tax (10%):</span>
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

                  {/* Place Order Button */}
                  <Button
                    type="submit"
                    size="lg"
                    className="w-full mt-6"
                    disabled={loading}
                  >
                    {loading ? (
                      <>
                        <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2" />
                        Processing...
                      </>
                    ) : (
                      <>
                        <Lock className="w-4 h-4 mr-2" />
                        Place Order
                      </>
                    )}
                  </Button>

                  <p className="text-xs text-center text-brown/60 mt-4">
                    Your payment information is secure and encrypted
                  </p>
                </div>
              </div>
            </div>
          </form>
        </div>
      </main>
      <Footer />
    </>
  )
}
