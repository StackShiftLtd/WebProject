'use client'

import Link from 'next/link'
import { ProductCard } from './product-card'

const newArrivals = [
  {
    id: 10,
    name: 'Fresh Lawn Collection',
    price: 'Rs. 2,999',
    originalPrice: 'Rs. 4,299',
    image: '/products/pret-1.jpg',
    category: 'New Arrivals',
  },
  {
    id: 11,
    name: 'Minimal Khaddar',
    price: 'Rs. 3,199',
    originalPrice: 'Rs. 4,599',
    image: '/products/signature-pret-1.jpg',
    category: 'New Arrivals',
  },
  {
    id: 12,
    name: 'Trendy Print Suit',
    price: 'Rs. 3,499',
    originalPrice: 'Rs. 4,999',
    image: '/products/western-1.jpg',
    category: 'New Arrivals',
  },
  {
    id: 13,
    name: 'Essential Formal',
    price: 'Rs. 4,199',
    originalPrice: 'Rs. 5,999',
    image: '/products/designer-1.jpg',
    category: 'New Arrivals',
  },
]

export function NewArrivalsSection() {
  return (
    <section className="bg-secondary/10 py-12 md:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between mb-12">
          <h2 className="font-serif text-4xl md:text-5xl font-normal text-foreground">
            New Arrivals
          </h2>
          <Link
            href="/shop?sort=new"
            className="text-foreground hover:text-muted-foreground font-normal text-sm tracking-wide underline"
          >
            View All
          </Link>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
          {newArrivals.map((product) => (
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
