import Link from 'next/link'
import { Heart } from 'lucide-react'
import { useState } from 'react'

interface ProductCardProps {
  id: string | number
  name: string
  title?: string
  price: number | string
  originalPrice?: number | string
  image: string
  category: string
}

export function ProductCard({ id, name, title, price, originalPrice, image, category }: ProductCardProps) {
  const [isFavorited, setIsFavorited] = useState(false)
  
  // Handle both string and number prices
  const priceValue = typeof price === 'string' ? parseFloat(price.replace(/[^\d.-]/g, '')) : price
  const originalPriceValue = originalPrice ? (typeof originalPrice === 'string' ? parseFloat(originalPrice.replace(/[^\d.-]/g, '')) : originalPrice) : undefined
  const discount = originalPriceValue ? Math.round(((originalPriceValue - priceValue) / originalPriceValue) * 100) : 0

  return (
    <Link href={`/product/${id}`}>
      <div className="group cursor-pointer">
        {/* Image Container */}
        <div className="aspect-square bg-secondary/30 rounded mb-4 relative overflow-hidden">
          {image && (
            <img
              src={image}
              alt={name || title}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
            />
          )}
          {!image && (
            <div className="absolute inset-0 flex items-center justify-center text-muted-foreground">
              <p>Product Image</p>
            </div>
          )}
          
          {/* Discount Badge */}
          {discount > 0 && (
            <div className="absolute top-4 left-4 bg-destructive text-destructive-foreground px-3 py-1 rounded text-sm font-medium">
              -{discount}%
            </div>
          )}

          {/* Favorite Button */}
          <button
            onClick={(e) => {
              e.preventDefault()
              setIsFavorited(!isFavorited)
            }}
            className="absolute top-4 right-4 p-2 bg-background rounded-full hover:bg-secondary transition"
          >
            <Heart
              size={20}
              className={isFavorited ? 'fill-destructive text-destructive' : 'text-foreground'}
            />
          </button>
        </div>

        {/* Content */}
        <div className="space-y-2">
          <p className="text-xs text-muted-foreground uppercase tracking-wide">{category}</p>
          <h3 className="font-serif text-lg font-normal text-foreground group-hover:text-muted-foreground transition line-clamp-2">
            {name || title}
          </h3>
          
          {/* Price */}
          <div className="flex items-baseline gap-2">
            {typeof price === 'string' ? (
              <>
                <p className="font-serif text-lg text-foreground">{price}</p>
                {originalPrice && (
                  <p className="text-sm text-muted-foreground line-through">
                    {originalPrice}
                  </p>
                )}
              </>
            ) : (
              <>
                <p className="font-serif text-lg text-foreground">${priceValue.toFixed(2)}</p>
                {originalPriceValue && (
                  <p className="text-sm text-muted-foreground line-through">
                    ${originalPriceValue.toFixed(2)}
                  </p>
                )}
              </>
            )}
          </div>
        </div>
      </div>
    </Link>
  )
}
