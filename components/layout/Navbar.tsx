'use client'

import Link from 'next/link'
import { useAuth } from '@/hooks/useAuth'
import { User, LogOut, Menu, X } from 'lucide-react'
import { CartButton } from '@/components/layout/CartButton'
import { useState } from 'react'

export function Navbar() {
  const { user, isAdmin, logout } = useAuth()
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  return (
    <nav className="bg-white shadow-md sticky top-0 z-50">
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-2">
            <span className="text-2xl">🐟</span>
            <span className="text-xl font-serif font-bold text-brown">
              Kimleng Shop
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            <Link
              href="/"
              className="text-brown hover:text-red-kimleng transition-colors"
            >
              Home
            </Link>
            <Link
              href="/products"
              className="text-brown hover:text-red-kimleng transition-colors"
            >
              Products
            </Link>
            {isAdmin && (
              <Link
                href="/admin/dashboard"
                className="text-brown hover:text-red-kimleng transition-colors"
              >
                Admin
              </Link>
            )}
          </div>

          {/* Right Side Icons */}
          <div className="hidden md:flex items-center space-x-4">
            <CartButton />

            {user ? (
              <div className="flex items-center space-x-2">
                <Link
                  href="/account"
                  className="text-brown hover:text-red-kimleng transition-colors p-2"
                >
                  <User className="w-6 h-6" />
                </Link>
                <button
                  onClick={() => logout()}
                  className="text-brown hover:text-red-kimleng transition-colors p-2"
                  title="Logout"
                >
                  <LogOut className="w-6 h-6" />
                </button>
              </div>
            ) : (
              <Link
                href="/auth/login"
                className="bg-red-kimleng text-white px-4 py-2 rounded-md hover:bg-red-dark transition-colors"
              >
                Sign In
              </Link>
            )}
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden text-brown p-2"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden py-4 border-t border-brown/10">
            <div className="flex flex-col space-y-4">
              <Link
                href="/"
                className="text-brown hover:text-red-kimleng transition-colors"
                onClick={() => setMobileMenuOpen(false)}
              >
                Home
              </Link>
              <Link
                href="/products"
                className="text-brown hover:text-red-kimleng transition-colors"
                onClick={() => setMobileMenuOpen(false)}
              >
                Products
              </Link>
              {isAdmin && (
                <Link
                  href="/admin/dashboard"
                  className="text-brown hover:text-red-kimleng transition-colors"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Admin
                </Link>
              )}
              <div onClick={() => setMobileMenuOpen(false)}>
                <CartButton />
              </div>
              {user ? (
                <>
                  <Link
                    href="/account"
                    className="text-brown hover:text-red-kimleng transition-colors"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    Account
                  </Link>
                  <button
                    onClick={() => {
                      logout()
                      setMobileMenuOpen(false)
                    }}
                    className="text-brown hover:text-red-kimleng transition-colors text-left"
                  >
                    Logout
                  </button>
                </>
              ) : (
                <Link
                  href="/auth/login"
                  className="bg-red-kimleng text-white px-4 py-2 rounded-md hover:bg-red-dark transition-colors inline-block text-center"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Sign In
                </Link>
              )}
            </div>
          </div>
        )}
      </div>
    </nav>
  )
}
