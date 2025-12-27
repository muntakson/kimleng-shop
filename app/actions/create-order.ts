'use server'

import { createClient } from '@/lib/supabase/server'
import { createPaymentIntent } from '@/lib/stripe/server'
import { revalidatePath } from 'next/cache'
import type { ShippingAddress } from '@/types'

interface CreateOrderInput {
  items: Array<{
    product_id: string
    product_name: string
    product_image_url: string | null
    price: number
    quantity: number
  }>
  customer_name: string
  customer_email: string
  customer_phone?: string
  shipping_address: ShippingAddress
  payment_method: 'stripe' | 'cash_on_delivery'
  customer_notes?: string
  subtotal: number
  shipping_cost: number
  tax: number
  total: number
}

export async function createOrder(input: CreateOrderInput) {
  try {
    const supabase = await createClient()

    // Get user if authenticated
    const { data: { user } } = await supabase.auth.getUser()

    // Generate order number using database function
    const { data: orderNumber, error: orderNumberError } = await supabase
      .rpc('generate_order_number')

    if (orderNumberError || !orderNumber) {
      throw new Error('Failed to generate order number')
    }

    // Create order
    const { data: order, error: orderError } = await supabase
      .from('orders')
      .insert({
        order_number: orderNumber,
        user_id: user?.id || null,
        customer_name: input.customer_name,
        customer_email: input.customer_email,
        customer_phone: input.customer_phone || null,
        shipping_address: input.shipping_address as any,
        subtotal: input.subtotal,
        shipping_cost: input.shipping_cost,
        tax: input.tax,
        total: input.total,
        payment_method: input.payment_method,
        customer_notes: input.customer_notes || null,
        status: 'pending',
        payment_status: 'pending',
      })
      .select()
      .single()

    if (orderError) {
      console.error('Order creation error:', orderError)
      throw new Error('Failed to create order')
    }

    // Create order items
    const orderItems = input.items.map((item) => ({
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

    if (itemsError) {
      console.error('Order items error:', itemsError)
      throw new Error('Failed to create order items')
    }

    // Update or create customer record
    const { data: existingCustomer } = await supabase
      .from('customers')
      .select('*')
      .eq('email', input.customer_email)
      .single()

    if (existingCustomer) {
      await supabase
        .from('customers')
        .update({
          full_name: input.customer_name,
          phone: input.customer_phone || existingCustomer.phone,
          total_orders: existingCustomer.total_orders + 1,
          total_spent: Number(existingCustomer.total_spent) + input.total,
        })
        .eq('id', existingCustomer.id)
    } else {
      await supabase
        .from('customers')
        .insert({
          email: input.customer_email,
          full_name: input.customer_name,
          phone: input.customer_phone || null,
          total_orders: 1,
          total_spent: input.total,
        })
    }

    // Create Stripe payment intent if needed
    let clientSecret: string | undefined

    if (input.payment_method === 'stripe') {
      const paymentIntent = await createPaymentIntent(input.total, {
        order_id: order.id,
        order_number: orderNumber,
        customer_email: input.customer_email,
      })

      clientSecret = paymentIntent.client_secret || undefined

      // Update order with payment intent ID
      await supabase
        .from('orders')
        .update({ stripe_payment_intent_id: paymentIntent.id })
        .eq('id', order.id)
    }

    // Revalidate paths
    revalidatePath('/orders')
    revalidatePath('/admin/orders')

    return {
      success: true,
      order: {
        id: order.id,
        order_number: orderNumber,
        total: input.total,
      },
      clientSecret,
    }
  } catch (error: any) {
    console.error('Create order error:', error)
    return {
      success: false,
      error: error.message || 'Failed to create order',
    }
  }
}
