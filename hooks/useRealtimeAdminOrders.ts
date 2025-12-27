'use client'

import { useEffect } from 'react'
import { createClient } from '@/lib/supabase/client'
import { useQueryClient } from '@tanstack/react-query'
import { toast } from 'sonner'

export function useRealtimeAdminOrders() {
  const queryClient = useQueryClient()

  useEffect(() => {
    const supabase = createClient()

    // Subscribe to new orders
    const channel = supabase
      .channel('admin-orders-changes')
      .on(
        'postgres_changes',
        {
          event: 'INSERT',
          schema: 'public',
          table: 'orders',
        },
        (payload) => {
          console.log('New order received:', payload)

          const newOrder = payload.new as any

          // Show notification for new orders
          toast.success('🛒 New Order Received!', {
            description: `Order #${newOrder.order_number} - ${newOrder.customer_name}`,
            duration: 10000,
          })

          // Play notification sound (optional)
          if (typeof window !== 'undefined' && window.Audio) {
            try {
              const audio = new Audio('/notification.mp3')
              audio.volume = 0.5
              audio.play().catch(() => {
                // Ignore autoplay errors
              })
            } catch (e) {
              // Ignore audio errors
            }
          }

          // Invalidate and refetch admin orders
          queryClient.invalidateQueries({ queryKey: ['admin-orders'] })
        }
      )
      .on(
        'postgres_changes',
        {
          event: 'UPDATE',
          schema: 'public',
          table: 'orders',
        },
        (payload) => {
          // Invalidate on any order update
          queryClient.invalidateQueries({ queryKey: ['admin-orders'] })
        }
      )
      .subscribe()

    return () => {
      supabase.removeChannel(channel)
    }
  }, [queryClient])
}
