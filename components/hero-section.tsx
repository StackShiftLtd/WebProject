import Link from 'next/link'
import { ArrowRight } from 'lucide-react'

export function HeroSection() {
  return (
    <section className="min-h-screen bg-gradient-to-b from-background to-secondary/20 flex items-center">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="space-y-8">
            <div>
              <h1 className="font-serif text-5xl lg:text-6xl font-normal text-foreground leading-tight mb-6">
                Real Fashion,
                <br />
                Real Prices
              </h1>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Discover premium quality fashion at exceptional prices. Elevate your wardrobe with our curated collection of timeless pieces and contemporary styles.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                href="/shop"
                className="inline-flex items-center justify-center gap-2 bg-primary text-primary-foreground px-8 py-3 rounded hover:bg-primary/90 transition"
              >
                Shop Now
                <ArrowRight size={18} />
              </Link>
              <Link
                href="/new-arrivals"
                className="inline-flex items-center justify-center gap-2 bg-secondary text-foreground px-8 py-3 rounded hover:bg-secondary/80 transition"
              >
                New Arrivals
              </Link>
            </div>

            <div className="flex gap-8 pt-4">
              <div>
                <p className="text-2xl font-serif font-normal text-foreground">1000+</p>
                <p className="text-sm text-muted-foreground">Products</p>
              </div>
              <div>
                <p className="text-2xl font-serif font-normal text-foreground">50k+</p>
                <p className="text-sm text-muted-foreground">Happy Customers</p>
              </div>
              <div>
                <p className="text-2xl font-serif font-normal text-foreground">Free</p>
                <p className="text-sm text-muted-foreground">Shipping</p>
              </div>
            </div>
          </div>

          {/* Right Image */}
          <div className="hidden lg:block">
            <div className="aspect-square bg-secondary/30 rounded flex items-center justify-center">
              <div className="text-center">
                <p className="text-muted-foreground">Featured Collection Image</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
