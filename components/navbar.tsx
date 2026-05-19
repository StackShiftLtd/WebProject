'use client'

import Link from 'next/link'
import { Search, ShoppingCart, Menu, X } from 'lucide-react'
import { useState } from 'react'
import { useCart } from '@/context/cart-context'

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const { getTotalItems } = useCart()

  return (
    <nav className="sticky top-0 z-50 bg-background border-b border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Desktop Layout */}
        <div className="hidden md:flex items-center justify-between h-16 mb-4">
          {/* Left Icons */}
          <div className="flex items-center gap-6">
            <button className="p-2 hover:bg-secondary rounded transition">
              <Search size={20} className="text-foreground" />
            </button>
          </div>

          {/* Center Logo */}
          <Link href="/" className="flex-shrink-0">
            <span className="font-serif text-2xl font-normal text-foreground tracking-widest">
              ZELLBURY
            </span>
          </Link>

          {/* Right Icons */}
          <div className="flex items-center gap-6">
            <Link href="/auth/login" className="text-sm text-foreground hover:text-muted-foreground transition font-normal tracking-wide">
              LOGIN
            </Link>
            <Link href="/cart" className="p-2 hover:bg-secondary rounded transition relative">
              <ShoppingCart size={20} className="text-foreground" />
              {getTotalItems() > 0 && (
                <span className="absolute top-0 right-0 bg-destructive text-destructive-foreground text-xs rounded-full w-5 h-5 flex items-center justify-center font-medium">
                  {getTotalItems()}
                </span>
              )}
            </Link>
          </div>
        </div>

        {/* Category Navigation */}
        <div className="hidden md:flex items-center justify-center gap-8 h-12 border-t border-border overflow-x-auto">
          <Link href="/shop?category=chikankari" className="text-sm text-foreground hover:text-muted-foreground transition font-normal tracking-wide whitespace-nowrap">
            CHIKANKARI
          </Link>
          <Link href="/shop?category=pret" className="text-sm text-foreground hover:text-muted-foreground transition font-normal tracking-wide whitespace-nowrap">
            ESSENTIAL PRET
          </Link>
          <Link href="/shop?category=unstitched" className="text-sm text-foreground hover:text-muted-foreground transition font-normal tracking-wide whitespace-nowrap">
            ESSENTIAL UNSTITCHED
          </Link>
          <Link href="/shop?category=designer" className="text-sm text-foreground hover:text-muted-foreground transition font-normal tracking-wide whitespace-nowrap">
            DESIGNER
          </Link>
          <Link href="/shop?category=signature" className="text-sm text-foreground hover:text-muted-foreground transition font-normal tracking-wide whitespace-nowrap">
            SIGNATURE PRET
          </Link>
          <Link href="/shop?category=western" className="text-sm text-foreground hover:text-muted-foreground transition font-normal tracking-wide whitespace-nowrap">
            WESTERN
          </Link>
          <Link href="/shop?category=accessories" className="text-sm text-foreground hover:text-muted-foreground transition font-normal tracking-wide whitespace-nowrap">
            TANK TOPS
          </Link>
          <Link href="/shop?category=bags" className="text-sm text-foreground hover:text-muted-foreground transition font-normal tracking-wide whitespace-nowrap">
            BAGS
          </Link>
          <Link href="/shop?category=fragrance" className="text-sm text-foreground hover:text-muted-foreground transition font-normal tracking-wide whitespace-nowrap">
            FRAGRANCE
          </Link>
        </div>

        {/* Mobile Layout */}
        <div className="md:hidden flex items-center justify-between h-16">
          <button
            className="p-2"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? (
              <X size={24} className="text-foreground" />
            ) : (
              <Menu size={24} className="text-foreground" />
            )}
          </button>

          <Link href="/" className="flex-shrink-0">
            <span className="font-serif text-xl font-normal text-foreground">
              ZELLBURY
            </span>
          </Link>

          <div className="flex items-center gap-2">
            <button className="p-2 hover:bg-secondary rounded transition">
              <Search size={20} className="text-foreground" />
            </button>
            <Link href="/cart" className="p-2 hover:bg-secondary rounded transition relative">
              <ShoppingCart size={20} className="text-foreground" />
              {getTotalItems() > 0 && (
                <span className="absolute top-0 right-0 bg-destructive text-destructive-foreground text-xs rounded-full w-5 h-5 flex items-center justify-center font-medium">
                  {getTotalItems()}
                </span>
              )}
            </Link>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <div className="md:hidden pb-4 border-t border-border">
            <Link href="/shop?category=chikankari" className="block py-2 text-foreground hover:text-muted-foreground text-sm">
              CHIKANKARI
            </Link>
            <Link href="/shop?category=pret" className="block py-2 text-foreground hover:text-muted-foreground text-sm">
              ESSENTIAL PRET
            </Link>
            <Link href="/shop?category=unstitched" className="block py-2 text-foreground hover:text-muted-foreground text-sm">
              ESSENTIAL UNSTITCHED
            </Link>
            <Link href="/shop?category=designer" className="block py-2 text-foreground hover:text-muted-foreground text-sm">
              DESIGNER
            </Link>
            <Link href="/shop?category=signature" className="block py-2 text-foreground hover:text-muted-foreground text-sm">
              SIGNATURE PRET
            </Link>
            <Link href="/shop?category=western" className="block py-2 text-foreground hover:text-muted-foreground text-sm">
              WESTERN
            </Link>
            <Link href="/auth/login" className="block py-2 text-foreground hover:text-muted-foreground text-sm">
              LOGIN
            </Link>
          </div>
        )}
      </div>
    </nav>
  )
}
