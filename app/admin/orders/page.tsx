'use client'

import { useState } from 'react'
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import { Badge } from '@/components/ui/badge'
import { formatPrice, formatDate } from '@/lib/utils'
import { toast } from 'sonner'
import { Eye, Printer, Filter } from 'lucide-react'
import { OrderDetailDialog } from '@/components/admin/OrderDetailDialog'
import type { Order } from '@/types'

const statusColors = {
  pending: { bg: 'bg-yellow-100', text: 'text-yellow-800', badge: 'warning' as const },
  processing: { bg: 'bg-blue-100', text: 'text-blue-800', badge: 'default' as const },
  shipped: { bg: 'bg-purple-100', text: 'text-purple-800', badge: 'secondary' as const },
  delivered: { bg: 'bg-green-100', text: 'text-green-800', badge: 'success' as const },
  cancelled: { bg: 'bg-red-100', text: 'text-red-800', badge: 'destructive' as const },
}

export default function OrdersPage() {
  const queryClient = useQueryClient()
  const [statusFilter, setStatusFilter] = useState<string>('')
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null)
  const [dialogOpen, setDialogOpen] = useState(false)

  // Fetch orders
  const { data, isLoading } = useQuery({
    queryKey: ['admin', 'orders', statusFilter],
    queryFn: async () => {
      const params = new URLSearchParams()
      if (statusFilter) params.set('status', statusFilter)

      const response = await fetch(`/api/orders?${params}`)
      if (!response.ok) throw new Error('Failed to fetch orders')
      return response.json()
    },
  })

  const handleViewOrder = async (order: Order) => {
    // Fetch full order details with items
    const response = await fetch(`/api/orders/${order.id}`)
    if (response.ok) {
      const fullOrder = await response.json()
      setSelectedOrder(fullOrder.data)
      setDialogOpen(true)
    }
  }

  const handlePrint = (order: Order) => {
    // Open print dialog
    const printWindow = window.open('', '_blank')
    if (!printWindow) return

    printWindow.document.write(`
      <!DOCTYPE html>
      <html>
        <head>
          <title>Delivery Order - ${order.order_number}</title>
          <style>
            body {
              font-family: Arial, sans-serif;
              padding: 20px;
              max-width: 800px;
              margin: 0 auto;
            }
            .header {
              text-align: center;
              margin-bottom: 30px;
              border-bottom: 2px solid #8B4513;
              padding-bottom: 20px;
            }
            .logo {
              font-size: 32px;
              font-weight: bold;
              color: #8B4513;
            }
            .order-info {
              display: grid;
              grid-template-columns: 1fr 1fr;
              gap: 20px;
              margin-bottom: 30px;
            }
            .section {
              margin-bottom: 20px;
            }
            .section-title {
              font-weight: bold;
              color: #8B4513;
              margin-bottom: 10px;
              font-size: 14px;
            }
            table {
              width: 100%;
              border-collapse: collapse;
              margin-top: 20px;
            }
            th, td {
              border: 1px solid #ddd;
              padding: 12px;
              text-align: left;
            }
            th {
              background-color: #f5f5dc;
              color: #8B4513;
              font-weight: bold;
            }
            .total-row {
              font-weight: bold;
              background-color: #fff8e1;
            }
            .footer {
              margin-top: 40px;
              text-align: center;
              font-size: 12px;
              color: #666;
            }
            @media print {
              .no-print {
                display: none;
              }
            }
          </style>
        </head>
        <body>
          <div class="header">
            <div class="logo">🐟 Kimleng Shop</div>
            <p>Traditional Khmer Food Products</p>
            <h2>DELIVERY ORDER</h2>
          </div>

          <div class="order-info">
            <div class="section">
              <div class="section-title">ORDER DETAILS</div>
              <p><strong>Order Number:</strong> ${order.order_number}</p>
              <p><strong>Order Date:</strong> ${formatDate(order.created_at)}</p>
              <p><strong>Status:</strong> ${order.status.toUpperCase()}</p>
              <p><strong>Payment:</strong> ${order.payment_method.replace('_', ' ').toUpperCase()}</p>
            </div>

            <div class="section">
              <div class="section-title">CUSTOMER INFO</div>
              <p><strong>Name:</strong> ${order.customer_name}</p>
              <p><strong>Email:</strong> ${order.customer_email}</p>
              <p><strong>Phone:</strong> ${order.customer_phone || 'N/A'}</p>
            </div>
          </div>

          <div class="section">
            <div class="section-title">SHIPPING ADDRESS</div>
            <p>${JSON.parse(order.shipping_address as any).address_line1}</p>
            ${JSON.parse(order.shipping_address as any).address_line2 ? `<p>${JSON.parse(order.shipping_address as any).address_line2}</p>` : ''}
            <p>${JSON.parse(order.shipping_address as any).city}, ${JSON.parse(order.shipping_address as any).country}</p>
          </div>

          ${order.customer_notes ? `
          <div class="section">
            <div class="section-title">CUSTOMER NOTES</div>
            <p>${order.customer_notes}</p>
          </div>
          ` : ''}

          <table>
            <thead>
              <tr>
                <th>Product</th>
                <th style="text-align: center;">Quantity</th>
                <th style="text-align: right;">Price</th>
                <th style="text-align: right;">Subtotal</th>
              </tr>
            </thead>
            <tbody>
              <!-- Items will be loaded dynamically -->
            </tbody>
            <tfoot>
              <tr>
                <td colspan="3" style="text-align: right;"><strong>Subtotal:</strong></td>
                <td style="text-align: right;">${formatPrice(order.subtotal)}</td>
              </tr>
              <tr>
                <td colspan="3" style="text-align: right;"><strong>Shipping:</strong></td>
                <td style="text-align: right;">${formatPrice(order.shipping_cost)}</td>
              </tr>
              <tr>
                <td colspan="3" style="text-align: right;"><strong>Tax:</strong></td>
                <td style="text-align: right;">${formatPrice(order.tax)}</td>
              </tr>
              <tr class="total-row">
                <td colspan="3" style="text-align: right;"><strong>TOTAL:</strong></td>
                <td style="text-align: right;"><strong>${formatPrice(order.total)}</strong></td>
              </tr>
            </tfoot>
          </table>

          <div class="footer">
            <p>Thank you for your order!</p>
            <p>Kimleng Shop • info@kimleng.org • shop.kimleng.org</p>
          </div>

          <div class="no-print" style="margin-top: 20px; text-align: center;">
            <button onclick="window.print()" style="padding: 10px 20px; background: #C1272D; color: white; border: none; border-radius: 4px; cursor: pointer;">
              Print Order
            </button>
            <button onclick="window.close()" style="padding: 10px 20px; background: #666; color: white; border: none; border-radius: 4px; cursor: pointer; margin-left: 10px;">
              Close
            </button>
          </div>
        </body>
      </html>
    `)
    printWindow.document.close()
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-serif font-bold text-brown">Orders</h1>
          <p className="text-brown/70 mt-1">Manage customer orders</p>
        </div>
      </div>

      {/* Filters */}
      <Card>
        <CardContent className="pt-6">
          <div className="flex items-center gap-2">
            <Filter className="h-4 w-4 text-brown/40" />
            <span className="text-sm font-medium text-brown">Filter by status:</span>
            <div className="flex gap-2">
              <Button
                variant={statusFilter === '' ? 'default' : 'outline'}
                size="sm"
                onClick={() => setStatusFilter('')}
              >
                All
              </Button>
              {Object.keys(statusColors).map((status) => (
                <Button
                  key={status}
                  variant={statusFilter === status ? 'default' : 'outline'}
                  size="sm"
                  onClick={() => setStatusFilter(status)}
                >
                  {status.charAt(0).toUpperCase() + status.slice(1)}
                </Button>
              ))}
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Orders Table */}
      <Card>
        <CardHeader>
          <CardTitle>All Orders ({data?.total || 0})</CardTitle>
        </CardHeader>
        <CardContent>
          {isLoading ? (
            <div className="text-center py-8">Loading...</div>
          ) : data?.data && data.data.length > 0 ? (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Order Number</TableHead>
                  <TableHead>Customer</TableHead>
                  <TableHead>Date</TableHead>
                  <TableHead>Items</TableHead>
                  <TableHead>Total</TableHead>
                  <TableHead>Payment</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {data.data.map((order: Order) => (
                  <TableRow key={order.id}>
                    <TableCell>
                      <span className="font-medium text-brown">
                        {order.order_number}
                      </span>
                    </TableCell>
                    <TableCell>
                      <div>
                        <p className="font-medium">{order.customer_name}</p>
                        <p className="text-sm text-brown/70">{order.customer_email}</p>
                      </div>
                    </TableCell>
                    <TableCell>{formatDate(order.created_at)}</TableCell>
                    <TableCell>-</TableCell>
                    <TableCell>
                      <span className="font-bold">{formatPrice(order.total)}</span>
                    </TableCell>
                    <TableCell>
                      <Badge variant="outline">
                        {order.payment_method.replace('_', ' ')}
                      </Badge>
                      <br />
                      <Badge
                        variant={
                          order.payment_status === 'paid'
                            ? 'success'
                            : order.payment_status === 'failed'
                            ? 'destructive'
                            : 'warning'
                        }
                        className="mt-1"
                      >
                        {order.payment_status}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <Badge variant={statusColors[order.status].badge}>
                        {order.status}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-right">
                      <div className="flex items-center justify-end gap-2">
                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={() => handleViewOrder(order)}
                          title="View Details"
                        >
                          <Eye className="h-4 w-4" />
                        </Button>
                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={() => handlePrint(order)}
                          title="Print Delivery Order"
                        >
                          <Printer className="h-4 w-4" />
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          ) : (
            <div className="text-center py-12">
              <p className="text-brown/70">No orders found</p>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Order Detail Dialog */}
      <OrderDetailDialog
        order={selectedOrder}
        open={dialogOpen}
        onOpenChange={setDialogOpen}
        onSuccess={() => {
          queryClient.invalidateQueries({ queryKey: ['admin', 'orders'] })
        }}
      />
    </div>
  )
}
