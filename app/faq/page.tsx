'use client'

import { useState } from 'react'
import { ChevronDown } from 'lucide-react'
import { FAQS } from '@/lib/data'
import AnimateIn from '@/components/AnimateIn'

export default function FAQPage() {
  const [open, setOpen] = useState<number | null>(null)

  return (
    <div className="overflow-x-hidden">
      <section className="py-16 sm:py-24 hero-gradient border-b border-[var(--border)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <AnimateIn>
            <span className="section-label">FAQ</span>
            <h1
              className="text-5xl sm:text-7xl font-bold text-[var(--text-primary)] mt-2"
              style={{ fontFamily: 'var(--font-oswald)' }}
            >
              FREQUENTLY
              <br />
              <span className="gradient-text">ASKED QUESTIONS</span>
            </h1>
          </AnimateIn>
        </div>
      </section>

      <section className="py-16 sm:py-24">
        <div className="max-w-3xl mx-auto px-4 sm:px-6">
          <div className="space-y-3">
            {FAQS.map((faq, i) => (
              <AnimateIn key={i} delay={i * 50}>
                <div className="card overflow-hidden">
                  <button
                    onClick={() => setOpen(open === i ? null : i)}
                    className="w-full p-5 text-left flex items-center justify-between gap-4 hover:bg-[var(--bg-secondary)] transition-colors duration-200"
                  >
                    <span
                      className="font-bold text-[var(--text-primary)] text-base"
                      style={{ fontFamily: 'var(--font-oswald)' }}
                    >
                      {faq.q}
                    </span>
                    <ChevronDown
                      size={18}
                      className={`text-[var(--accent-green)] flex-shrink-0 transition-transform duration-200 ${open === i ? 'rotate-180' : ''}`}
                    />
                  </button>
                  {open === i && (
                    <div className="px-5 pb-5">
                      <div className="h-px bg-[var(--border)] mb-4" />
                      <p className="text-sm font-body text-[var(--text-secondary)] leading-relaxed">{faq.a}</p>
                    </div>
                  )}
                </div>
              </AnimateIn>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
