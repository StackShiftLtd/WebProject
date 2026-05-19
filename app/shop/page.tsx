'use client'

import { useState } from 'react'
import { Navbar } from '@/components/navbar'
import { Footer } from '@/components/footer'
import { ProductCard } from '@/components/product-card'
import { ShopFilters, type FilterState } from '@/components/shop-filters'
import { ChevronDown } from 'lucide-react'

const ALL_PRODUCTS = [
  { id: '1', title: 'Premium Silk Blouse', price: 89.99, originalPrice: 129.99, category: 'Tops', image: '/products/silk-blouse.jpg' },
  { id: '2', title: 'Classic Tailored Pants', price: 119.99, originalPrice: 159.99, category: 'Bottoms', image: '/products/tailored-pants.jpg' },
  { id: '3', title: 'Elegant Evening Dress', price: 199.99, originalPrice: 299.99, category: 'Dresses', image: '/products/evening-dress.jpg' },
  { id: '4', title: 'Luxe Wool Coat', price: 249.99, originalPrice: 349.99, category: 'Outerwear', image: '/products/wool-coat.jpg' },
  { id: '5', title: 'Silk Camisole', price: 54.99, originalPrice: 79.99, category: 'Tops', image: '/products/camisole.jpg' },
  { id: '6', title: 'Wide-Leg Trousers', price: 139.99, originalPrice: 199.99, category: 'Bottoms', image: '/products/wide-leg-trousers.jpg' },
  { id: '7', title: 'Midi Summer Dress', price: 99.99, originalPrice: 149.99, category: 'Dresses', image: '/products/summer-dress.jpg' },
  { id: '8', title: 'Cashmere Sweater', price: 179.99, originalPrice: 249.99, category: 'Tops', image: '/products/cashmere-sweater.jpg' },
  { id: '9', title: 'Leather Accessories', price: 79.99, originalPrice: 119.99, category: 'Accessories', image: '/products/leather-accessories.jpg' },
  { id: '10', title: 'Blazer Jacket', price: 169.99, originalPrice: 249.99, category: 'Outerwear', image: '/products/blazer-jacket.jpg' },
  { id: '11', title: 'Slip Dress', price: 89.99, originalPrice: 129.99, category: 'Dresses', image: '/products/slip-dress.jpg' },
  { id: '12', title: 'Linen Shirt', price: 69.99, originalPrice: 99.99, category: 'Tops', image: '/products/linen-shirt.jpg' },
]

type SortOption = 'newest' | 'price-low' | 'price-high' | 'popular'

export default function ShopPage() {
  const [filters, setFilters] = useState<FilterState>({
    categories: [],
    priceRange: [0, 500],
    sizes: [],
  })
  const [sortBy, setSortBy] = useState<SortOption>('newest')

  const filteredProducts = ALL_PRODUCTS.filter((product) => {
    const categoryMatch = filters.categories.length === 0 || filters.categories.includes(product.category)
    const priceMatch = product.price >= filters.priceRange[0] && product.price <= filters.priceRange[1]
    return categoryMatch && priceMatch
  })

  const sortedProducts = [...filteredProducts].sort((a, b) => {
    switch (sortBy) {
      case 'price-low':
        return a.price - b.price
      case 'price-high':
        return b.price - a.price
      case 'popular':
        return b.price - a.price // Mock popularity
      default:
        return 0
    }
  })

  return (
    <main className="min-h-screen bg-background">
      <Navbar />

      {/* Page Header */}
      <section className="bg-secondary/30 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="font-serif text-4xl font-normal text-foreground mb-2">Shop</h1>
          <p className="text-muted-foreground">Discover our complete collection</p>
        </div>
      </section>

      {/* Shop Content */}
      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex gap-8">
            {/* Sidebar - Filters */}
            <aside className="hidden lg:block w-64 flex-shrink-0">
              <ShopFilters onFilterChange={setFilters} />
            </aside>

            {/* Main Content */}
            <div className="flex-1">
              {/* Sort Bar */}
              <div className="flex items-center justify-between mb-8 pb-6 border-b border-border">
                <p className="text-sm text-muted-foreground">
                  Showing {sortedProducts.length} products
                </p>
                <div className="flex items-center gap-2">
                  <label className="text-sm text-foreground">Sort:</label>
                  <div className="relative">
                    <select
                      value={sortBy}
                      onChange={(e) => setSortBy(e.target.value as SortOption)}
                      className="appearance-none bg-background border border-border rounded px-3 py-2 pr-8 text-sm text-foreground"
                    >
                      <option value="newest">Newest</option>
                      <option value="price-low">Price: Low to High</option>
                      <option value="price-high">Price: High to Low</option>
                      <option value="popular">Most Popular</option>
                    </select>
                    <ChevronDown
                      size={16}
                      className="absolute right-2 top-2.5 text-muted-foreground pointer-events-none"
                    />
                  </div>
                </div>
              </div>

              {/* Products Grid */}
              {sortedProducts.length > 0 ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                  {sortedProducts.map((product) => (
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
              ) : (
                <div className="text-center py-12">
                  <p className="text-muted-foreground mb-4">No products found matching your filters</p>
                  <button
                    onClick={() => setFilters({ categories: [], priceRange: [0, 500], sizes: [] })}
                    className="text-foreground hover:text-muted-foreground transition"
                  >
                    Reset filters
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
