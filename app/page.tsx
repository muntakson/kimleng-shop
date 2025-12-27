import Link from 'next/link'
import { Navbar } from '@/components/layout/Navbar'
import { Footer } from '@/components/layout/Footer'
import { createClient } from '@/lib/supabase/server'
import { ProductCard } from '@/components/products/ProductCard'

export default async function HomePage() {
  const supabase = await createClient()

  // Fetch hero content
  const { data: heroContent } = await supabase
    .from('site_content')
    .select('*')
    .eq('key', 'hero')
    .eq('is_active', true)
    .single()

  // Fetch featured products
  const { data: featuredProducts } = await supabase
    .from('products')
    .select('*')
    .eq('is_featured', true)
    .eq('is_published', true)
    .limit(4)

  return (
    <>
      <Navbar />
      <main>
        {/* Hero Section */}
        <section className="relative bg-gradient-to-r from-cream to-cream-dark py-20">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl mx-auto text-center">
              <h1 className="text-5xl md:text-6xl font-serif font-bold text-brown mb-6 font-khmer">
                {heroContent?.title || 'Khmer Fish Fermented'}
              </h1>
              <p className="text-xl text-brown/80 mb-8">
                {heroContent?.subtitle ||
                  'Premium quality Fish Fermented (Cambodian fish) and traditional Khmer food products'}
              </p>
              <p className="text-lg text-brown/70 mb-10">
                {heroContent?.content || 'Authentic flavors delivered to your doorstep'}
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link
                  href="/products"
                  className="bg-red-kimleng text-white px-8 py-4 rounded-md hover:bg-red-dark transition-all text-lg font-medium shadow-lg hover:shadow-xl transform hover:-translate-y-1"
                >
                  Shop Now
                </Link>
                <Link
                  href="/about"
                  className="bg-white text-brown border-2 border-brown px-8 py-4 rounded-md hover:bg-brown hover:text-white transition-all text-lg font-medium shadow-lg"
                >
                  Learn More
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Featured Products */}
        {featuredProducts && featuredProducts.length > 0 && (
          <section className="py-16 bg-white">
            <div className="container mx-auto px-4">
              <div className="text-center mb-12">
                <h2 className="text-4xl font-serif font-bold text-brown mb-4">
                  Featured Products
                </h2>
                <p className="text-lg text-brown/70">
                  Discover our premium selection of traditional Khmer delicacies
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {featuredProducts.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>

              <div className="text-center mt-10">
                <Link
                  href="/products"
                  className="inline-block bg-gold text-brown px-8 py-3 rounded-md hover:bg-gold-dark transition-colors text-lg font-medium"
                >
                  View All Products
                </Link>
              </div>
            </div>
          </section>
        )}

        {/* Features */}
        <section className="py-16 bg-cream">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="text-center">
                <div className="text-5xl mb-4">🎁</div>
                <h3 className="text-xl font-serif font-bold text-brown mb-2">
                  Premium Quality
                </h3>
                <p className="text-brown/70">
                  Authentic Cambodian ingredients and traditional recipes
                </p>
              </div>
              <div className="text-center">
                <div className="text-5xl mb-4">🚚</div>
                <h3 className="text-xl font-serif font-bold text-brown mb-2">
                  Fast Delivery
                </h3>
                <p className="text-brown/70">
                  Fresh products delivered to your doorstep nationwide
                </p>
              </div>
              <div className="text-center">
                <div className="text-5xl mb-4">💯</div>
                <h3 className="text-xl font-serif font-bold text-brown mb-2">
                  100% Satisfaction
                </h3>
                <p className="text-brown/70">
                  Quality guaranteed or your money back
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 bg-gradient-to-r from-red-kimleng to-red-dark text-white">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-4xl font-serif font-bold mb-6">
              Ready to Experience Authentic Khmer Flavors?
            </h2>
            <p className="text-xl mb-8 opacity-90">
              Join thousands of satisfied customers enjoying traditional Cambodian cuisine
            </p>
            <Link
              href="/products"
              className="inline-block bg-gold text-brown px-10 py-4 rounded-md hover:bg-gold-dark transition-all text-lg font-bold shadow-xl transform hover:scale-105"
            >
              Start Shopping
            </Link>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
