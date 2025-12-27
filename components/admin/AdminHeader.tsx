'use client'

import { useAuth } from '@/hooks/useAuth'
import { Bell, User } from 'lucide-react'

export function AdminHeader() {
  const { profile } = useAuth()

  return (
    <header className="flex h-16 items-center justify-between border-b border-brown/10 bg-white px-6">
      <div>
        <h1 className="text-2xl font-serif font-bold text-brown">
          Welcome back, {profile?.full_name || 'Admin'}
        </h1>
        <p className="text-sm text-brown/70">
          Here's what's happening with your store today
        </p>
      </div>

      <div className="flex items-center gap-4">
        {/* Notifications */}
        <button className="relative rounded-full p-2 hover:bg-brown/5 transition-colors">
          <Bell className="h-5 w-5 text-brown" />
          <span className="absolute top-1 right-1 h-2 w-2 rounded-full bg-red-kimleng"></span>
        </button>

        {/* User Menu */}
        <div className="flex items-center gap-2 rounded-full bg-brown/5 py-1 px-3">
          <User className="h-5 w-5 text-brown" />
          <span className="text-sm font-medium text-brown">
            {profile?.email}
          </span>
        </div>
      </div>
    </header>
  )
}
