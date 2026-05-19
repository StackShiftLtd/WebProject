'use client'

import { useState } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'

interface ImageGalleryProps {
  images?: string[]
}

export function ImageGallery({ images = ['Image 1', 'Image 2', 'Image 3', 'Image 4'] }: ImageGalleryProps) {
  const [currentIndex, setCurrentIndex] = useState(0)

  const goToPrevious = () => {
    setCurrentIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1))
  }

  const goToNext = () => {
    setCurrentIndex((prev) => (prev === images.length - 1 ? 0 : prev + 1))
  }

  return (
    <div className="space-y-4">
      {/* Main Image */}
      <div className="aspect-square bg-secondary/30 rounded flex items-center justify-center relative overflow-hidden group">
        <div className="text-center text-muted-foreground">{images[currentIndex]}</div>

        {/* Navigation Arrows */}
        <button
          onClick={goToPrevious}
          className="absolute left-4 top-1/2 -translate-y-1/2 bg-background rounded-full p-2 opacity-0 group-hover:opacity-100 transition"
        >
          <ChevronLeft size={20} className="text-foreground" />
        </button>
        <button
          onClick={goToNext}
          className="absolute right-4 top-1/2 -translate-y-1/2 bg-background rounded-full p-2 opacity-0 group-hover:opacity-100 transition"
        >
          <ChevronRight size={20} className="text-foreground" />
        </button>

        {/* Image Counter */}
        <div className="absolute bottom-4 right-4 bg-background rounded px-3 py-1 text-xs text-foreground">
          {currentIndex + 1} / {images.length}
        </div>
      </div>

      {/* Thumbnail Strip */}
      <div className="flex gap-2 overflow-x-auto pb-2">
        {images.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentIndex(index)}
            className={`flex-shrink-0 w-16 h-16 rounded border-2 transition ${
              currentIndex === index
                ? 'border-foreground'
                : 'border-border hover:border-foreground'
            }`}
          >
            <div className="w-full h-full bg-secondary/30 flex items-center justify-center text-xs text-muted-foreground">
              {index + 1}
            </div>
          </button>
        ))}
      </div>
    </div>
  )
}
