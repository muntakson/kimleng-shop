import { createClient } from '@/lib/supabase/server'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { formatPrice, formatDate } from '@/lib/utils'
import {
  DollarSign,
  ShoppingCart,
  Package,
  Users,
  TrendingUp,
  TrendingDown,
} from 'lucide-react'
import Link from 'next/link'

export default async function AdminDashboardPage() {
  const supabase = await createClient()

  // Get statistics
  const [
    { count: totalProducts },
    { count: totalOrders },
    { count: totalCustomers },
    { data: recentOrders },
    { data: pendingOrders },
  ] = await Promise.all([
    supabase.from('products').select('*', { count: 'exact', head: true }),
    supabase.from('orders').select('*', { count: 'exact', head: true }),
    supabase.from('customers').select('*', { count: 'exact', head: true }),
    supabase.from('orders').select('*').order('created_at', { ascending: false }).limit(5),
    supabase.from('orders').select('*').eq('status', 'pending').limit(10),
  ])

  // Calculate total revenue
  const { data: orders } = await supabase.from('orders').select('total')
  const totalRevenue = orders?.reduce((sum, order) => sum + Number(order.total), 0) || 0

  // Calculate today's revenue
  const today = new Date().toISOString().split('T')[0]
  const { data: todayOrders } = await supabase
    .from('orders')
    .select('total')
    .gte('created_at', today)
  const todayRevenue = todayOrders?.reduce((sum, order) => sum + Number(order.total), 0) || 0

  const stats = [
    {
      title: 'Total Revenue',
      value: formatPrice(totalRevenue),
      icon: DollarSign,
      change: '+12.5%',
      changeType: 'positive' as const,
      description: `${formatPrice(todayRevenue)} today`,
    },
    {
      title: 'Total Orders',
      value: totalOrders || 0,
      icon: ShoppingCart,
      change: '+8.2%',
      changeType: 'positive' as const,
      description: `${pendingOrders?.length || 0} pending`,
    },
    {
      title: 'Products',
      value: totalProducts || 0,
      icon: Package,
      change: '+3',
      changeType: 'positive' as const,
      description: 'Active products',
    },
    {
      title: 'Customers',
      value: totalCustomers || 0,
      icon: Users,
      change: '+15%',
      changeType: 'positive' as const,
      description: 'Total customers',
    },
  ]

  return (
    <div className="space-y-6">
      {/* Stats Grid */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => {
          const Icon = stat.icon
          return (
            <Card key={stat.title}>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">
                  {stat.title}
                </CardTitle>
                <Icon className="h-4 w-4 text-brown/70" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-brown">
                  {stat.value}
                </div>
                <div className="flex items-center gap-2 text-xs text-brown/70 mt-1">
                  {stat.changeType === 'positive' ? (
                    <TrendingUp className="h-3 w-3 text-green-600" />
                  ) : (
                    <TrendingDown className="h-3 w-3 text-red-600" />
                  )}
                  <span className={stat.changeType === 'positive' ? 'text-green-600' : 'text-red-600'}>
                    {stat.change}
                  </span>
                  <span className="text-brown/50">from last month</span>
                </div>
                <p className="text-xs text-brown/60 mt-1">
                  {stat.description}
                </p>
              </CardContent>
            </Card>
          )
        })}
      </div>

      {/* Quick Actions */}
      <div className="grid gap-4 md:grid-cols-3">
        <Link href="/admin/products?action=new">
          <Card className="hover:shadow-lg transition-shadow cursor-pointer">
            <CardHeader>
              <CardTitle className="text-lg">Add New Product</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-brown/70">
                Create a new product listing
              </p>
            </CardContent>
          </Card>
        </Link>

        <Link href="/admin/orders?status=pending">
          <Card className="hover:shadow-lg transition-shadow cursor-pointer">
            <CardHeader>
              <CardTitle className="text-lg">View Pending Orders</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-brown/70">
                {pendingOrders?.length || 0} orders awaiting processing
              </p>
            </CardContent>
          </Card>
        </Link>

        <Link href="/admin/reports">
          <Card className="hover:shadow-lg transition-shadow cursor-pointer">
            <CardHeader>
              <CardTitle className="text-lg">View Reports</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-brown/70">
                Sales analytics and insights
              </p>
            </CardContent>
          </Card>
        </Link>
      </div>

      {/* Recent Orders */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle>Recent Orders</CardTitle>
            <Link
              href="/admin/orders"
              className="text-sm text-red-kimleng hover:underline"
            >
              View all
            </Link>
          </div>
        </CardHeader>
        <CardContent>
          {recentOrders && recentOrders.length > 0 ? (
            <div className="space-y-4">
              {recentOrders.map((order: any) => (
                <div
                  key={order.id}
                  className="flex items-center justify-between border-b border-brown/10 pb-4 last:border-0"
                >
                  <div>
                    <p className="font-medium text-brown">
                      {order.order_number}
                    </p>
                    <p className="text-sm text-brown/70">
                      {order.customer_name} • {formatDate(order.created_at)}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="font-bold text-brown">
                      {formatPrice(order.total)}
                    </p>
                    <p className="text-sm">
                      <span
                        className={`inline-block rounded-full px-2 py-0.5 text-xs font-medium ${
                          order.status === 'pending'
                            ? 'bg-yellow-100 text-yellow-800'
                            : order.status === 'processing'
                            ? 'bg-blue-100 text-blue-800'
                            : order.status === 'shipped'
                            ? 'bg-purple-100 text-purple-800'
                            : order.status === 'delivered'
                            ? 'bg-green-100 text-green-800'
                            : 'bg-red-100 text-red-800'
                        }`}
                      >
                        {order.status}
                      </span>
                    </p>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-center text-brown/70 py-8">No orders yet</p>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
