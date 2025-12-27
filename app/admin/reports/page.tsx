'use client'

import { useState } from 'react'
import { useQuery } from '@tanstack/react-query'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { formatPrice, formatDate } from '@/lib/utils'
import {
  BarChart3,
  TrendingUp,
  DollarSign,
  ShoppingCart,
  Download,
  Calendar,
} from 'lucide-react'
import { createClient } from '@/lib/supabase/client'

type Period = 'daily' | 'weekly' | 'monthly' | 'yearly'

export default function ReportsPage() {
  const [period, setPeriod] = useState<Period>('monthly')
  const supabase = createClient()

  // Fetch orders for analysis
  const { data: orders, isLoading } = useQuery({
    queryKey: ['admin', 'reports', period],
    queryFn: async () => {
      const { data, error } = await supabase
        .from('orders')
        .select('*')
        .order('created_at', { ascending: false })

      if (error) throw error
      return data
    },
  })

  // Calculate statistics
  const calculateStats = () => {
    if (!orders) return null

    const now = new Date()
    const periodOrders = orders.filter((order) => {
      const orderDate = new Date(order.created_at)
      const diffDays = Math.floor(
        (now.getTime() - orderDate.getTime()) / (1000 * 60 * 60 * 24)
      )

      switch (period) {
        case 'daily':
          return diffDays === 0
        case 'weekly':
          return diffDays <= 7
        case 'monthly':
          return diffDays <= 30
        case 'yearly':
          return diffDays <= 365
        default:
          return true
      }
    })

    const totalRevenue = periodOrders.reduce(
      (sum, order) => sum + Number(order.total),
      0
    )
    const totalOrders = periodOrders.length
    const avgOrderValue = totalOrders > 0 ? totalRevenue / totalOrders : 0

    // Group by status
    const statusBreakdown = periodOrders.reduce((acc, order) => {
      acc[order.status] = (acc[order.status] || 0) + 1
      return acc
    }, {} as Record<string, number>)

    // Group by payment method
    const paymentMethods = periodOrders.reduce((acc, order) => {
      acc[order.payment_method] = (acc[order.payment_method] || 0) + 1
      return acc
    }, {} as Record<string, number>)

    return {
      totalRevenue,
      totalOrders,
      avgOrderValue,
      statusBreakdown,
      paymentMethods,
    }
  }

  const stats = calculateStats()

  const handleExportCSV = () => {
    if (!orders) return

    const csv = [
      ['Order Number', 'Date', 'Customer', 'Total', 'Status', 'Payment Method'].join(','),
      ...orders.map((order) =>
        [
          order.order_number,
          formatDate(order.created_at),
          order.customer_name,
          order.total,
          order.status,
          order.payment_method,
        ].join(',')
      ),
    ].join('\n')

    const blob = new Blob([csv], { type: 'text/csv' })
    const url = window.URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `orders-${period}-${new Date().toISOString().split('T')[0]}.csv`
    a.click()
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-serif font-bold text-brown">Sales Reports</h1>
          <p className="text-brown/70 mt-1">Analytics and insights</p>
        </div>
        <Button onClick={handleExportCSV} variant="outline">
          <Download className="mr-2 h-4 w-4" />
          Export CSV
        </Button>
      </div>

      {/* Period Selector */}
      <Card>
        <CardContent className="pt-6">
          <div className="flex items-center gap-2">
            <Calendar className="h-4 w-4 text-brown/40" />
            <span className="text-sm font-medium text-brown">Period:</span>
            <div className="flex gap-2">
              {(['daily', 'weekly', 'monthly', 'yearly'] as Period[]).map((p) => (
                <Button
                  key={p}
                  variant={period === p ? 'default' : 'outline'}
                  size="sm"
                  onClick={() => setPeriod(p)}
                >
                  {p.charAt(0).toUpperCase() + p.slice(1)}
                </Button>
              ))}
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Stats Cards */}
      {isLoading ? (
        <div className="text-center py-8">Loading...</div>
      ) : stats ? (
        <>
          <div className="grid gap-4 md:grid-cols-3">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Total Revenue</CardTitle>
                <DollarSign className="h-4 w-4 text-brown/70" />
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold text-brown">
                  {formatPrice(stats.totalRevenue)}
                </div>
                <p className="text-xs text-brown/70 mt-1">
                  {period.charAt(0).toUpperCase() + period.slice(1)} period
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Total Orders</CardTitle>
                <ShoppingCart className="h-4 w-4 text-brown/70" />
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold text-brown">
                  {stats.totalOrders}
                </div>
                <p className="text-xs text-brown/70 mt-1">
                  {period.charAt(0).toUpperCase() + period.slice(1)} period
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Avg Order Value</CardTitle>
                <TrendingUp className="h-4 w-4 text-brown/70" />
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold text-brown">
                  {formatPrice(stats.avgOrderValue)}
                </div>
                <p className="text-xs text-brown/70 mt-1">
                  Per order
                </p>
              </CardContent>
            </Card>
          </div>

          {/* Breakdown Charts */}
          <div className="grid gap-4 md:grid-cols-2">
            {/* Order Status Breakdown */}
            <Card>
              <CardHeader>
                <CardTitle>Order Status Breakdown</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {Object.entries(stats.statusBreakdown).map(([status, count]) => (
                    <div key={status} className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <div
                          className={`w-3 h-3 rounded-full ${
                            status === 'pending'
                              ? 'bg-yellow-500'
                              : status === 'processing'
                              ? 'bg-blue-500'
                              : status === 'shipped'
                              ? 'bg-purple-500'
                              : status === 'delivered'
                              ? 'bg-green-500'
                              : 'bg-red-500'
                          }`}
                        />
                        <span className="text-sm capitalize">{status}</span>
                      </div>
                      <div className="flex items-center gap-3">
                        <div className="w-32 bg-cream rounded-full h-2">
                          <div
                            className={`h-2 rounded-full ${
                              status === 'pending'
                                ? 'bg-yellow-500'
                                : status === 'processing'
                                ? 'bg-blue-500'
                                : status === 'shipped'
                                ? 'bg-purple-500'
                                : status === 'delivered'
                                ? 'bg-green-500'
                                : 'bg-red-500'
                            }`}
                            style={{
                              width: `${(count / stats.totalOrders) * 100}%`,
                            }}
                          />
                        </div>
                        <span className="text-sm font-medium w-12 text-right">
                          {count}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Payment Methods */}
            <Card>
              <CardHeader>
                <CardTitle>Payment Methods</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {Object.entries(stats.paymentMethods).map(([method, count]) => (
                    <div key={method} className="flex items-center justify-between">
                      <span className="text-sm">
                        {method.replace('_', ' ').toUpperCase()}
                      </span>
                      <div className="flex items-center gap-3">
                        <div className="w-32 bg-cream rounded-full h-2">
                          <div
                            className="bg-gold h-2 rounded-full"
                            style={{
                              width: `${(count / stats.totalOrders) * 100}%`,
                            }}
                          />
                        </div>
                        <span className="text-sm font-medium w-12 text-right">
                          {count}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </>
      ) : (
        <div className="text-center py-12">
          <BarChart3 className="mx-auto h-12 w-12 text-brown/40 mb-4" />
          <p className="text-brown/70">No data available</p>
        </div>
      )}
    </div>
  )
}
