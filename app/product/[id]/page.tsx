'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Navbar } from '@/components/navbar'
import { Footer } from '@/components/footer'
import { ImageGallery } from '@/components/image-gallery'
import { SizeSelector } from '@/components/size-selector'
import { ColorSelector } from '@/components/color-selector'
import { useCart } from '@/context/cart-context'
import { Heart, Share2, Star, Check } from 'lucide-react'

const PRODUCT_DETAILS = {
  id: '1',
  title: 'Premium Silk Blouse',
  price: 89.99,
  originalPrice: 129.99,
  rating: 4.8,
  reviews: 124,
  category: 'Tops',
  description:
    'Experience luxury in this beautifully crafted silk blouse. Made from 100% pure mulberry silk, this piece features a timeless design that works for any occasion. The smooth drape and natural sheen make it a versatile addition to your wardrobe.',
  features: [
    '100% pure mulberry silk',
    'Machine washable',
    'Classic fit',
    'Breathable fabric',
    'Hypoallergenic',
  ],
  inStock: true,
  availability: 'In Stock - Ships in 1-2 business days',
}

export default function ProductPage() {
  const [quantity, setQuantity] = useState(1)
  const [isFavorited, setIsFavorited] = useState(false)
  const [selectedSize, setSelectedSize] = useState<string | null>(null)
  const [selectedColor, setSelectedColor] = useState<string | null>(null)
  const [isAdded, setIsAdded] = useState(false)
  const { addToCart } = useCart()
  const router = useRouter()

  const handleAddToCart = () => {
    if (!selectedSize) {
      alert('Please select a size')
      return
    }

    addToCart({
      id: PRODUCT_DETAILS.id,
      name: PRODUCT_DETAILS.title,
      price: PRODUCT_DETAILS.price,
      originalPrice: PRODUCT_DETAILS.originalPrice,
      quantity,
      size: selectedSize,
      color: selectedColor || 'Default',
      image: '/products/chikankari-1.jpg',
    })

    setIsAdded(true)
    setTimeout(() => setIsAdded(false), 2000)
  }

  const handleGoToCart = () => {
    router.push('/cart')
  }

  return (
    <main className="min-h-screen bg-background">
      <Navbar />

      {/* Product Content */}
      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Breadcrumb */}
          <p className="text-sm text-muted-foreground mb-8">
            Home / Shop / {PRODUCT_DETAILS.category} / {PRODUCT_DETAILS.title}
          </p>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Left - Image Gallery */}
            <div>
              <ImageGallery />
            </div>

            {/* Right - Product Info */}
            <div className="space-y-6">
              {/* Title & Rating */}
              <div className="space-y-3">
                <p className="text-xs text-muted-foreground uppercase tracking-wide">
                  {PRODUCT_DETAILS.category}
                </p>
                <h1 className="font-serif text-4xl font-normal text-foreground">
                  {PRODUCT_DETAILS.title}
                </h1>

                {/* Rating */}
                <div className="flex items-center gap-2">
                  <div className="flex items-center gap-1">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        size={16}
                        className={i < Math.floor(PRODUCT_DETAILS.rating) ? 'fill-foreground' : 'text-border'}
                      />
                    ))}
                  </div>
                  <p className="text-sm text-muted-foreground">
                    {PRODUCT_DETAILS.rating} ({PRODUCT_DETAILS.reviews} reviews)
                  </p>
                </div>
              </div>

              {/* Price */}
              <div className="flex items-baseline gap-3 py-4 border-t border-b border-border">
                <span className="font-serif text-3xl text-foreground">
                  ${PRODUCT_DETAILS.price.toFixed(2)}
                </span>
                <span className="text-lg text-muted-foreground line-through">
                  ${PRODUCT_DETAILS.originalPrice.toFixed(2)}
                </span>
                <span className="text-sm text-destructive font-medium">
                  Save{' '}
                  {Math.round(
                    ((PRODUCT_DETAILS.originalPrice - PRODUCT_DETAILS.price) /
                      PRODUCT_DETAILS.originalPrice) *
                      100
                  )}
                  %
                </span>
              </div>

              {/* Availability */}
              <div className="text-sm text-muted-foreground">
                <p>{PRODUCT_DETAILS.availability}</p>
              </div>

              {/* Description */}
              <p className="text-foreground leading-relaxed">{PRODUCT_DETAILS.description}</p>

              {/* Features */}
              <div className="space-y-2">
                <p className="font-serif text-sm font-normal text-foreground">Features:</p>
                <ul className="space-y-1">
                  {PRODUCT_DETAILS.features.map((feature) => (
                    <li key={feature} className="text-sm text-muted-foreground">
                      • {feature}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Selectors */}
              <div>
                <p className="font-serif text-sm font-normal text-foreground mb-3">Color</p>
                <div className="flex gap-3">
                  {['Cream', 'Coral', 'Navy', 'Rose'].map((color) => (
                    <button
                      key={color}
                      onClick={() => setSelectedColor(color)}
                      className={`w-10 h-10 rounded-full border-2 transition ${
                        selectedColor === color ? 'border-foreground' : 'border-border'
                      }`}
                      style={{
                        backgroundColor:
                          color === 'Cream'
                            ? '#f5f1e8'
                            : color === 'Coral'
                              ? '#ff6b6b'
                              : color === 'Navy'
                                ? '#1a1a2e'
                                : '#ffb3ba',
                      }}
                    />
                  ))}
                </div>
              </div>
              <SizeSelector onSizeChange={setSelectedSize} />

              {/* Quantity */}
              <div className="space-y-3">
                <p className="font-serif text-sm font-normal text-foreground">Quantity</p>
                <div className="flex items-center gap-2 border border-border rounded w-fit">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="px-4 py-2 text-foreground hover:bg-secondary transition"
                  >
                    −
                  </button>
                  <span className="px-6 py-2 border-r border-l border-border text-foreground font-medium">
                    {quantity}
                  </span>
                  <button
                    onClick={() => setQuantity(quantity + 1)}
                    className="px-4 py-2 text-foreground hover:bg-secondary transition"
                  >
                    +
                  </button>
                </div>
              </div>

              {/* CTA Buttons */}
              <div className="flex gap-4">
                {isAdded ? (
                  <button
                    onClick={handleGoToCart}
                    className="flex-1 bg-primary text-primary-foreground px-6 py-4 rounded hover:bg-primary/90 transition font-medium flex items-center justify-center gap-2"
                  >
                    <Check size={20} />
                    Go to Cart
                  </button>
                ) : (
                  <button
                    onClick={handleAddToCart}
                    className="flex-1 bg-primary text-primary-foreground px-6 py-4 rounded hover:bg-primary/90 transition font-medium"
                  >
                    Add to Cart
                  </button>
                )}
                <button
                  onClick={() => setIsFavorited(!isFavorited)}
                  className="px-6 py-4 border border-border rounded hover:bg-secondary transition"
                >
                  <Heart
                    size={20}
                    className={isFavorited ? 'fill-destructive text-destructive' : 'text-foreground'}
                  />
                </button>
                <button className="px-6 py-4 border border-border rounded hover:bg-secondary transition">
                  <Share2 size={20} className="text-foreground" />
                </button>
              </div>

              {/* Additional Info */}
              <div className="border-t border-border pt-6 space-y-3 text-sm">
                <p className="text-muted-foreground">
                  <strong>SKU:</strong> SILK-BLOUSE-001
                </p>
                <p className="text-muted-foreground">
                  <strong>Material:</strong> 100% Mulberry Silk
                </p>
                <p className="text-muted-foreground">
                  <strong>Care:</strong> Hand wash or delicate cycle
                </p>
                <p className="text-muted-foreground">
                  <strong>Free Returns:</strong> 30-day return policy
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
