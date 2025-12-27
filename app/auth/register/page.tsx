'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { useAuth } from '@/hooks/useAuth'
import { toast } from 'sonner'

export default function RegisterPage() {
  const router = useRouter()
  const { register, isRegisterLoading } = useAuth()
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    password: '',
    confirmPassword: '',
  })

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (formData.password !== formData.confirmPassword) {
      toast.error('Passwords do not match')
      return
    }

    if (formData.password.length < 6) {
      toast.error('Password must be at least 6 characters')
      return
    }

    try {
      register(
        {
          email: formData.email,
          password: formData.password,
          fullName: formData.fullName,
        },
        {
          onSuccess: () => {
            toast.success('Account created! Please check your email to verify.')
            router.push('/auth/login')
          },
          onError: (error: any) => {
            toast.error(error.message || 'Failed to create account')
          },
        }
      )
    } catch (error: any) {
      toast.error(error.message)
    }
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-cream py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full space-y-8">
        <div>
          <h2 className="mt-6 text-center text-4xl font-serif font-bold text-brown">
            Create Account
          </h2>
          <p className="mt-2 text-center text-sm text-brown/70">
            Join us to start shopping authentic Khmer products
          </p>
        </div>

        <form className="mt-8 space-y-6" onSubmit={handleSubmit}>
          <div className="rounded-md shadow-sm space-y-3">
            <div>
              <label htmlFor="fullName" className="sr-only">
                Full Name
              </label>
              <input
                id="fullName"
                name="fullName"
                type="text"
                required
                value={formData.fullName}
                onChange={handleChange}
                className="appearance-none rounded-md relative block w-full px-3 py-3 border border-brown/20 placeholder-brown/40 text-brown focus:outline-none focus:ring-2 focus:ring-red-kimleng focus:border-red-kimleng focus:z-10 sm:text-sm"
                placeholder="Full Name"
              />
            </div>
            <div>
              <label htmlFor="email" className="sr-only">
                Email address
              </label>
              <input
                id="email"
                name="email"
                type="email"
                autoComplete="email"
                required
                value={formData.email}
                onChange={handleChange}
                className="appearance-none rounded-md relative block w-full px-3 py-3 border border-brown/20 placeholder-brown/40 text-brown focus:outline-none focus:ring-2 focus:ring-red-kimleng focus:border-red-kimleng focus:z-10 sm:text-sm"
                placeholder="Email address"
              />
            </div>
            <div>
              <label htmlFor="password" className="sr-only">
                Password
              </label>
              <input
                id="password"
                name="password"
                type="password"
                autoComplete="new-password"
                required
                value={formData.password}
                onChange={handleChange}
                className="appearance-none rounded-md relative block w-full px-3 py-3 border border-brown/20 placeholder-brown/40 text-brown focus:outline-none focus:ring-2 focus:ring-red-kimleng focus:border-red-kimleng focus:z-10 sm:text-sm"
                placeholder="Password (min. 6 characters)"
              />
            </div>
            <div>
              <label htmlFor="confirmPassword" className="sr-only">
                Confirm Password
              </label>
              <input
                id="confirmPassword"
                name="confirmPassword"
                type="password"
                autoComplete="new-password"
                required
                value={formData.confirmPassword}
                onChange={handleChange}
                className="appearance-none rounded-md relative block w-full px-3 py-3 border border-brown/20 placeholder-brown/40 text-brown focus:outline-none focus:ring-2 focus:ring-red-kimleng focus:border-red-kimleng focus:z-10 sm:text-sm"
                placeholder="Confirm Password"
              />
            </div>
          </div>

          <div>
            <button
              type="submit"
              disabled={isRegisterLoading}
              className="group relative w-full flex justify-center py-3 px-4 border border-transparent text-sm font-medium rounded-md text-white bg-red-kimleng hover:bg-red-dark focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-kimleng disabled:opacity-50 disabled:cursor-not-allowed transition-all"
            >
              {isRegisterLoading ? 'Creating account...' : 'Create account'}
            </button>
          </div>

          <div className="text-center">
            <p className="text-sm text-brown/70">
              Already have an account?{' '}
              <Link
                href="/auth/login"
                className="font-medium text-red-kimleng hover:text-red-dark transition-colors"
              >
                Sign in
              </Link>
            </p>
          </div>
        </form>
      </div>
    </div>
  )
}
