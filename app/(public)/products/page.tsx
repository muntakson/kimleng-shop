'use client'

import { useState } from 'react'
import { useQuery } from '@tanstack/react-query'
import { Navbar } from '@/components/layout/Navbar'
import { Footer } from '@/components/layout/Footer'
import { ProductCard } from '@/components/products/ProductCard'
import { useCart } from '@/hooks/useCart'
import { toast } from 'sonner'
import type { Product } from '@/types'
import { Search, Filter } from 'lucide-react'

export default function ProductsPage() {
  const { addItem } = useCart()
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState('')
  const [page, setPage] = useState(1)

  const { data, isLoading, error: productsError } = useQuery({
    queryKey: ['products', { search, category, page }],
    queryFn: async () => {
      const params = new URLSearchParams()
      if (search) params.set('search', search)
      if (category) params.set('category', category)
      params.set('page', page.toString())

      const response = await fetch(`/api/products?${params}`)
      if (!response.ok) throw new Error('Failed to fetch products')
      return response.json()
    },
    retry: 2,
    onError: (error: any) => {
      toast.error('Failed to load products', {
        description: error.message || 'Please try again later',
      })
    },
  })

  const { data: categories, error: categoriesError } = useQuery({
    queryKey: ['categories'],
    queryFn: async () => {
      const response = await fetch('/api/categories')
      if (!response.ok) throw new Error('Failed to fetch categories')
      return response.json()
    },
    retry: 2,
    onError: (error: any) => {
      toast.error('Failed to load categories', {
        description: error.message || 'Please try again later',
      })
    },
  })

  const handleAddToCart = (product: Product) => {
    addItem(product)
    toast.success(`${product.name} added to cart!`)
  }

  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-cream py-8">
        <div className="container mx-auto px-4">
          {/* Header */}
          <div className="mb-8">
            <h1 className="text-4xl font-serif font-bold text-brown mb-4">
              Our Products
            </h1>
            <p className="text-lg text-brown/70">
              Discover our full range of authentic Khmer products
            </p>
          </div>

          {/* Filters */}
          <div className="bg-white rounded-lg shadow-md p-6 mb-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* Search */}
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-brown/40 w-5 h-5" />
                <input
                  type="text"
                  placeholder="Search products..."
                  value={search}
                  onChange={(e) => {
                    setSearch(e.target.value)
                    setPage(1)
                  }}
                  className="w-full pl-10 pr-4 py-3 border border-brown/20 rounded-md focus:outline-none focus:ring-2 focus:ring-red-kimleng focus:border-red-kimleng"
                />
              </div>

              {/* Category Filter */}
              <div className="relative">
                <Filter className="absolute left-3 top-1/2 transform -translate-y-1/2 text-brown/40 w-5 h-5" />
                <select
                  value={category}
                  onChange={(e) => {
                    setCategory(e.target.value)
                    setPage(1)
                  }}
                  className="w-full pl-10 pr-4 py-3 border border-brown/20 rounded-md focus:outline-none focus:ring-2 focus:ring-red-kimleng focus:border-red-kimleng appearance-none cursor-pointer"
                >
                  <option value="">All Categories</option>
                  {categories?.data?.map((cat: any) => (
                    <option key={cat.id} value={cat.slug}>
                      {cat.name}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          {/* Products Grid */}
          {isLoading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {[...Array(8)].map((_, i) => (
                <div
                  key={i}
                  className="bg-white rounded-lg shadow-md overflow-hidden animate-pulse"
                >
                  <div className="aspect-square bg-brown/10"></div>
                  <div className="p-4">
                    <div className="h-4 bg-brown/10 rounded mb-2"></div>
                    <div className="h-3 bg-brown/10 rounded w-2/3"></div>
                  </div>
                </div>
              ))}
            </div>
          ) : productsError ? (
            <div className="text-center py-20">
              <div className="text-6xl mb-4">⚠️</div>
              <h3 className="text-2xl font-serif font-bold text-brown mb-2">
                Failed to load products
              </h3>
              <p className="text-brown/70 mb-6">
                There was an error loading the products. Please try again.
              </p>
              <button
                onClick={() => window.location.reload()}
                className="bg-red-kimleng text-white px-6 py-3 rounded-md hover:bg-red-dark transition-colors font-medium"
              >
                Reload Page
              </button>
            </div>
          ) : data?.data && data.data.length > 0 ? (
            <>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {data.data.map((product: Product, index: number) => (
                  <div
                    key={product.id}
                    className="animate-slide-up"
                    style={{ animationDelay: `${index * 50}ms` }}
                  >
                    <ProductCard
                      product={product}
                      onAddToCart={handleAddToCart}
                    />
                  </div>
                ))}
              </div>

              {/* Pagination */}
              {data.totalPages > 1 && (
                <div className="mt-12 flex justify-center gap-2">
                  <button
                    onClick={() => setPage((p) => Math.max(1, p - 1))}
                    disabled={page === 1}
                    className="px-4 py-2 border border-brown/20 rounded-md disabled:opacity-50 disabled:cursor-not-allowed hover:bg-brown hover:text-white transition-colors"
                  >
                    Previous
                  </button>
                  <span className="px-4 py-2 text-brown">
                    Page {page} of {data.totalPages}
                  </span>
                  <button
                    onClick={() => setPage((p) => Math.min(data.totalPages, p + 1))}
                    disabled={page === data.totalPages}
                    className="px-4 py-2 border border-brown/20 rounded-md disabled:opacity-50 disabled:cursor-not-allowed hover:bg-brown hover:text-white transition-colors"
                  >
                    Next
                  </button>
                </div>
              )}
            </>
          ) : (
            <div className="text-center py-20">
              <div className="text-6xl mb-4">🔍</div>
              <h3 className="text-2xl font-serif font-bold text-brown mb-2">
                No products found
              </h3>
              <p className="text-brown/70">
                Try adjusting your search or filter criteria
              </p>
            </div>
          )}
        </div>
      </main>
      <Footer />
    </>
  )
}
