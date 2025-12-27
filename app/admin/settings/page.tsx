'use client'

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Settings, Store, Truck, CreditCard, Mail } from 'lucide-react'

export default function SettingsPage() {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-serif font-bold text-brown">Settings</h1>
        <p className="text-brown/70 mt-1">Manage your store settings and configuration</p>
      </div>

      {/* Store Settings */}
      <Card>
        <CardHeader>
          <div className="flex items-center gap-2">
            <Store className="h-5 w-5 text-brown" />
            <CardTitle>Store Information</CardTitle>
          </div>
          <CardDescription>Basic store information and contact details</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label htmlFor="store_name">Store Name</Label>
              <Input id="store_name" defaultValue="Kimleng Shop" />
            </div>
            <div>
              <Label htmlFor="store_email">Store Email</Label>
              <Input id="store_email" type="email" defaultValue="info@kimleng.org" />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label htmlFor="store_phone">Phone Number</Label>
              <Input id="store_phone" defaultValue="+855 12 345 678" />
            </div>
            <div>
              <Label htmlFor="currency">Currency</Label>
              <select
                id="currency"
                className="flex h-10 w-full rounded-md border border-brown/20 bg-white px-3 py-2 text-sm"
              >
                <option>USD</option>
                <option>KHR</option>
              </select>
            </div>
          </div>

          <Button>Save Store Settings</Button>
        </CardContent>
      </Card>

      {/* Shipping Settings */}
      <Card>
        <CardHeader>
          <div className="flex items-center gap-2">
            <Truck className="h-5 w-5 text-brown" />
            <CardTitle>Shipping Settings</CardTitle>
          </div>
          <CardDescription>Configure shipping zones and costs</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <Label htmlFor="shipping_cost">Default Shipping Cost ($)</Label>
            <Input id="shipping_cost" type="number" step="0.01" defaultValue="5.00" />
          </div>

          <div>
            <Label htmlFor="free_shipping_threshold">
              Free Shipping Threshold ($)
            </Label>
            <Input
              id="free_shipping_threshold"
              type="number"
              step="0.01"
              defaultValue="50.00"
            />
            <p className="text-xs text-brown/60 mt-1">
              Offer free shipping on orders above this amount
            </p>
          </div>

          <div className="flex items-center gap-2">
            <input
              type="checkbox"
              id="enable_shipping"
              defaultChecked
              className="rounded border-brown/20"
            />
            <Label htmlFor="enable_shipping">Enable shipping calculations</Label>
          </div>

          <Button>Save Shipping Settings</Button>
        </CardContent>
      </Card>

      {/* Payment Settings */}
      <Card>
        <CardHeader>
          <div className="flex items-center gap-2">
            <CreditCard className="h-5 w-5 text-brown" />
            <CardTitle>Payment Settings</CardTitle>
          </div>
          <CardDescription>Configure payment methods</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-3">
            <div className="flex items-center justify-between p-3 border border-brown/10 rounded-md">
              <div className="flex items-center gap-2">
                <input
                  type="checkbox"
                  id="stripe"
                  defaultChecked
                  className="rounded border-brown/20"
                />
                <Label htmlFor="stripe" className="cursor-pointer">
                  Stripe (Credit/Debit Cards)
                </Label>
              </div>
              <span className="text-sm text-green-600">Configured</span>
            </div>

            <div className="flex items-center justify-between p-3 border border-brown/10 rounded-md">
              <div className="flex items-center gap-2">
                <input
                  type="checkbox"
                  id="cod"
                  defaultChecked
                  className="rounded border-brown/20"
                />
                <Label htmlFor="cod" className="cursor-pointer">
                  Cash on Delivery
                </Label>
              </div>
              <span className="text-sm text-green-600">Active</span>
            </div>
          </div>

          <Button>Save Payment Settings</Button>
        </CardContent>
      </Card>

      {/* Email Settings */}
      <Card>
        <CardHeader>
          <div className="flex items-center gap-2">
            <Mail className="h-5 w-5 text-brown" />
            <CardTitle>Email Notifications</CardTitle>
          </div>
          <CardDescription>Configure email notifications for orders</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <input
                type="checkbox"
                id="notify_new_order"
                defaultChecked
                className="rounded border-brown/20"
              />
              <Label htmlFor="notify_new_order">
                Notify admin on new orders
              </Label>
            </div>

            <div className="flex items-center gap-2">
              <input
                type="checkbox"
                id="notify_customer"
                defaultChecked
                className="rounded border-brown/20"
              />
              <Label htmlFor="notify_customer">
                Send order confirmation to customers
              </Label>
            </div>

            <div className="flex items-center gap-2">
              <input
                type="checkbox"
                id="notify_shipping"
                defaultChecked
                className="rounded border-brown/20"
              />
              <Label htmlFor="notify_shipping">
                Send shipping updates to customers
              </Label>
            </div>
          </div>

          <div>
            <Label htmlFor="admin_email">Admin Email</Label>
            <Input id="admin_email" type="email" defaultValue="admin@kimleng.org" />
          </div>

          <Button>Save Email Settings</Button>
        </CardContent>
      </Card>
    </div>
  )
}
