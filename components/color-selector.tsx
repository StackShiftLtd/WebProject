'use client'

import { useState } from 'react'

interface ColorSelectorProps {
  onColorChange?: (color: string) => void
  colors?: Array<{ name: string; value: string }>
}

export function ColorSelector({
  onColorChange,
  colors = [
    { name: 'Black', value: '#000000' },
    { name: 'White', value: '#ffffff' },
    { name: 'Navy', value: '#001f3f' },
    { name: 'Beige', value: '#f5e6d3' },
  ],
}: ColorSelectorProps) {
  const [selectedColor, setSelectedColor] = useState<string>(colors[0].name)

  const handleColorChange = (colorName: string) => {
    setSelectedColor(colorName)
    onColorChange?.(colorName)
  }

  return (
    <div className="space-y-3">
      <p className="font-serif text-sm font-normal text-foreground">Select Color</p>
      <div className="flex flex-wrap gap-3">
        {colors.map((color) => (
          <button
            key={color.name}
            onClick={() => handleColorChange(color.name)}
            className={`flex items-center gap-2 px-4 py-2 border rounded transition ${
              selectedColor === color.name
                ? 'border-foreground'
                : 'border-border hover:border-foreground'
            }`}
          >
            <div
              className="w-5 h-5 rounded-full border border-border"
              style={{ backgroundColor: color.value }}
            />
            <span className="text-sm text-foreground">{color.name}</span>
          </button>
        ))}
      </div>
    </div>
  )
}
