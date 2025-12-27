'use client'

import { useEffect } from 'react'
import { createClient } from '@/lib/supabase/client'
import { useQueryClient } from '@tanstack/react-query'
import { toast } from 'sonner'

export function useRealtimeOrders(userId?: string) {
  const queryClient = useQueryClient()

  useEffect(() => {
    if (!userId) return

    const supabase = createClient()

    // Subscribe to order changes
    const channel = supabase
      .channel('orders-changes')
      .on(
        'postgres_changes',
        {
          event: '*',
          schema: 'public',
          table: 'orders',
          filter: `user_id=eq.${userId}`,
        },
        (payload) => {
          console.log('Order update:', payload)

          // Invalidate and refetch orders
          queryClient.invalidateQueries({ queryKey: ['my-orders'] })

          // Show notification for status changes
          if (payload.eventType === 'UPDATE') {
            const newOrder = payload.new as any
            const oldOrder = payload.old as any

            if (newOrder.status !== oldOrder.status) {
              toast.success('Order Status Updated', {
                description: `Order #${newOrder.order_number} is now ${newOrder.status}`,
              })
            }

            if (newOrder.tracking_number && !oldOrder.tracking_number) {
              toast.info('Tracking Number Added', {
                description: `Order #${newOrder.order_number} - ${newOrder.tracking_number}`,
              })
            }
          }
        }
      )
      .subscribe()

    return () => {
      supabase.removeChannel(channel)
    }
  }, [userId, queryClient])
}
