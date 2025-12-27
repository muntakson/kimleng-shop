import { NextRequest, NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase/server'
import type { OrderInsert, OrderItemInsert } from '@/types'

// GET /api/orders - List orders
export async function GET(request: NextRequest) {
  try {
    const supabase = await createClient()
    const searchParams = request.nextUrl.searchParams

    const status = searchParams.get('status')
    const page = parseInt(searchParams.get('page') || '1')
    const pageSize = parseInt(searchParams.get('pageSize') || '20')
    const offset = (page - 1) * pageSize

    const { data: { user } } = await supabase.auth.getUser()

    let query = supabase
      .from('orders')
      .select('*', { count: 'exact' })

    // If not admin, only show user's orders
    if (user) {
      const { data: profile } = await supabase
        .from('profiles')
        .select('role')
        .eq('id', user.id)
        .single()

      if (profile?.role !== 'admin') {
        query = query.eq('user_id', user.id)
      }
    } else {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    if (status) {
      query = query.eq('status', status)
    }

    query = query
      .order('created_at', { ascending: false })
      .range(offset, offset + pageSize - 1)

    const { data: orders, error, count } = await query

    if (error) throw error

    return NextResponse.json({
      data: orders,
      total: count || 0,
      page,
      pageSize,
      totalPages: Math.ceil((count || 0) / pageSize),
    })
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 })
  }
}

// POST /api/orders - Create order
export async function POST(request: NextRequest) {
  try {
    const supabase = await createClient()
    const body = await request.json()

    // Get user if authenticated
    const { data: { user } } = await supabase.auth.getUser()

    // Generate order number
    const { data: orderNumber } = await supabase
      .rpc('generate_order_number')

    if (!orderNumber) {
      throw new Error('Failed to generate order number')
    }

    // Create order
    const orderData: OrderInsert = {
      order_number: orderNumber,
      user_id: user?.id || null,
      customer_name: body.customer_name,
      customer_email: body.customer_email,
      customer_phone: body.customer_phone,
      shipping_address: body.shipping_address,
      subtotal: body.subtotal,
      shipping_cost: body.shipping_cost || 0,
      tax: body.tax || 0,
      total: body.total,
      payment_method: body.payment_method || 'cash_on_delivery',
      customer_notes: body.customer_notes,
    }

    const { data: order, error: orderError } = await supabase
      .from('orders')
      .insert(orderData)
      .select()
      .single()

    if (orderError) throw orderError

    // Create order items
    const orderItems: OrderItemInsert[] = body.items.map((item: any) => ({
      order_id: order.id,
      product_id: item.product_id,
      product_name: item.product_name,
      product_image_url: item.product_image_url,
      price: item.price,
      quantity: item.quantity,
      subtotal: item.price * item.quantity,
    }))

    const { error: itemsError } = await supabase
      .from('order_items')
      .insert(orderItems)

    if (itemsError) throw itemsError

    // Update customer record
    const { data: existingCustomer } = await supabase
      .from('customers')
      .select('*')
      .eq('email', body.customer_email)
      .single()

    if (existingCustomer) {
      await supabase
        .from('customers')
        .update({
          total_orders: existingCustomer.total_orders + 1,
          total_spent: existingCustomer.total_spent + body.total,
        })
        .eq('id', existingCustomer.id)
    } else {
      await supabase
        .from('customers')
        .insert({
          email: body.customer_email,
          full_name: body.customer_name,
          phone: body.customer_phone,
          total_orders: 1,
          total_spent: body.total,
        })
    }

    return NextResponse.json({ data: order }, { status: 201 })
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 })
  }
}
