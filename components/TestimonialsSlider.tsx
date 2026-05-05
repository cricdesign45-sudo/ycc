'use client'

import { useState, useEffect, useRef } from 'react'
import { Star, ChevronLeft, ChevronRight } from 'lucide-react'
import { TESTIMONIALS } from '@/lib/data'

export default function TestimonialsSlider() {
  const [active, setActive] = useState(0)
  const timerRef = useRef<NodeJS.Timeout>()

  const next = () => setActive((p) => (p + 1) % TESTIMONIALS.length)
  const prev = () => setActive((p) => (p - 1 + TESTIMONIALS.length) % TESTIMONIALS.length)

  useEffect(() => {
    timerRef.current = setInterval(next, 5000)
    return () => clearInterval(timerRef.current)
  }, [])

  const resetTimer = () => {
    clearInterval(timerRef.current)
    timerRef.current = setInterval(next, 5000)
  }

  return (
    <div className="relative max-w-4xl mx-auto">
      {/* Main testimonial */}
      <div className="card p-8 sm:p-12 text-center mb-6 min-h-[220px] flex flex-col justify-center">
        <div className="flex justify-center mb-4">
          {[1, 2, 3, 4, 5].map((i) => (
            <Star key={i} size={16} fill="#C9A94D" className="text-[var(--accent-gold)]" />
          ))}
        </div>
        <blockquote className="text-lg sm:text-xl font-body text-[var(--text-secondary)] leading-relaxed mb-6 max-w-2xl mx-auto transition-all duration-500">
          "{TESTIMONIALS[active].text}"
        </blockquote>
        <div>
          <div
            className="font-bold text-[var(--text-primary)] text-base"
            style={{ fontFamily: 'var(--font-oswald)' }}
          >
            {TESTIMONIALS[active].name}
          </div>
          <div className="text-sm font-body text-[var(--text-muted)] mt-0.5">
            {TESTIMONIALS[active].role}
          </div>
        </div>
      </div>

      {/* Controls */}
      <div className="flex items-center justify-center gap-4">
        <button
          onClick={() => { prev(); resetTimer() }}
          className="w-9 h-9 rounded-sm border border-[var(--border)] bg-[var(--surface)] flex items-center justify-center text-[var(--text-secondary)] hover:border-[var(--accent-green)] hover:text-[var(--accent-green)] transition-all duration-200"
        >
          <ChevronLeft size={16} />
        </button>

        <div className="flex gap-2">
          {TESTIMONIALS.map((_, i) => (
            <button
              key={i}
              onClick={() => { setActive(i); resetTimer() }}
              className={`h-1.5 rounded-full transition-all duration-300 ${
                i === active
                  ? 'w-6 bg-[var(--accent-green)]'
                  : 'w-1.5 bg-[var(--border-strong)] hover:bg-[var(--text-muted)]'
              }`}
            />
          ))}
        </div>

        <button
          onClick={() => { next(); resetTimer() }}
          className="w-9 h-9 rounded-sm border border-[var(--border)] bg-[var(--surface)] flex items-center justify-center text-[var(--text-secondary)] hover:border-[var(--accent-green)] hover:text-[var(--accent-green)] transition-all duration-200"
        >
          <ChevronRight size={16} />
        </button>
      </div>
    </div>
  )
}
