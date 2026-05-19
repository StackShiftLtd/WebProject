'use client'

import { useState, useEffect } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import Link from 'next/link'

interface HeroBanner {
  id: number
  title: string
  subtitle: string
  image: string
  cta: string
  ctaLink: string
}

const heroBanners: HeroBanner[] = [
  {
    id: 1,
    title: 'chikankari',
    subtitle: 'UNSTITCHED COLLECTION',
    image: '/hero/chikankari-hero.jpg',
    cta: 'Explore Now',
    ctaLink: '/shop',
  },
  {
    id: 2,
    title: 'essential',
    subtitle: 'PRE-STITCHED LAWN',
    image: '/hero/unstitched-hero.jpg',
    cta: 'Shop Collection',
    ctaLink: '/shop',
  },
  {
    id: 3,
    title: 'designer',
    subtitle: 'FORMAL COLLECTION',
    image: '/hero/designer-hero.jpg',
    cta: 'View Now',
    ctaLink: '/shop',
  },
]

export function HeroCarousel() {
  const [currentSlide, setCurrentSlide] = useState(0)
  const [isAutoplay, setIsAutoplay] = useState(true)

  useEffect(() => {
    if (!isAutoplay) return

    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroBanners.length)
    }, 5000)

    return () => clearInterval(interval)
  }, [isAutoplay])

  const goToSlide = (index: number) => {
    setCurrentSlide(index)
    setIsAutoplay(false)
  }

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % heroBanners.length)
    setIsAutoplay(false)
  }

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + heroBanners.length) % heroBanners.length)
    setIsAutoplay(false)
  }

  const banner = heroBanners[currentSlide]

  return (
    <section className="relative w-full h-screen overflow-hidden bg-background">
      {/* Hero Image */}
      <div
        className="absolute inset-0 bg-cover bg-center transition-opacity duration-1000"
        style={{
          backgroundImage: `url('${banner.image}')`,
          opacity: 0.7,
        }}
      />

      {/* Content Overlay */}
      <div className="absolute inset-0 flex flex-col items-center justify-center text-center z-10">
        <h2 className="font-serif text-6xl md:text-7xl lg:text-8xl font-normal text-white mb-4 tracking-wide drop-shadow-lg">
          {banner.title}
        </h2>
        <p className="text-white text-lg md:text-xl tracking-widest drop-shadow-md mb-8">
          {banner.subtitle}
        </p>
        <Link
          href={banner.ctaLink}
          className="bg-white text-primary px-12 py-3 font-normal tracking-wider hover:bg-primary hover:text-white transition duration-300"
        >
          {banner.cta}
        </Link>
      </div>

      {/* Navigation Arrows */}
      <button
        onClick={prevSlide}
        className="absolute left-6 top-1/2 -translate-y-1/2 z-20 bg-white/20 hover:bg-white/40 text-white p-3 rounded-full transition"
        aria-label="Previous slide"
      >
        <ChevronLeft size={24} />
      </button>
      <button
        onClick={nextSlide}
        className="absolute right-6 top-1/2 -translate-y-1/2 z-20 bg-white/20 hover:bg-white/40 text-white p-3 rounded-full transition"
        aria-label="Next slide"
      >
        <ChevronRight size={24} />
      </button>

      {/* Slide Indicators */}
      <div className="absolute right-6 top-1/2 -translate-y-1/2 z-20 flex flex-col gap-3">
        {heroBanners.map((_, index) => (
          <button
            key={index}
            onClick={() => goToSlide(index)}
            className={`w-3 h-3 rounded-full transition ${
              index === currentSlide ? 'bg-white' : 'bg-white/40'
            }`}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>

      {/* Category Navigation - Left */}
      <div className="absolute left-6 top-1/2 -translate-y-1/2 z-20 hidden lg:block">
        <button className="text-white font-normal tracking-widest text-sm hover:opacity-70 transition">
          KIDS
        </button>
      </div>

      {/* Category Navigation - Right */}
      <div className="absolute right-6 top-1/2 -translate-y-1/2 z-20 hidden lg:block">
        <button className="text-white font-normal tracking-widest text-sm flex items-center gap-2 hover:opacity-70 transition">
          MEN
          <ChevronRight size={16} />
        </button>
      </div>
    </section>
  )
}
