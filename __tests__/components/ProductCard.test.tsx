import { describe, it, expect, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { ProductCard } from '@/components/products/ProductCard'
import type { Product } from '@/types'

const mockProduct: Product = {
  id: '1',
  name: 'Test Product',
  slug: 'test-product',
  description: 'Test description',
  price: 10.0,
  compare_at_price: null,
  image_url: null,
  images: null,
  category: 'Test Category',
  stock: 100,
  is_published: true,
  is_featured: false,
  metadata: null,
  created_at: '2024-01-01',
  updated_at: '2024-01-01',
}

describe('ProductCard', () => {
  it('should render product information correctly', () => {
    render(<ProductCard product={mockProduct} />)

    expect(screen.getByText('Test Product')).toBeInTheDocument()
    expect(screen.getByText('Test description')).toBeInTheDocument()
    expect(screen.getByText('$10.00')).toBeInTheDocument()
  })

  it('should show discount badge when compare_at_price is higher', () => {
    const discountedProduct = {
      ...mockProduct,
      price: 8.0,
      compare_at_price: 10.0,
    }

    render(<ProductCard product={discountedProduct} />)

    expect(screen.getByText('-20%')).toBeInTheDocument()
    expect(screen.getByText('$8.00')).toBeInTheDocument()
    expect(screen.getByText('$10.00')).toBeInTheDocument()
  })

  it('should show featured badge when product is featured', () => {
    const featuredProduct = { ...mockProduct, is_featured: true }

    render(<ProductCard product={featuredProduct} />)

    expect(screen.getByText('Featured')).toBeInTheDocument()
  })

  it('should show low stock warning when stock is low', () => {
    const lowStockProduct = { ...mockProduct, stock: 5 }

    render(<ProductCard product={lowStockProduct} />)

    expect(screen.getByText('Only 5 left!')).toBeInTheDocument()
  })

  it('should show out of stock when stock is 0', () => {
    const outOfStockProduct = { ...mockProduct, stock: 0 }

    render(<ProductCard product={outOfStockProduct} />)

    expect(screen.getByText('Out of Stock')).toBeInTheDocument()
  })

  it('should call onAddToCart when add to cart button is clicked', async () => {
    const onAddToCart = vi.fn()
    const user = userEvent.setup()

    render(<ProductCard product={mockProduct} onAddToCart={onAddToCart} />)

    const addButton = screen.getByText('Add to Cart')
    await user.click(addButton)

    expect(onAddToCart).toHaveBeenCalledWith(mockProduct)
  })

  it('should not show add to cart button when stock is 0', () => {
    const outOfStockProduct = { ...mockProduct, stock: 0 }
    const onAddToCart = vi.fn()

    render(
      <ProductCard product={outOfStockProduct} onAddToCart={onAddToCart} />
    )

    expect(screen.queryByText('Add to Cart')).not.toBeInTheDocument()
  })

  it('should not show add to cart button when onAddToCart is not provided', () => {
    render(<ProductCard product={mockProduct} />)

    expect(screen.queryByText('Add to Cart')).not.toBeInTheDocument()
  })
})
