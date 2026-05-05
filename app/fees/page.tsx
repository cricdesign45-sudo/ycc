'use client'

import { useState } from 'react'
import Link from 'next/link'
import { ArrowRight, Calculator } from 'lucide-react'
import { FEES } from '@/lib/data'
import AnimateIn from '@/components/AnimateIn'

export default function FeesPage() {
  const [months, setMonths] = useState(6)
  const [transport, setTransport] = useState<'none' | 'under5' | 'above5'>('none')
  const [dress, setDress] = useState<'none' | 'white' | 'academy' | 'both'>('none')

  const monthlyFee = FEES.monthly
  const transportFee = transport === 'under5' ? FEES.transport.under5km : transport === 'above5' ? FEES.transport.above5km : 0
  const dressFee = dress === 'white' ? FEES.dress.white : dress === 'academy' ? FEES.dress.academy : dress === 'both' ? FEES.dress.white + FEES.dress.academy : 0

  const total = FEES.admission + (monthlyFee * months) + (transportFee * months) + dressFee

  return (
    <div className="overflow-x-hidden">
      <section className="py-16 sm:py-24 hero-gradient border-b border-[var(--border)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <AnimateIn>
            <span className="section-label">Fee Structure</span>
            <h1
              className="text-5xl sm:text-7xl font-bold text-[var(--text-primary)] mt-2 mb-6"
              style={{ fontFamily: 'var(--font-oswald)' }}
            >
              TRANSPARENT
              <br />
              <span className="gradient-text">PRICING</span>
            </h1>
            <p className="text-xl font-body text-[var(--text-secondary)] max-w-2xl">
              No hidden costs. Premium coaching at the most affordable rates in the region.
            </p>
          </AnimateIn>
        </div>
      </section>

      <section className="py-16 sm:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid lg:grid-cols-2 gap-12">
            {/* Fee table */}
            <div>
              <AnimateIn>
                <h2
                  className="text-3xl font-bold text-[var(--text-primary)] mb-8"
                  style={{ fontFamily: 'var(--font-oswald)' }}
                >
                  FEE BREAKDOWN
                </h2>
              </AnimateIn>

              <div className="space-y-4">
                {[
                  { category: 'Admission', desc: 'One-time registration fee', amount: FEES.admission, tag: 'One Time' },
                  { category: 'Monthly Training', desc: 'All programs — coaching & grounds', amount: FEES.monthly, tag: 'Per Month' },
                  { category: 'Transport (< 5km)', desc: 'Academy transport service', amount: FEES.transport.under5km, tag: 'Per Month' },
                  { category: 'Transport (> 5km)', desc: 'Extended distance transport', amount: FEES.transport.above5km, tag: 'Per Month' },
                  { category: 'White Dress', desc: 'Official white cricket uniform', amount: FEES.dress.white, tag: 'One Time' },
                  { category: 'Academy Dress', desc: 'Young Warriors branded uniform', amount: FEES.dress.academy, tag: 'One Time' },
                ].map((item, i) => (
                  <AnimateIn key={item.category} delay={i * 60}>
                    <div className="card p-5 flex items-center justify-between group">
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-1">
                          <span
                            className="font-bold text-[var(--text-primary)]"
                            style={{ fontFamily: 'var(--font-oswald)' }}
                          >
                            {item.category}
                          </span>
                          <span className="badge-gray text-[10px]">{item.tag}</span>
                        </div>
                        <div className="text-sm font-body text-[var(--text-muted)]">{item.desc}</div>
                      </div>
                      <div
                        className="text-2xl font-bold text-[var(--accent-green)] ml-4"
                        style={{ fontFamily: 'var(--font-oswald)' }}
                      >
                        ₹{item.amount.toLocaleString('en-IN')}
                      </div>
                    </div>
                  </AnimateIn>
                ))}
              </div>
            </div>

            {/* Fee calculator */}
            <AnimateIn delay={200}>
              <div className="sticky top-24">
                <div className="card p-8">
                  <div className="flex items-center gap-3 mb-6">
                    <div className="w-10 h-10 rounded-sm bg-[var(--accent-green)] bg-opacity-10 flex items-center justify-center">
                      <Calculator size={18} className="text-[var(--accent-green)]" />
                    </div>
                    <h2
                      className="text-2xl font-bold text-[var(--text-primary)]"
                      style={{ fontFamily: 'var(--font-oswald)' }}
                    >
                      FEE CALCULATOR
                    </h2>
                  </div>

                  <div className="space-y-6">
                    {/* Duration */}
                    <div>
                      <label className="text-xs font-display font-semibold uppercase tracking-widest text-[var(--text-muted)] mb-3 block">
                        Duration: {months} months
                      </label>
                      <input
                        type="range"
                        min={1}
                        max={12}
                        value={months}
                        onChange={(e) => setMonths(Number(e.target.value))}
                        className="w-full accent-[var(--accent-green)]"
                      />
                      <div className="flex justify-between text-xs font-body text-[var(--text-muted)] mt-1">
                        <span>1 month</span>
                        <span>12 months</span>
                      </div>
                    </div>

                    {/* Transport */}
                    <div>
                      <label className="text-xs font-display font-semibold uppercase tracking-widest text-[var(--text-muted)] mb-3 block">
                        Transport
                      </label>
                      <div className="grid grid-cols-3 gap-2">
                        {[
                          { value: 'none', label: 'None', sub: '₹0' },
                          { value: 'under5', label: '< 5km', sub: `₹${FEES.transport.under5km}` },
                          { value: 'above5', label: '> 5km', sub: `₹${FEES.transport.above5km}` },
                        ].map((opt) => (
                          <button
                            key={opt.value}
                            onClick={() => setTransport(opt.value as typeof transport)}
                            className={`p-3 rounded-sm border text-center transition-all duration-200 ${
                              transport === opt.value
                                ? 'border-[var(--accent-green)] bg-[var(--accent-green)] bg-opacity-10 text-[var(--accent-green)]'
                                : 'border-[var(--border)] text-[var(--text-secondary)] hover:border-[var(--accent-green)]'
                            }`}
                          >
                            <div className="text-xs font-display font-semibold">{opt.label}</div>
                            <div className="text-[10px] font-body opacity-80">{opt.sub}/mo</div>
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Dress */}
                    <div>
                      <label className="text-xs font-display font-semibold uppercase tracking-widest text-[var(--text-muted)] mb-3 block">
                        Dress
                      </label>
                      <div className="grid grid-cols-2 gap-2">
                        {[
                          { value: 'none', label: 'None', sub: '₹0' },
                          { value: 'white', label: 'White Dress', sub: `₹${FEES.dress.white}` },
                          { value: 'academy', label: 'Academy Dress', sub: `₹${FEES.dress.academy}` },
                          { value: 'both', label: 'Both', sub: `₹${FEES.dress.white + FEES.dress.academy}` },
                        ].map((opt) => (
                          <button
                            key={opt.value}
                            onClick={() => setDress(opt.value as typeof dress)}
                            className={`p-3 rounded-sm border text-center transition-all duration-200 ${
                              dress === opt.value
                                ? 'border-[var(--accent-gold)] bg-[var(--accent-gold)] bg-opacity-10 text-[var(--accent-gold)]'
                                : 'border-[var(--border)] text-[var(--text-secondary)] hover:border-[var(--accent-gold)]'
                            }`}
                          >
                            <div className="text-xs font-display font-semibold">{opt.label}</div>
                            <div className="text-[10px] font-body opacity-80">{opt.sub}</div>
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Breakdown */}
                    <div className="border-t border-[var(--border)] pt-4 space-y-2">
                      <div className="flex justify-between text-sm font-body text-[var(--text-secondary)]">
                        <span>Admission</span>
                        <span>₹{FEES.admission.toLocaleString('en-IN')}</span>
                      </div>
                      <div className="flex justify-between text-sm font-body text-[var(--text-secondary)]">
                        <span>Training ({months}mo × ₹{FEES.monthly})</span>
                        <span>₹{(FEES.monthly * months).toLocaleString('en-IN')}</span>
                      </div>
                      {transportFee > 0 && (
                        <div className="flex justify-between text-sm font-body text-[var(--text-secondary)]">
                          <span>Transport ({months}mo × ₹{transportFee})</span>
                          <span>₹{(transportFee * months).toLocaleString('en-IN')}</span>
                        </div>
                      )}
                      {dressFee > 0 && (
                        <div className="flex justify-between text-sm font-body text-[var(--text-secondary)]">
                          <span>Dress</span>
                          <span>₹{dressFee.toLocaleString('en-IN')}</span>
                        </div>
                      )}
                      <div className="flex justify-between items-center pt-2 border-t border-[var(--border)]">
                        <span
                          className="font-bold text-[var(--text-primary)]"
                          style={{ fontFamily: 'var(--font-oswald)' }}
                        >
                          TOTAL
                        </span>
                        <span
                          className="text-3xl font-bold text-[var(--accent-green)]"
                          style={{ fontFamily: 'var(--font-oswald)' }}
                        >
                          ₹{total.toLocaleString('en-IN')}
                        </span>
                      </div>
                    </div>

                    <Link href="/register" className="btn-primary w-full justify-center text-sm">
                      Register Now <ArrowRight size={14} />
                    </Link>
                  </div>
                </div>
              </div>
            </AnimateIn>
          </div>
        </div>
      </section>
    </div>
  )
}
