'use client'

import { useState } from 'react'
import { useQuery } from '@tanstack/react-query'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import { formatPrice, formatDate } from '@/lib/utils'
import { Search, Users, Mail, Phone } from 'lucide-react'
import { createClient } from '@/lib/supabase/client'

export default function CustomersPage() {
  const [search, setSearch] = useState('')
  const supabase = createClient()

  // Fetch customers
  const { data: customers, isLoading } = useQuery({
    queryKey: ['admin', 'customers', search],
    queryFn: async () => {
      let query = supabase
        .from('customers')
        .select('*')
        .order('created_at', { ascending: false })

      if (search) {
        query = query.or(
          `email.ilike.%${search}%,full_name.ilike.%${search}%`
        )
      }

      const { data, error } = await query

      if (error) throw error
      return data
    },
  })

  // Get customer stats
  const totalCustomers = customers?.length || 0
  const totalSpent = customers?.reduce((sum, c) => sum + Number(c.total_spent), 0) || 0
  const totalOrders = customers?.reduce((sum, c) => sum + c.total_orders, 0) || 0

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-serif font-bold text-brown">Customers</h1>
        <p className="text-brown/70 mt-1">Manage your customer database</p>
      </div>

      {/* Stats */}
      <div className="grid gap-4 md:grid-cols-3">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Customers</CardTitle>
            <Users className="h-4 w-4 text-brown/70" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-brown">{totalCustomers}</div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Revenue</CardTitle>
            <span className="text-2xl">💰</span>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-brown">
              {formatPrice(totalSpent)}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Orders</CardTitle>
            <span className="text-2xl">📦</span>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-brown">{totalOrders}</div>
          </CardContent>
        </Card>
      </div>

      {/* Search */}
      <Card>
        <CardContent className="pt-6">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-brown/40 h-4 w-4" />
            <Input
              type="text"
              placeholder="Search customers by name or email..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-9"
            />
          </div>
        </CardContent>
      </Card>

      {/* Customers Table */}
      <Card>
        <CardHeader>
          <CardTitle>All Customers</CardTitle>
        </CardHeader>
        <CardContent>
          {isLoading ? (
            <div className="text-center py-8">Loading...</div>
          ) : customers && customers.length > 0 ? (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Customer</TableHead>
                  <TableHead>Contact</TableHead>
                  <TableHead>Orders</TableHead>
                  <TableHead>Total Spent</TableHead>
                  <TableHead>Joined</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {customers.map((customer: any) => (
                  <TableRow key={customer.id}>
                    <TableCell>
                      <div>
                        <p className="font-medium text-brown">
                          {customer.full_name || 'Guest'}
                        </p>
                        <p className="text-sm text-brown/70 flex items-center gap-1">
                          <Mail className="h-3 w-3" />
                          {customer.email}
                        </p>
                      </div>
                    </TableCell>
                    <TableCell>
                      {customer.phone ? (
                        <p className="text-sm flex items-center gap-1">
                          <Phone className="h-3 w-3" />
                          {customer.phone}
                        </p>
                      ) : (
                        <p className="text-sm text-brown/40">No phone</p>
                      )}
                    </TableCell>
                    <TableCell>
                      <span className="font-medium">{customer.total_orders}</span>
                    </TableCell>
                    <TableCell>
                      <span className="font-bold text-brown">
                        {formatPrice(customer.total_spent)}
                      </span>
                    </TableCell>
                    <TableCell className="text-sm text-brown/70">
                      {formatDate(customer.created_at)}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          ) : (
            <div className="text-center py-12">
              <Users className="mx-auto h-12 w-12 text-brown/40 mb-4" />
              <p className="text-brown/70">No customers found</p>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
