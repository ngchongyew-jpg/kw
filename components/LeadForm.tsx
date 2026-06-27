'use client'

import { useState } from 'react'
import { isValidEmail } from '@/lib/utils'

export default function LeadForm() {
  const [email, setEmail] = useState('')
  const [error, setError] = useState('')
  const [submitted, setSubmitted] = useState(false)

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    const trimmed = email.trim()
    if (!trimmed) {
      setError('Please enter your email address.')
      return
    }
    if (!isValidEmail(trimmed)) {
      setError('Please enter a valid email address.')
      return
    }
    setError('')
    setSubmitted(true)
  }

  if (submitted) {
    return (
      <div role="status" className="text-center py-4">
        <p className="text-forest-green font-semibold text-lg mb-3">
          You&apos;re in! Your guide is ready.
        </p>
        <a
          href="/guide.pdf"
          download
          className="inline-block bg-forest-green text-cream px-6 py-3 rounded-lg font-semibold hover:bg-forest-green/90 transition-colors"
        >
          Download Guide →
        </a>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="w-full">
      <div className="flex flex-col sm:flex-row gap-3">
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Your email"
          aria-label="Email address"
          className="flex-1 px-4 py-3 rounded-lg border border-warm-brown/20 bg-white text-warm-brown placeholder:text-warm-brown/40 focus:outline-none focus:ring-2 focus:ring-gold"
        />
        <button
          type="submit"
          className="bg-forest-green text-cream px-6 py-3 rounded-lg font-semibold hover:bg-forest-green/90 transition-colors whitespace-nowrap"
        >
          Get Free Guide →
        </button>
      </div>
      {error && (
        <p role="alert" className="text-red-600 text-sm mt-2">
          {error}
        </p>
      )}
    </form>
  )
}
