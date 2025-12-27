import { notFound } from 'next/navigation'
import Image from 'next/image'
import Link from 'next/link'
import { Navbar } from '@/components/layout/Navbar'
import { Footer } from '@/components/layout/Footer'
import { createClient } from '@/lib/supabase/server'
import { formatPrice, calculateDiscount } from '@/lib/utils'
import { AddToCartButton } from '@/components/products/AddToCartButton'
import { ShoppingCart, ArrowLeft } from 'lucide-react'

interface ProductPageProps {
  params: Promise<{
    slug: string
  }>
}

export default async function ProductPage({ params }: ProductPageProps) {
  const { slug } = await params
  const supabase = await createClient()

  const { data: productData } = await supabase
    .from('products')
    .select('*')
    .eq('slug', slug)
    .eq('is_published', true)
    .single()

  if (!productData) {
    notFound()
  }

  const product = productData as any
  const discount = calculateDiscount(product.price, product.compare_at_price)

  // Fetch related products
  const { data: relatedProductsData } = await supabase
    .from('products')
    .select('*')
    .eq('category', product.category)
    .eq('is_published', true)
    .neq('id', product.id)
    .limit(4)

  const relatedProducts = (relatedProductsData || []) as any[]

  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-cream py-8">
        <div className="container mx-auto px-4">
          {/* Back Button */}
          <Link
            href="/products"
            className="inline-flex items-center text-brown hover:text-red-kimleng transition-colors mb-6"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Products
          </Link>

          {/* Product Details */}
          <div className="bg-white rounded-lg shadow-md overflow-hidden">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 p-8">
              {/* Product Image */}
              <div className="relative aspect-square rounded-lg overflow-hidden">
                {product.image_url ? (
                  <Image
                    src={product.image_url}
                    alt={product.name}
                    fill
                    className="object-cover"
                    priority
                  />
                ) : (
                  <div className="w-full h-full bg-cream flex items-center justify-center text-9xl">
                    🐟
                  </div>
                )}

                {/* Badges */}
                <div className="absolute top-4 left-4 space-y-2">
                  {product.is_featured && (
                    <div className="bg-gold text-brown px-3 py-1 rounded-md text-sm font-bold">
                      Featured
                    </div>
                  )}
                  {discount > 0 && (
                    <div className="bg-red-kimleng text-white px-3 py-1 rounded-md text-sm font-bold">
                      -{discount}% OFF
                    </div>
                  )}
                </div>

                {/* Low Stock Badge */}
                {product.stock > 0 && product.stock < 10 && (
                  <div className="absolute bottom-4 left-4 bg-yellow-500 text-white px-4 py-2 rounded-md text-base font-bold animate-pulse shadow-lg">
                    ⚠️ Only {product.stock} left in stock!
                  </div>
                )}

                {/* Out of Stock Overlay */}
                {product.stock === 0 && (
                  <div className="absolute inset-0 bg-brown/50 flex items-center justify-center">
                    <div className="bg-white text-brown px-6 py-3 rounded-md text-2xl font-bold">
                      Out of Stock
                    </div>
                  </div>
                )}
              </div>

              {/* Product Info */}
              <div className="flex flex-col">
                <h1 className="text-4xl font-serif font-bold text-brown mb-4">
                  {product.name}
                </h1>

                {/* Price */}
                <div className="flex items-baseline gap-3 mb-6">
                  <span className="text-4xl font-bold text-red-kimleng">
                    {formatPrice(product.price)}
                  </span>
                  {product.compare_at_price && product.compare_at_price > product.price && (
                    <span className="text-xl text-brown/50 line-through">
                      {formatPrice(product.compare_at_price)}
                    </span>
                  )}
                </div>

                {/* Stock Status */}
                <div className="mb-6">
                  {product.stock === 0 ? (
                    <div className="text-red-kimleng font-medium text-lg">
                      Out of Stock
                    </div>
                  ) : product.stock < 10 ? (
                    <div className="text-gold font-medium text-lg">
                      Only {product.stock} left in stock!
                    </div>
                  ) : (
                    <div className="text-green-600 font-medium text-lg">
                      In Stock
                    </div>
                  )}
                </div>

                {/* Description */}
                {product.description && (
                  <div className="mb-6">
                    <h2 className="text-lg font-serif font-bold text-brown mb-2">
                      Description
                    </h2>
                    <p className="text-brown/80 leading-relaxed whitespace-pre-line">
                      {product.description}
                    </p>
                  </div>
                )}

                {/* Category */}
                <div className="mb-6">
                  <span className="text-sm text-brown/60">Category: </span>
                  <Link
                    href={`/products?category=${product.category}`}
                    className="text-sm text-red-kimleng hover:underline"
                  >
                    {product.category}
                  </Link>
                </div>

                {/* Add to Cart Button */}
                <AddToCartButton product={product} />
              </div>
            </div>
          </div>

          {/* Related Products */}
          {relatedProducts && relatedProducts.length > 0 && (
            <div className="mt-16">
              <h2 className="text-3xl font-serif font-bold text-brown mb-8">
                Related Products
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {relatedProducts.map((related) => (
                  <Link
                    key={related.id}
                    href={`/products/${related.slug}`}
                    className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-shadow"
                  >
                    <div className="relative aspect-square">
                      {related.image_url ? (
                        <Image
                          src={related.image_url}
                          alt={related.name}
                          fill
                          className="object-cover"
                        />
                      ) : (
                        <div className="w-full h-full bg-cream flex items-center justify-center text-6xl">
                          🐟
                        </div>
                      )}
                    </div>
                    <div className="p-4">
                      <h3 className="font-serif font-bold text-brown mb-2 line-clamp-2">
                        {related.name}
                      </h3>
                      <div className="text-xl font-bold text-red-kimleng">
                        {formatPrice(related.price)}
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>
      </main>
      <Footer />
    </>
  )
}
