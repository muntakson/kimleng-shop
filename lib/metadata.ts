import { Metadata } from 'next'

interface SiteConfig {
  name: string
  description: string
  url: string
  ogImage: string
  keywords: string[]
}

export const siteConfig: SiteConfig = {
  name: 'Kimleng Shop - Authentic Khmer Products',
  description: 'Discover authentic Cambodian products including traditional prahok, dried fish, and more. Quality guaranteed with fast delivery across Cambodia.',
  url: 'https://shop.kimleng.org',
  ogImage: 'https://shop.kimleng.org/og-image.jpg',
  keywords: [
    'Cambodian products',
    'Khmer food',
    'prahok',
    'dried fish',
    'Cambodian e-commerce',
    'authentic Khmer products',
    'Cambodia shopping',
  ],
}

export function generateMetadata({
  title,
  description,
  image,
  url,
  keywords,
  noIndex = false,
}: {
  title?: string
  description?: string
  image?: string
  url?: string
  keywords?: string[]
  noIndex?: boolean
}): Metadata {
  const metaTitle = title ? `${title} | ${siteConfig.name}` : siteConfig.name
  const metaDescription = description || siteConfig.description
  const metaImage = image || siteConfig.ogImage
  const metaUrl = url ? `${siteConfig.url}${url}` : siteConfig.url
  const metaKeywords = keywords || siteConfig.keywords

  return {
    title: metaTitle,
    description: metaDescription,
    keywords: metaKeywords,
    authors: [{ name: 'Kimleng Shop' }],
    creator: 'Kimleng Shop',
    publisher: 'Kimleng Shop',
    robots: noIndex
      ? {
          index: false,
          follow: false,
        }
      : {
          index: true,
          follow: true,
          googleBot: {
            index: true,
            follow: true,
            'max-video-preview': -1,
            'max-image-preview': 'large',
            'max-snippet': -1,
          },
        },
    openGraph: {
      type: 'website',
      locale: 'en_US',
      alternateLocale: ['km_KH'],
      url: metaUrl,
      title: metaTitle,
      description: metaDescription,
      siteName: siteConfig.name,
      images: [
        {
          url: metaImage,
          width: 1200,
          height: 630,
          alt: metaTitle,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: metaTitle,
      description: metaDescription,
      images: [metaImage],
      creator: '@kimlengshop',
    },
    alternates: {
      canonical: metaUrl,
    },
    verification: {
      google: 'your-google-verification-code',
    },
  }
}

export function generateProductMetadata({
  name,
  description,
  price,
  image,
  slug,
  category,
}: {
  name: string
  description?: string
  price: number
  image?: string
  slug: string
  category?: string
}): Metadata {
  const title = name
  const metaDescription =
    description ||
    `Buy ${name} at Kimleng Shop. Authentic Cambodian products with quality guaranteed.`
  const metaImage = image || siteConfig.ogImage
  const url = `/products/${slug}`

  return {
    ...generateMetadata({
      title,
      description: metaDescription,
      image: metaImage,
      url,
      keywords: [
        name,
        category || 'Cambodian products',
        'buy online Cambodia',
        'authentic Khmer products',
      ],
    }),
    openGraph: {
      type: 'website',
      locale: 'en_US',
      url: `${siteConfig.url}${url}`,
      title: `${title} | ${siteConfig.name}`,
      description: metaDescription,
      siteName: siteConfig.name,
      images: [
        {
          url: metaImage,
          width: 1200,
          height: 630,
          alt: name,
        },
      ],
    },
  }
}

// JSON-LD structured data for products
export function generateProductJsonLd(product: {
  name: string
  description?: string
  price: number
  image?: string
  slug: string
  category?: string
  stock: number
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: product.name,
    description: product.description,
    image: product.image || siteConfig.ogImage,
    url: `${siteConfig.url}/products/${product.slug}`,
    sku: product.slug,
    category: product.category,
    offers: {
      '@type': 'Offer',
      url: `${siteConfig.url}/products/${product.slug}`,
      priceCurrency: 'USD',
      price: product.price,
      availability:
        product.stock > 0
          ? 'https://schema.org/InStock'
          : 'https://schema.org/OutOfStock',
      seller: {
        '@type': 'Organization',
        name: 'Kimleng Shop',
      },
    },
  }
}

// JSON-LD for organization
export function generateOrganizationJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'Kimleng Shop',
    url: siteConfig.url,
    logo: `${siteConfig.url}/logo.png`,
    description: siteConfig.description,
    sameAs: [
      'https://facebook.com/kimlengshop',
      'https://instagram.com/kimlengshop',
    ],
    contactPoint: {
      '@type': 'ContactPoint',
      telephone: '+855-12-345-678',
      contactType: 'Customer Service',
      areaServed: 'KH',
      availableLanguage: ['English', 'Khmer'],
    },
  }
}
