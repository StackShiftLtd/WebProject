'use client'

import { useState } from 'react'

interface SizeSelectorProps {
  onSizeChange?: (size: string) => void
  sizes?: string[]
}

export function SizeSelector({ onSizeChange, sizes = ['XS', 'S', 'M', 'L', 'XL', 'XXL'] }: SizeSelectorProps) {
  const [selectedSize, setSelectedSize] = useState<string | null>(null)

  const handleSizeChange = (size: string) => {
    setSelectedSize(size)
    onSizeChange?.(size)
  }

  return (
    <div className="space-y-3">
      <p className="font-serif text-sm font-normal text-foreground">Select Size</p>
      <div className="flex flex-wrap gap-2">
        {sizes.map((size) => (
          <button
            key={size}
            onClick={() => handleSizeChange(size)}
            className={`px-4 py-2 border rounded transition ${
              selectedSize === size
                ? 'border-foreground bg-foreground text-background'
                : 'border-border text-foreground hover:border-foreground'
            }`}
          >
            {size}
          </button>
        ))}
      </div>
    </div>
  )
}
