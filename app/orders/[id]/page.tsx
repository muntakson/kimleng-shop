import { notFound, redirect } from 'next/navigation'
import { createClient } from '@/lib/supabase/server'
import { Navbar } from '@/components/layout/Navbar'
import { Footer } from '@/components/layout/Footer'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { formatPrice, formatDate } from '@/lib/utils'
import { Package, CheckCircle, MapPin, CreditCard } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'

const statusColors = {
  pending: 'warning' as const,
  processing: 'default' as const,
  shipped: 'secondary' as const,
  delivered: 'success' as const,
  cancelled: 'destructive' as const,
}

export default async function OrderDetailPage({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>
  searchParams: Promise<{ success?: string }>
}) {
  const { id } = await params
  const search = await searchParams
  const supabase = await createClient()

  // Check authentication
  const { data: { user } } = await supabase.auth.getUser()

  if (!user) {
    redirect('/auth/login?redirect=/orders')
  }

  // Fetch order with items
  const { data: order, error } = await supabase
    .from('orders')
    .select('*')
    .eq('id', id)
    .eq('user_id', user.id)
    .single()

  if (error || !order) {
    notFound()
  }

  // Fetch order items
  const { data: items } = await supabase
    .from('order_items')
    .select('*')
    .eq('order_id', id)

  const shippingAddress = JSON.parse(order.shipping_address as string)
  const isSuccess = search.success === 'true'

  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-cream py-8">
        <div className="container mx-auto px-4">
          {/* Success Message */}
          {isSuccess && (
            <div className="bg-green-50 border border-green-200 rounded-lg p-6 mb-8 animate-slide-up">
              <div className="flex items-start gap-3">
                <CheckCircle className="h-6 w-6 text-green-600 flex-shrink-0 mt-1" />
                <div>
                  <h3 className="text-lg font-semibold text-green-900 mb-1">
                    Order placed successfully!
                  </h3>
                  <p className="text-green-700 mb-2">
                    Thank you for your order. We've sent a confirmation email to{' '}
                    <strong>{order.customer_email}</strong>
                  </p>
                  <p className="text-sm text-green-600">
                    Order #{order.order_number}
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* Back Link */}
          <Link
            href="/orders"
            className="inline-flex items-center text-brown hover:text-red-kimleng transition-colors mb-6"
          >
            ← Back to Orders
          </Link>

          {/* Order Header */}
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-8">
            <div>
              <h1 className="text-4xl font-serif font-bold text-brown mb-2">
                Order #{order.order_number}
              </h1>
              <p className="text-brown/70">
                Placed on {formatDate(order.created_at)}
              </p>
            </div>
            <Badge
              variant={statusColors[order.status as keyof typeof statusColors]}
              className="text-lg px-4 py-2"
            >
              {order.status.charAt(0).toUpperCase() + order.status.slice(1)}
            </Badge>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Order Items */}
            <div className="lg:col-span-2 space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Package className="h-5 w-5" />
                    Order Items
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {items?.map((item: any) => (
                      <div key={item.id} className="flex gap-4 pb-4 border-b border-brown/10 last:border-0">
                        <div className="relative h-20 w-20 flex-shrink-0 rounded-md overflow-hidden bg-cream">
                          {item.product_image_url ? (
                            <Image
                              src={item.product_image_url}
                              alt={item.product_name}
                              fill
                              className="object-cover"
                            />
                          ) : (
                            <div className="flex items-center justify-center h-full text-4xl">
                              🐟
                            </div>
                          )}
                        </div>
                        <div className="flex-1">
                          <h3 className="font-medium text-brown">
                            {item.product_name}
                          </h3>
                          <p className="text-sm text-brown/70">
                            {formatPrice(item.price)} × {item.quantity}
                          </p>
                        </div>
                        <div className="text-right">
                          <p className="font-bold text-brown">
                            {formatPrice(item.subtotal)}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Shipping Address */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <MapPin className="h-5 w-5" />
                    Shipping Address
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-brown">
                    <p className="font-medium">{shippingAddress.full_name}</p>
                    <p>{shippingAddress.address_line1}</p>
                    {shippingAddress.address_line2 && (
                      <p>{shippingAddress.address_line2}</p>
                    )}
                    <p>
                      {shippingAddress.city}
                      {shippingAddress.postal_code && `, ${shippingAddress.postal_code}`}
                    </p>
                    <p>{shippingAddress.country}</p>
                    {shippingAddress.phone && (
                      <p className="mt-2">Phone: {shippingAddress.phone}</p>
                    )}
                  </div>
                </CardContent>
              </Card>

              {/* Payment Info */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <CreditCard className="h-5 w-5" />
                    Payment Information
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-brown">Payment Method:</span>
                    <span className="font-medium text-brown">
                      {order.payment_method === 'cash_on_delivery'
                        ? 'Cash on Delivery'
                        : 'Credit Card'}
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-brown">Payment Status:</span>
                    <Badge
                      variant={
                        order.payment_status === 'paid'
                          ? 'success'
                          : order.payment_status === 'failed'
                          ? 'destructive'
                          : 'warning'
                      }
                    >
                      {order.payment_status.charAt(0).toUpperCase() +
                        order.payment_status.slice(1)}
                    </Badge>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Order Summary */}
            <div className="lg:col-span-1">
              <Card className="sticky top-24">
                <CardHeader>
                  <CardTitle>Order Summary</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div className="flex justify-between text-brown">
                      <span>Subtotal:</span>
                      <span className="font-medium">{formatPrice(order.subtotal)}</span>
                    </div>
                    <div className="flex justify-between text-brown">
                      <span>Shipping:</span>
                      <span className="font-medium">
                        {order.shipping_cost === 0 ? (
                          <span className="text-green-600">FREE</span>
                        ) : (
                          formatPrice(order.shipping_cost)
                        )}
                      </span>
                    </div>
                    <div className="flex justify-between text-brown">
                      <span>Tax:</span>
                      <span className="font-medium">{formatPrice(order.tax)}</span>
                    </div>
                    <div className="border-t border-brown/10 pt-3">
                      <div className="flex justify-between">
                        <span className="text-lg font-bold text-brown">Total:</span>
                        <span className="text-2xl font-bold text-brown">
                          {formatPrice(order.total)}
                        </span>
                      </div>
                    </div>
                  </div>

                  {order.tracking_number && (
                    <div className="mt-6 p-3 bg-cream rounded-md">
                      <p className="text-sm text-brown/70 mb-1">Tracking Number</p>
                      <p className="font-mono font-medium text-brown">
                        {order.tracking_number}
                      </p>
                    </div>
                  )}

                  {order.customer_notes && (
                    <div className="mt-4 p-3 bg-cream rounded-md">
                      <p className="text-sm text-brown/70 mb-1">Your Notes</p>
                      <p className="text-sm text-brown">{order.customer_notes}</p>
                    </div>
                  )}
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  )
}
