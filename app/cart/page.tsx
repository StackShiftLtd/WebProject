'use client'

import { Navbar } from '@/components/navbar'
import { Footer } from '@/components/footer'
import { useCart } from '@/context/cart-context'
import { Trash2, Plus, Minus, ShoppingCart } from 'lucide-react'
import Link from 'next/link'

export default function CartPage() {
  const { items, removeFromCart, updateQuantity, getTotalPrice, clearCart } = useCart()

  return (
    <main className="min-h-screen bg-background flex flex-col">
      <Navbar />

      <section className="flex-1 py-12">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="mb-8">
            <h1 className="font-serif text-4xl font-normal text-foreground mb-2">Shopping Cart</h1>
            <p className="text-muted-foreground">{items.length} item(s) in your cart</p>
          </div>

          {items.length === 0 ? (
            // Empty Cart State
            <div className="bg-secondary/30 rounded-lg p-12 text-center">
              <ShoppingCart size={48} className="text-muted-foreground mx-auto mb-4 opacity-50" />
              <h2 className="font-serif text-2xl font-normal text-foreground mb-2">Your cart is empty</h2>
              <p className="text-muted-foreground mb-6">Start shopping to add items to your cart</p>
              <Link
                href="/shop"
                className="inline-block bg-primary text-primary-foreground px-6 py-3 rounded hover:bg-primary/90 transition font-medium"
              >
                Continue Shopping
              </Link>
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {/* Cart Items */}
              <div className="lg:col-span-2 space-y-4">
                {items.map((item) => (
                  <div
                    key={`${item.id}-${item.size}`}
                    className="bg-card border border-border rounded-lg p-6 flex gap-6"
                  >
                    {/* Product Image */}
                    <div className="w-24 h-24 bg-secondary/30 rounded overflow-hidden flex-shrink-0">
                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-full h-full object-cover"
                      />
                    </div>

                    {/* Product Details */}
                    <div className="flex-1 space-y-2">
                      <h3 className="font-serif text-lg font-normal text-foreground">{item.name}</h3>
                      <p className="text-sm text-muted-foreground">
                        Size: <span className="font-medium text-foreground">{item.size}</span>
                      </p>
                      {item.color && (
                        <p className="text-sm text-muted-foreground">
                          Color: <span className="font-medium text-foreground">{item.color}</span>
                        </p>
                      )}
                      <p className="text-lg font-serif text-foreground">
                        Rs. {item.price.toLocaleString('en-PK')}
                      </p>
                    </div>

                    {/* Quantity Controls */}
                    <div className="flex flex-col items-end justify-between">
                      <button
                        onClick={() => removeFromCart(item.id, item.size)}
                        className="p-2 hover:bg-secondary rounded transition text-destructive"
                      >
                        <Trash2 size={20} />
                      </button>

                      <div className="flex items-center gap-2 border border-border rounded">
                        <button
                          onClick={() =>
                            updateQuantity(item.id, item.size, Math.max(1, item.quantity - 1))
                          }
                          className="px-3 py-2 text-foreground hover:bg-secondary transition"
                        >
                          <Minus size={16} />
                        </button>
                        <span className="px-4 py-2 text-foreground font-medium w-12 text-center">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() => updateQuantity(item.id, item.size, item.quantity + 1)}
                          className="px-3 py-2 text-foreground hover:bg-secondary transition"
                        >
                          <Plus size={16} />
                        </button>
                      </div>

                      <p className="font-serif text-lg text-foreground">
                        Rs. {(item.price * item.quantity).toLocaleString('en-PK')}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Order Summary */}
              <div className="lg:col-span-1">
                <div className="bg-secondary/20 border border-border rounded-lg p-6 space-y-4 sticky top-24">
                  <h2 className="font-serif text-xl font-normal text-foreground">Order Summary</h2>

                  <div className="space-y-3 py-4 border-y border-border">
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Subtotal</span>
                      <span className="text-foreground font-medium">
                        Rs. {getTotalPrice().toLocaleString('en-PK')}
                      </span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Shipping</span>
                      <span className="text-foreground font-medium">Free</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Tax (estimated)</span>
                      <span className="text-foreground font-medium">
                        Rs. {Math.round(getTotalPrice() * 0.17).toLocaleString('en-PK')}
                      </span>
                    </div>
                  </div>

                  <div className="flex justify-between items-baseline pt-4">
                    <span className="text-foreground font-serif text-sm">Total</span>
                    <span className="font-serif text-2xl text-foreground">
                      Rs. {(getTotalPrice() + Math.round(getTotalPrice() * 0.17)).toLocaleString('en-PK')}
                    </span>
                  </div>

                  <button className="w-full bg-primary text-primary-foreground py-3 rounded hover:bg-primary/90 transition font-medium mt-6">
                    Proceed to Checkout
                  </button>

                  <button
                    onClick={() => clearCart()}
                    className="w-full bg-secondary text-foreground py-3 rounded hover:bg-secondary/80 transition font-medium"
                  >
                    Clear Cart
                  </button>

                  <Link
                    href="/shop"
                    className="w-full bg-background border border-border text-foreground py-3 rounded hover:bg-secondary transition font-medium text-center block"
                  >
                    Continue Shopping
                  </Link>
                </div>
              </div>
            </div>
          )}
        </div>
      </section>

      <Footer />
    </main>
  )
}
