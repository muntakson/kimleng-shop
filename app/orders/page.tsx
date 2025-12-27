'use client'

import { useQuery } from '@tanstack/react-query'
import { useAuth } from '@/hooks/useAuth'
import { Navbar } from '@/components/layout/Navbar'
import { Footer } from '@/components/layout/Footer'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { formatPrice, formatDate } from '@/lib/utils'
import { Package, Loader2 } from 'lucide-react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { useEffect } from 'react'
import { toast } from 'sonner'
import { useRealtimeOrders } from '@/hooks/useRealtimeOrders'

const statusColors = {
  pending: 'warning' as const,
  processing: 'default' as const,
  shipped: 'secondary' as const,
  delivered: 'success' as const,
  cancelled: 'destructive' as const,
}

const statusLabels = {
  pending: 'Pending',
  processing: 'Processing',
  shipped: 'Shipped',
  delivered: 'Delivered',
  cancelled: 'Cancelled',
}

export default function OrdersPage() {
  const router = useRouter()
  const { user, isLoading: authLoading } = useAuth()

  // Enable realtime order updates
  useRealtimeOrders(user?.id)

  // Redirect if not authenticated
  useEffect(() => {
    if (!authLoading && !user) {
      router.push('/auth/login?redirect=/orders')
    }
  }, [user, authLoading, router])

  const { data: orders, isLoading, error } = useQuery({
    queryKey: ['my-orders'],
    queryFn: async () => {
      const response = await fetch('/api/orders')
      if (!response.ok) {
        if (response.status === 401) {
          throw new Error('Please login to view orders')
        }
        throw new Error('Failed to fetch orders')
      }
      return response.json()
    },
    enabled: !!user,
    retry: 2,
    onError: (error: any) => {
      toast.error('Failed to load orders', {
        description: error.message || 'Please try again later',
      })
    },
  })

  if (authLoading || !user) {
    return (
      <>
        <Navbar />
        <main className="min-h-screen bg-cream py-16">
          <div className="container mx-auto px-4 text-center">
            <Loader2 className="h-12 w-12 animate-spin text-brown/40 mx-auto mb-4" />
            <p className="text-brown/70">Loading...</p>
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
          <div className="mb-8">
            <h1 className="text-4xl font-serif font-bold text-brown mb-2">
              My Orders
            </h1>
            <p className="text-brown/70">
              View and track your order history
            </p>
          </div>

          {isLoading ? (
            <div className="text-center py-12">
              <Loader2 className="h-12 w-12 animate-spin text-brown/40 mx-auto mb-4" />
              <p className="text-brown/70">Loading orders...</p>
            </div>
          ) : error ? (
            <Card>
              <CardContent className="py-12 text-center">
                <div className="text-6xl mb-4">⚠️</div>
                <h2 className="text-2xl font-serif font-bold text-brown mb-2">
                  Failed to load orders
                </h2>
                <p className="text-brown/70 mb-6">
                  There was an error loading your orders. Please try again.
                </p>
                <button
                  onClick={() => window.location.reload()}
                  className="bg-red-kimleng text-white px-6 py-3 rounded-md hover:bg-red-dark transition-colors font-medium"
                >
                  Reload Page
                </button>
              </CardContent>
            </Card>
          ) : orders?.data && orders.data.length > 0 ? (
            <div className="space-y-4">
              {orders.data.map((order: any) => (
                <Card key={order.id} className="hover:shadow-lg transition-shadow">
                  <CardHeader>
                    <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                      <div>
                        <CardTitle className="flex items-center gap-2">
                          <Package className="h-5 w-5 text-brown" />
                          Order {order.order_number}
                        </CardTitle>
                        <p className="text-sm text-brown/70 mt-1">
                          Placed on {formatDate(order.created_at)}
                        </p>
                      </div>
                      <div className="flex flex-wrap items-center gap-2">
                        <Badge variant={statusColors[order.status as keyof typeof statusColors]}>
                          {statusLabels[order.status as keyof typeof statusLabels]}
                        </Badge>
                        {order.payment_status === 'paid' && (
                          <Badge variant="success">Paid</Badge>
                        )}
                        {order.payment_status === 'pending' && (
                          <Badge variant="warning">Payment Pending</Badge>
                        )}
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      <div>
                        <p className="text-sm text-brown/70 mb-1">Total Amount</p>
                        <p className="text-xl font-bold text-brown">
                          {formatPrice(order.total)}
                        </p>
                      </div>
                      <div>
                        <p className="text-sm text-brown/70 mb-1">Payment Method</p>
                        <p className="font-medium text-brown">
                          {order.payment_method === 'cash_on_delivery'
                            ? 'Cash on Delivery'
                            : 'Credit Card'}
                        </p>
                      </div>
                      <div>
                        <p className="text-sm text-brown/70 mb-1">Shipping To</p>
                        <p className="font-medium text-brown">
                          {JSON.parse(order.shipping_address).city}
                        </p>
                      </div>
                    </div>

                    {order.tracking_number && (
                      <div className="mt-4 p-3 bg-cream rounded-md">
                        <p className="text-sm text-brown/70 mb-1">Tracking Number</p>
                        <p className="font-mono font-medium text-brown">
                          {order.tracking_number}
                        </p>
                      </div>
                    )}

                    {order.customer_notes && (
                      <div className="mt-4 p-3 bg-cream rounded-md">
                        <p className="text-sm text-brown/70 mb-1">Your Notes</p>
                        <p className="text-brown">{order.customer_notes}</p>
                      </div>
                    )}

                    <div className="mt-4 flex gap-2">
                      <Link
                        href={`/orders/${order.id}`}
                        className="text-sm text-red-kimleng hover:underline font-medium"
                      >
                        View Details →
                      </Link>
                      {order.status === 'pending' && order.payment_status === 'pending' && (
                        <Link
                          href={`/checkout?order_id=${order.id}`}
                          className="text-sm text-brown hover:underline font-medium"
                        >
                          Complete Payment
                        </Link>
                      )}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          ) : (
            <Card>
              <CardContent className="py-12 text-center">
                <Package className="h-16 w-16 text-brown/20 mx-auto mb-4" />
                <h2 className="text-2xl font-serif font-bold text-brown mb-2">
                  No orders yet
                </h2>
                <p className="text-brown/70 mb-6">
                  Start shopping to see your orders here
                </p>
                <Link
                  href="/products"
                  className="inline-block bg-red-kimleng text-white px-6 py-3 rounded-md hover:bg-red-dark transition-colors font-medium"
                >
                  Browse Products
                </Link>
              </CardContent>
            </Card>
          )}
        </div>
      </main>
      <Footer />
    </>
  )
}
