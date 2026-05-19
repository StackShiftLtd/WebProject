'use client'

import { useState } from 'react'
import { ChevronDown } from 'lucide-react'

interface ShopFiltersProps {
  onFilterChange?: (filters: FilterState) => void
}

export interface FilterState {
  categories: string[]
  priceRange: [number, number]
  sizes: string[]
}

export function ShopFilters({ onFilterChange }: ShopFiltersProps) {
  const [filters, setFilters] = useState<FilterState>({
    categories: [],
    priceRange: [0, 500],
    sizes: [],
  })

  const [expandedSections, setExpandedSections] = useState<Record<string, boolean>>({
    category: true,
    price: true,
    size: true,
  })

  const toggleSection = (section: string) => {
    setExpandedSections((prev) => ({
      ...prev,
      [section]: !prev[section],
    }))
  }

  const handleCategoryChange = (category: string) => {
    const newCategories = filters.categories.includes(category)
      ? filters.categories.filter((c) => c !== category)
      : [...filters.categories, category]
    const newFilters = { ...filters, categories: newCategories }
    setFilters(newFilters)
    onFilterChange?.(newFilters)
  }

  const handleSizeChange = (size: string) => {
    const newSizes = filters.sizes.includes(size)
      ? filters.sizes.filter((s) => s !== size)
      : [...filters.sizes, size]
    const newFilters = { ...filters, sizes: newSizes }
    setFilters(newFilters)
    onFilterChange?.(newFilters)
  }

  return (
    <div className="space-y-6">
      {/* Category Filter */}
      <div className="border-b border-border pb-6">
        <button
          onClick={() => toggleSection('category')}
          className="w-full flex items-center justify-between py-2"
        >
          <h3 className="font-serif text-sm font-normal text-foreground">Category</h3>
          <ChevronDown
            size={18}
            className={`text-muted-foreground transition ${
              expandedSections.category ? '' : '-rotate-90'
            }`}
          />
        </button>
        {expandedSections.category && (
          <div className="mt-4 space-y-3">
            {['Tops', 'Bottoms', 'Dresses', 'Outerwear', 'Accessories'].map((category) => (
              <label key={category} className="flex items-center gap-3 cursor-pointer">
                <input
                  type="checkbox"
                  checked={filters.categories.includes(category)}
                  onChange={() => handleCategoryChange(category)}
                  className="w-4 h-4 rounded"
                />
                <span className="text-sm text-foreground">{category}</span>
              </label>
            ))}
          </div>
        )}
      </div>

      {/* Price Filter */}
      <div className="border-b border-border pb-6">
        <button
          onClick={() => toggleSection('price')}
          className="w-full flex items-center justify-between py-2"
        >
          <h3 className="font-serif text-sm font-normal text-foreground">Price</h3>
          <ChevronDown
            size={18}
            className={`text-muted-foreground transition ${
              expandedSections.price ? '' : '-rotate-90'
            }`}
          />
        </button>
        {expandedSections.price && (
          <div className="mt-4 space-y-4">
            <div>
              <input
                type="range"
                min="0"
                max="500"
                value={filters.priceRange[1]}
                onChange={(e) => {
                  const newFilters = {
                    ...filters,
                    priceRange: [filters.priceRange[0], parseInt(e.target.value)],
                  }
                  setFilters(newFilters)
                  onFilterChange?.(newFilters)
                }}
                className="w-full"
              />
            </div>
            <div className="text-sm text-muted-foreground">
              $0 - ${filters.priceRange[1]}
            </div>
          </div>
        )}
      </div>

      {/* Size Filter */}
      <div className="border-b border-border pb-6">
        <button
          onClick={() => toggleSection('size')}
          className="w-full flex items-center justify-between py-2"
        >
          <h3 className="font-serif text-sm font-normal text-foreground">Size</h3>
          <ChevronDown
            size={18}
            className={`text-muted-foreground transition ${
              expandedSections.size ? '' : '-rotate-90'
            }`}
          />
        </button>
        {expandedSections.size && (
          <div className="mt-4 space-y-3">
            {['XS', 'S', 'M', 'L', 'XL', 'XXL'].map((size) => (
              <label key={size} className="flex items-center gap-3 cursor-pointer">
                <input
                  type="checkbox"
                  checked={filters.sizes.includes(size)}
                  onChange={() => handleSizeChange(size)}
                  className="w-4 h-4 rounded"
                />
                <span className="text-sm text-foreground">{size}</span>
              </label>
            ))}
          </div>
        )}
      </div>

      {/* Reset Button */}
      <button
        onClick={() => {
          const newFilters = {
            categories: [],
            priceRange: [0, 500],
            sizes: [],
          }
          setFilters(newFilters)
          onFilterChange?.(newFilters)
        }}
        className="w-full py-2 text-sm text-foreground hover:text-muted-foreground transition border border-border rounded hover:bg-secondary/30"
      >
        Reset Filters
      </button>
    </div>
  )
}
