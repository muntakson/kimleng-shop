'use client';

import { useEffect } from 'react';
import { createClient } from '@/lib/supabase/client';
import { toast } from 'sonner';
import type { Database } from '@/types/database';

type Order = Database['public']['Tables']['orders']['Row'];

export function useOrderNotifications() {
  const supabase = createClient();

  useEffect(() => {
    const channel = supabase
      .channel('order-notifications')
      .on(
        'postgres_changes',
        {
          event: 'INSERT',
          schema: 'public',
          table: 'orders',
        },
        (payload) => {
          const order = payload.new as Order;
          toast.success('New Order Received!', {
            description: `Order #${order.order_number} - $${order.total}`,
            duration: 10000,
          });

          // Play notification sound
          if (typeof window !== 'undefined' && 'Audio' in window) {
            try {
              const audio = new Audio('/notification.mp3');
              audio.play().catch(() => {
                // Silently fail if audio doesn't play
              });
            } catch (error) {
              // Silently handle audio errors
            }
          }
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
          const order = payload.new as Order;
          const oldOrder = payload.old as Order;

          if (order.status !== oldOrder.status) {
            toast.info('Order Status Updated', {
              description: `Order #${order.order_number} is now ${order.status}`,
              duration: 5000,
            });
          }
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, [supabase]);
}
