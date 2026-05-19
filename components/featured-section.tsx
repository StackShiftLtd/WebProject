'use client'

import { ProductCard } from './product-card'
import Link from 'next/link'

const FEATURED_PRODUCTS = [
  {
    id: '1',
    title: 'Premium Silk Blouse',
    price: 89.99,
    originalPrice: 129.99,
    category: 'Tops',
    image: '/products/chikankari-1.jpg',
  },
  {
    id: '2',
    title: 'Classic Tailored Pants',
    price: 119.99,
    originalPrice: 159.99,
    category: 'Bottoms',
    image: '/products/pret-1.jpg',
  },
  {
    id: '3',
    title: 'Elegant Evening Dress',
    price: 199.99,
    originalPrice: 299.99,
    category: 'Dresses',
    image: '/products/designer-1.jpg',
  },
  {
    id: '4',
    title: 'Luxe Wool Coat',
    price: 249.99,
    originalPrice: 349.99,
    category: 'Outerwear',
    image: '/products/designer-2.jpg',
  },
]

export function FeaturedSection() {
  return (
    <section className="py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-12">
          <div>
            <h2 className="font-serif text-4xl font-normal text-foreground mb-2">
              Featured Collection
            </h2>
            <p className="text-muted-foreground">
              Discover our handpicked selection of premium styles
            </p>
          </div>
          <Link
            href="/shop"
            className="hidden sm:inline text-foreground hover:text-muted-foreground transition font-medium"
          >
            View All →
          </Link>
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {FEATURED_PRODUCTS.map((product) => (
            <ProductCard
              key={product.id}
              id={product.id}
              title={product.title}
              price={product.price}
              originalPrice={product.originalPrice}
              category={product.category}
              image={product.image}
            />
          ))}
        </div>

        {/* Mobile View All */}
        <div className="sm:hidden">
          <Link
            href="/shop"
            className="block text-center text-foreground hover:text-muted-foreground transition font-medium py-4 border-t border-border"
          >
            View All Collection →
          </Link>
        </div>
      </div>
    </section>
  )
}
