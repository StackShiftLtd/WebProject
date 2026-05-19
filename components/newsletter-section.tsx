'use client'

import { FormEvent, useState } from 'react'

export function NewsletterSection() {
  const [email, setEmail] = useState('')
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setSubmitted(true)
    setEmail('')
    setTimeout(() => setSubmitted(false), 3000)
  }

  return (
    <section className="bg-primary text-primary-foreground py-16 md:py-24">
      <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="font-serif text-4xl md:text-5xl font-normal mb-4">
          Join Our Community
        </h2>
        <p className="text-lg opacity-90 mb-8">
          Get exclusive offers, new arrivals, and styling tips delivered to your inbox
        </p>

        <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3">
          <input
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            className="flex-1 px-6 py-3 bg-white text-foreground placeholder:text-muted-foreground focus:outline-none"
          />
          <button
            type="submit"
            className="px-8 py-3 bg-white text-primary font-normal tracking-wider hover:opacity-90 transition"
          >
            Subscribe
          </button>
        </form>

        {submitted && (
          <p className="mt-4 text-white opacity-80">
            Thank you for subscribing!
          </p>
        )}
      </div>
    </section>
  )
}
