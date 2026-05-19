'use client'

import Link from 'next/link'

interface PromoBanner {
  id: number
  title: string
  image: string
  link: string
}

const banners: PromoBanner[] = [
  {
    id: 1,
    title: 'CHIKANKARI',
    image: '/products/chikankari-1.jpg',
    link: '/shop?category=chikankari',
  },
  {
    id: 2,
    title: 'ESSENTIAL PRET',
    image: '/products/pret-1.jpg',
    link: '/shop?category=pret',
  },
  {
    id: 3,
    title: 'ESSENTIAL UNSTITCHED',
    image: '/products/unstitched-1.jpg',
    link: '/shop?category=unstitched',
  },
]

export function PromoBanners() {
  return (
    <section className="bg-background py-8 md:py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {banners.map((banner) => (
            <Link key={banner.id} href={banner.link}>
              <div className="relative aspect-square overflow-hidden group cursor-pointer">
                <div
                  className="w-full h-full bg-cover bg-center group-hover:scale-105 transition duration-500"
                  style={{
                    backgroundImage: `url('${banner.image}')`,
                  }}
                />
                <div className="absolute inset-0 bg-black/20 group-hover:bg-black/30 transition flex items-end">
                  <div className="w-full p-6">
                    <h3 className="font-serif text-xl md:text-2xl text-white font-normal tracking-wide">
                      {banner.title}
                    </h3>
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
