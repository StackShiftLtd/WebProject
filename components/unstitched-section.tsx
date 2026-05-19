'use client'

import Link from 'next/link'
import { ProductCard } from './product-card'

const unstitchedProducts = [
  {
    id: 1,
    name: 'Elegant Chikankari Lawn',
    price: 'Rs. 3,499',
    originalPrice: 'Rs. 4,999',
    image: '/products/chikankari-1.jpg',
    category: 'Unstitched',
  },
  {
    id: 2,
    name: 'Classic Floral Unstitched',
    price: 'Rs. 3,299',
    originalPrice: 'Rs. 4,699',
    image: '/products/unstitched-1.jpg',
    category: 'Unstitched',
  },
  {
    id: 3,
    name: 'Premium Khaddar Suit',
    price: 'Rs. 4,499',
    originalPrice: 'Rs. 6,299',
    image: '/products/unstitched-2.jpg',
    category: 'Unstitched',
  },
  {
    id: 4,
    name: 'Luxe Embroidered Lawn',
    price: 'Rs. 3,799',
    originalPrice: 'Rs. 5,499',
    image: '/products/chikankari-2.jpg',
    category: 'Unstitched',
  },
]

export function UnstitchedSection() {
  return (
    <section className="bg-background py-12 md:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between mb-12">
          <h2 className="font-serif text-4xl md:text-5xl font-normal text-foreground">
            Unstitched Collection
          </h2>
          <Link
            href="/shop?category=unstitched"
            className="text-foreground hover:text-muted-foreground font-normal text-sm tracking-wide underline"
          >
            View All
          </Link>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
          {unstitchedProducts.map((product) => (
            <ProductCard
              key={product.id}
              id={product.id}
              name={product.name}
              price={product.price}
              originalPrice={product.originalPrice}
              image={product.image}
              category={product.category}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
