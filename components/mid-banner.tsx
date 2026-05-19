'use client'

import Link from 'next/link'

export function MidBanner() {
  return (
    <section className="relative w-full aspect-video md:aspect-auto md:h-96 bg-cover bg-center"
      style={{
        backgroundImage: `url('/products/designer-1.jpg')`,
        backgroundAttachment: 'fixed',
      }}
    >
      <div className="absolute inset-0 bg-black/30" />
      <div className="relative h-full flex flex-col items-center justify-center text-center z-10">
        <h2 className="font-serif text-4xl md:text-5xl text-white font-normal mb-4 drop-shadow-lg">
          Designer Collection
        </h2>
        <p className="text-white text-lg mb-8 drop-shadow-md max-w-2xl px-4">
          Elevate your style with our exclusive designer pieces
        </p>
        <Link
          href="/shop?category=designer"
          className="bg-white text-primary px-10 py-3 font-normal tracking-wider hover:bg-primary hover:text-white transition"
        >
          Shop Designer
        </Link>
      </div>
    </section>
  )
}
