'use client'

import { useState, useEffect } from 'react'
import { useMutation } from '@tanstack/react-query'
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import { Button } from '@/components/ui/button'
import { Label } from '@/components/ui/label'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Badge } from '@/components/ui/badge'
import { toast } from 'sonner'
import { formatPrice, formatDate } from '@/lib/utils'
import type { OrderWithItems } from '@/types'

interface OrderDetailDialogProps {
  order: OrderWithItems | null
  open: boolean
  onOpenChange: (open: boolean) => void
  onSuccess: () => void
}

const statusOptions = [
  { value: 'pending', label: 'Pending', color: 'warning' },
  { value: 'processing', label: 'Processing', color: 'default' },
  { value: 'shipped', label: 'Shipped', color: 'secondary' },
  { value: 'delivered', label: 'Delivered', color: 'success' },
  { value: 'cancelled', label: 'Cancelled', color: 'destructive' },
]

export function OrderDetailDialog({
  order,
  open,
  onOpenChange,
  onSuccess,
}: OrderDetailDialogProps) {
  const [status, setStatus] = useState('')
  const [trackingNumber, setTrackingNumber] = useState('')
  const [adminNotes, setAdminNotes] = useState('')

  useEffect(() => {
    if (order) {
      setStatus(order.status)
      setTrackingNumber(order.tracking_number || '')
      setAdminNotes(order.admin_notes || '')
    }
  }, [order])

  const updateMutation = useMutation({
    mutationFn: async (data: any) => {
      const response = await fetch(`/api/orders/${order?.id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      })

      if (!response.ok) {
        const error = await response.json()
        throw new Error(error.error || 'Failed to update order')
      }

      return response.json()
    },
    onSuccess: () => {
      toast.success('Order updated successfully')
      onSuccess()
    },
    onError: (error: any) => {
      toast.error(error.message || 'Failed to update order')
    },
  })

  const handleSave = () => {
    updateMutation.mutate({
      status,
      tracking_number: trackingNumber || null,
      admin_notes: adminNotes || null,
    })
  }

  if (!order) return null

  const shippingAddress = JSON.parse(order.shipping_address as any)

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center justify-between">
            <span>Order Details</span>
            <Badge variant="outline">{order.order_number}</Badge>
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-6">
          {/* Order Summary */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <h3 className="font-semibold text-brown mb-2">Customer Information</h3>
              <p className="text-sm">
                <strong>Name:</strong> {order.customer_name}
              </p>
              <p className="text-sm">
                <strong>Email:</strong> {order.customer_email}
              </p>
              <p className="text-sm">
                <strong>Phone:</strong> {order.customer_phone || 'N/A'}
              </p>
            </div>

            <div>
              <h3 className="font-semibold text-brown mb-2">Order Information</h3>
              <p className="text-sm">
                <strong>Date:</strong> {formatDate(order.created_at)}
              </p>
              <p className="text-sm">
                <strong>Payment Method:</strong>{' '}
                {order.payment_method.replace('_', ' ')}
              </p>
              <p className="text-sm">
                <strong>Payment Status:</strong>{' '}
                <Badge
                  variant={
                    order.payment_status === 'paid'
                      ? 'success'
                      : order.payment_status === 'failed'
                      ? 'destructive'
                      : 'warning'
                  }
                >
                  {order.payment_status}
                </Badge>
              </p>
            </div>
          </div>

          {/* Shipping Address */}
          <div>
            <h3 className="font-semibold text-brown mb-2">Shipping Address</h3>
            <div className="bg-cream p-3 rounded-md text-sm">
              <p>{shippingAddress.full_name}</p>
              <p>{shippingAddress.address_line1}</p>
              {shippingAddress.address_line2 && <p>{shippingAddress.address_line2}</p>}
              <p>
                {shippingAddress.city}, {shippingAddress.country}
              </p>
              {shippingAddress.postal_code && <p>{shippingAddress.postal_code}</p>}
              <p>{shippingAddress.phone}</p>
            </div>
          </div>

          {/* Order Items */}
          <div>
            <h3 className="font-semibold text-brown mb-2">Order Items</h3>
            <div className="border border-brown/10 rounded-md overflow-hidden">
              <table className="w-full text-sm">
                <thead className="bg-cream">
                  <tr>
                    <th className="text-left p-3">Product</th>
                    <th className="text-center p-3">Quantity</th>
                    <th className="text-right p-3">Price</th>
                    <th className="text-right p-3">Subtotal</th>
                  </tr>
                </thead>
                <tbody>
                  {order.items?.map((item: any) => (
                    <tr key={item.id} className="border-t border-brown/10">
                      <td className="p-3">{item.product_name}</td>
                      <td className="text-center p-3">{item.quantity}</td>
                      <td className="text-right p-3">{formatPrice(item.price)}</td>
                      <td className="text-right p-3">{formatPrice(item.subtotal)}</td>
                    </tr>
                  ))}
                </tbody>
                <tfoot className="bg-cream">
                  <tr>
                    <td colSpan={3} className="text-right p-3 font-medium">
                      Subtotal:
                    </td>
                    <td className="text-right p-3">{formatPrice(order.subtotal)}</td>
                  </tr>
                  <tr>
                    <td colSpan={3} className="text-right p-3 font-medium">
                      Shipping:
                    </td>
                    <td className="text-right p-3">{formatPrice(order.shipping_cost)}</td>
                  </tr>
                  <tr>
                    <td colSpan={3} className="text-right p-3 font-medium">
                      Tax:
                    </td>
                    <td className="text-right p-3">{formatPrice(order.tax)}</td>
                  </tr>
                  <tr className="font-bold">
                    <td colSpan={3} className="text-right p-3">
                      Total:
                    </td>
                    <td className="text-right p-3">{formatPrice(order.total)}</td>
                  </tr>
                </tfoot>
              </table>
            </div>
          </div>

          {/* Customer Notes */}
          {order.customer_notes && (
            <div>
              <h3 className="font-semibold text-brown mb-2">Customer Notes</h3>
              <div className="bg-cream p-3 rounded-md text-sm">
                {order.customer_notes}
              </div>
            </div>
          )}

          {/* Update Order */}
          <div className="space-y-4 border-t border-brown/10 pt-6">
            <h3 className="font-semibold text-brown">Update Order Status</h3>

            <div>
              <Label htmlFor="status">Status</Label>
              <select
                id="status"
                value={status}
                onChange={(e) => setStatus(e.target.value)}
                className="flex h-10 w-full rounded-md border border-brown/20 bg-white px-3 py-2 text-sm text-brown focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-kimleng"
              >
                {statusOptions.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <Label htmlFor="trackingNumber">Tracking Number</Label>
              <Input
                id="trackingNumber"
                value={trackingNumber}
                onChange={(e) => setTrackingNumber(e.target.value)}
                placeholder="Enter tracking number"
              />
            </div>

            <div>
              <Label htmlFor="adminNotes">Admin Notes</Label>
              <Textarea
                id="adminNotes"
                value={adminNotes}
                onChange={(e) => setAdminNotes(e.target.value)}
                placeholder="Internal notes about this order"
                rows={3}
              />
            </div>

            <div className="flex justify-end gap-2">
              <Button
                variant="outline"
                onClick={() => onOpenChange(false)}
              >
                Cancel
              </Button>
              <Button
                onClick={handleSave}
                disabled={updateMutation.isPending}
              >
                {updateMutation.isPending ? 'Saving...' : 'Save Changes'}
              </Button>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}
