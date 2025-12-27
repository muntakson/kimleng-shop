import Link from 'next/link'
import Image from 'next/image'
import { formatPrice, calculateDiscount } from '@/lib/utils'
import type { Product } from '@/types'
import { ShoppingCart } from 'lucide-react'

interface ProductCardProps {
  product: Product
  onAddToCart?: (product: Product) => void
}

export function ProductCard({ product, onAddToCart }: ProductCardProps) {
  const discount = calculateDiscount(product.price, product.compare_at_price)

  return (
    <div className="group bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-all duration-300 flex flex-col">
      <Link href={`/products/${product.slug}`} className="relative aspect-square overflow-hidden">
        {product.image_url ? (
          <Image
            src={product.image_url}
            alt={product.name}
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-300"
          />
        ) : (
          <div className="w-full h-full bg-cream flex items-center justify-center text-6xl">
            🐟
          </div>
        )}

        {/* Discount Badge */}
        {discount > 0 && (
          <div className="absolute top-2 right-2 bg-red-kimleng text-white px-2 py-1 rounded-md text-sm font-bold">
            -{discount}%
          </div>
        )}

        {/* Featured Badge */}
        {product.is_featured && (
          <div className="absolute top-2 left-2 bg-gold text-brown px-2 py-1 rounded-md text-sm font-bold">
            Featured
          </div>
        )}

        {/* Low Stock Badge */}
        {product.stock > 0 && product.stock < 10 && (
          <div className="absolute bottom-2 left-2 bg-yellow-500 text-white px-2 py-1 rounded-md text-xs font-bold animate-pulse shadow-lg">
            Only {product.stock} left!
          </div>
        )}

        {/* Out of Stock Overlay */}
        {product.stock === 0 && (
          <div className="absolute inset-0 bg-brown/50 flex items-center justify-center">
            <div className="bg-white text-brown px-4 py-2 rounded-md text-lg font-bold">
              Out of Stock
            </div>
          </div>
        )}
      </Link>

      <div className="p-4 flex flex-col flex-grow">
        <Link href={`/products/${product.slug}`}>
          <h3 className="text-lg font-serif font-bold text-brown mb-2 group-hover:text-red-kimleng transition-colors line-clamp-2">
            {product.name}
          </h3>
        </Link>

        {product.description && (
          <p className="text-sm text-brown/70 mb-3 line-clamp-2">
            {product.description}
          </p>
        )}

        <div className="mt-auto">
          <div className="flex items-baseline gap-2 mb-3">
            <span className="text-xl font-bold text-red-kimleng">
              {formatPrice(product.price)}
            </span>
            {product.compare_at_price && product.compare_at_price > product.price && (
              <span className="text-sm text-brown/50 line-through">
                {formatPrice(product.compare_at_price)}
              </span>
            )}
          </div>

          {/* Stock Status */}
          {product.stock === 0 ? (
            <div className="text-sm text-red-kimleng font-medium">Out of Stock</div>
          ) : product.stock < 10 ? (
            <div className="text-sm text-gold font-medium mb-2">
              Only {product.stock} left!
            </div>
          ) : null}

          {/* Add to Cart Button */}
          {product.stock > 0 && onAddToCart && (
            <button
              onClick={(e) => {
                e.preventDefault()
                onAddToCart(product)
              }}
              className="w-full bg-red-kimleng text-white py-2 px-4 rounded-md hover:bg-red-dark transition-colors flex items-center justify-center gap-2 font-medium"
            >
              <ShoppingCart className="w-4 h-4" />
              Add to Cart
            </button>
          )}
        </div>
      </div>
    </div>
  )
}
