'use client'

import Link from 'next/link'
import { Mail, Phone, MapPin } from 'lucide-react'

export function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-primary text-primary-foreground mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          {/* Brand */}
          <div>
            <h3 className="font-serif text-xl font-normal mb-4">ZELLBURY</h3>
            <p className="text-sm text-primary-foreground/70">
              Premium fashion at real prices. Discover style, quality, and value.
            </p>
          </div>

          {/* Shop */}
          <div>
            <h4 className="font-serif text-sm font-normal mb-4">Shop</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/shop" className="hover:text-primary-foreground/70 transition">
                  All Products
                </Link>
              </li>
              <li>
                <Link href="/new-arrivals" className="hover:text-primary-foreground/70 transition">
                  New Arrivals
                </Link>
              </li>
              <li>
                <Link href="/sale" className="hover:text-primary-foreground/70 transition">
                  Sale
                </Link>
              </li>
              <li>
                <Link href="/collections" className="hover:text-primary-foreground/70 transition">
                  Collections
                </Link>
              </li>
            </ul>
          </div>

          {/* Customer Service */}
          <div>
            <h4 className="font-serif text-sm font-normal mb-4">Help</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/contact" className="hover:text-primary-foreground/70 transition">
                  Contact Us
                </Link>
              </li>
              <li>
                <Link href="/faq" className="hover:text-primary-foreground/70 transition">
                  FAQ
                </Link>
              </li>
              <li>
                <Link href="/shipping" className="hover:text-primary-foreground/70 transition">
                  Shipping
                </Link>
              </li>
              <li>
                <Link href="/returns" className="hover:text-primary-foreground/70 transition">
                  Returns
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-serif text-sm font-normal mb-4">Contact</h4>
            <ul className="space-y-2 text-sm">
              <li className="flex gap-2 items-start">
                <Mail size={16} className="mt-0.5 flex-shrink-0" />
                <a href="mailto:hello@zellbury.com" className="hover:text-primary-foreground/70 transition">
                  hello@zellbury.com
                </a>
              </li>
              <li className="flex gap-2 items-start">
                <Phone size={16} className="mt-0.5 flex-shrink-0" />
                <a href="tel:+1234567890" className="hover:text-primary-foreground/70 transition">
                  +1 (234) 567-890
                </a>
              </li>
              <li className="flex gap-2 items-start">
                <MapPin size={16} className="mt-0.5 flex-shrink-0" />
                <span>123 Fashion St, NY 10001</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className="border-t border-primary-foreground/20 pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-primary-foreground/70">
          <p>&copy; {currentYear} Zellbury. All rights reserved.</p>
          <div className="flex gap-6">
            <Link href="/privacy" className="hover:text-primary-foreground transition">
              Privacy Policy
            </Link>
            <Link href="/terms" className="hover:text-primary-foreground transition">
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
