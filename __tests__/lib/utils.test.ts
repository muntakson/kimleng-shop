import { describe, it, expect } from 'vitest'
import { formatPrice, formatDate, calculateDiscount, cn } from '@/lib/utils'

describe('formatPrice', () => {
  it('should format price correctly', () => {
    expect(formatPrice(10)).toBe('$10.00')
    expect(formatPrice(10.5)).toBe('$10.50')
    expect(formatPrice(1000)).toBe('$1,000.00')
    expect(formatPrice(0)).toBe('$0.00')
  })
})

describe('formatDate', () => {
  it('should format date correctly', () => {
    const date = '2024-01-15T10:30:00Z'
    const formatted = formatDate(date)
    expect(formatted).toMatch(/Jan/)
    expect(formatted).toMatch(/15/)
    expect(formatted).toMatch(/2024/)
  })
})

describe('calculateDiscount', () => {
  it('should calculate discount percentage correctly', () => {
    expect(calculateDiscount(80, 100)).toBe(20)
    expect(calculateDiscount(50, 100)).toBe(50)
    expect(calculateDiscount(100, 100)).toBe(0)
    expect(calculateDiscount(100, 80)).toBe(0) // No discount if current price higher
    expect(calculateDiscount(100, null)).toBe(0)
    expect(calculateDiscount(100, undefined)).toBe(0)
  })
})

describe('cn', () => {
  it('should merge classnames correctly', () => {
    expect(cn('foo', 'bar')).toBe('foo bar')
    expect(cn('foo', { bar: true })).toBe('foo bar')
    expect(cn('foo', { bar: false })).toBe('foo')
    expect(cn('px-2 py-1', 'px-4')).toBe('py-1 px-4') // tailwind-merge should handle conflicts
  })
})
