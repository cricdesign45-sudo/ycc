'use client'

import { useState } from 'react'
import { Mail, Phone, MapPin, MessageCircle, Send } from 'lucide-react'
import { ACADEMY } from '@/lib/data'
import AnimateIn from '@/components/AnimateIn'

export default function ContactPage() {
  const [form, setForm] = useState({ name: '', phone: '', email: '', subject: '', message: '' })
  const [status, setStatus] = useState<'idle' | 'success'>('idle')

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setStatus('success')
  }

  return (
    <div className="overflow-x-hidden">
      <section className="py-16 sm:py-24 hero-gradient border-b border-[var(--border)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <AnimateIn>
            <span className="section-label">Get in Touch</span>
            <h1
              className="text-5xl sm:text-7xl font-bold text-[var(--text-primary)] mt-2 mb-6"
              style={{ fontFamily: 'var(--font-oswald)' }}
            >
              CONTACT
              <br />
              <span className="gradient-text">US</span>
            </h1>
          </AnimateIn>
        </div>
      </section>

      <section className="py-16 sm:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid lg:grid-cols-2 gap-12">
            {/* Left */}
            <AnimateIn direction="left">
              <div className="space-y-6">
                {[
                  { icon: MapPin, label: 'Location', value: ACADEMY.location.address },
                  { icon: Phone, label: 'Phone', value: ACADEMY.phones.join(' · ') },
                  { icon: Mail, label: 'Email', value: ACADEMY.emails[0] },
                  { icon: MessageCircle, label: 'WhatsApp', value: `+91 ${ACADEMY.whatsapp}` },
                ].map(({ icon: Icon, label, value }) => (
                  <div key={label} className="card p-5 flex items-start gap-4">
                    <div className="w-10 h-10 rounded-sm bg-[var(--accent-green)] bg-opacity-10 flex items-center justify-center flex-shrink-0">
                      <Icon size={18} className="text-[var(--accent-green)]" />
                    </div>
                    <div>
                      <div className="text-xs font-display font-semibold uppercase tracking-widest text-[var(--text-muted)] mb-1">{label}</div>
                      <div className="text-sm font-body text-[var(--text-primary)] font-medium">{value}</div>
                    </div>
                  </div>
                ))}

                {/* Map */}
                <div className="card overflow-hidden h-64">
                  <iframe
                    src="https://maps.google.com/maps?q=Nerori,Jharkhand&z=13&output=embed"
                    className="w-full h-full border-0"
                    loading="lazy"
                    title="Location"
                  />
                </div>

                {/* WhatsApp */}
                <a
                  href={`https://wa.me/91${ACADEMY.whatsapp}?text=Hi%20Young%20Warriors%20CC!`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 p-5 bg-[#25D366] bg-opacity-10 border border-[#25D366] border-opacity-30 rounded-sm hover:bg-opacity-20 transition-all duration-200 group"
                >
                  <div className="w-10 h-10 rounded-full bg-[#25D366] flex items-center justify-center flex-shrink-0">
                    <svg viewBox="0 0 24 24" fill="white" className="w-5 h-5">
                      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
                    </svg>
                  </div>
                  <div>
                    <div className="font-display font-bold text-[#25D366] text-sm">Chat on WhatsApp</div>
                    <div className="text-xs font-body text-[var(--text-muted)]">Fastest response — usually within minutes</div>
                  </div>
                </a>
              </div>
            </AnimateIn>

            {/* Right — Contact form */}
            <AnimateIn direction="right" delay={150}>
              {status === 'success' ? (
                <div className="card p-10 text-center h-full flex flex-col items-center justify-center">
                  <div className="w-16 h-16 rounded-full bg-[var(--accent-green)] bg-opacity-10 flex items-center justify-center mb-4">
                    <Send size={28} className="text-[var(--accent-green)]" />
                  </div>
                  <h3
                    className="text-2xl font-bold text-[var(--text-primary)] mb-2"
                    style={{ fontFamily: 'var(--font-oswald)' }}
                  >
                    MESSAGE SENT!
                  </h3>
                  <p className="text-sm font-body text-[var(--text-secondary)]">
                    We'll get back to you within 24 hours.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="card p-8 space-y-5">
                  <h2
                    className="text-2xl font-bold text-[var(--text-primary)] mb-6"
                    style={{ fontFamily: 'var(--font-oswald)' }}
                  >
                    SEND A MESSAGE
                  </h2>

                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label className="text-xs font-display font-semibold uppercase tracking-widest text-[var(--text-muted)] mb-1.5 block">Name *</label>
                      <input required value={form.name} onChange={(e) => setForm({...form, name: e.target.value})} placeholder="Your full name" className="input-field" />
                    </div>
                    <div>
                      <label className="text-xs font-display font-semibold uppercase tracking-widest text-[var(--text-muted)] mb-1.5 block">Phone *</label>
                      <input required value={form.phone} onChange={(e) => setForm({...form, phone: e.target.value})} placeholder="Phone number" className="input-field" />
                    </div>
                  </div>

                  <div>
                    <label className="text-xs font-display font-semibold uppercase tracking-widest text-[var(--text-muted)] mb-1.5 block">Email</label>
                    <input type="email" value={form.email} onChange={(e) => setForm({...form, email: e.target.value})} placeholder="Email address" className="input-field" />
                  </div>

                  <div>
                    <label className="text-xs font-display font-semibold uppercase tracking-widest text-[var(--text-muted)] mb-1.5 block">Subject *</label>
                    <select required value={form.subject} onChange={(e) => setForm({...form, subject: e.target.value})} className="input-field">
                      <option value="">Select subject</option>
                      <option>General Inquiry</option>
                      <option>Registration Query</option>
                      <option>Fee Information</option>
                      <option>Trial Session Request</option>
                      <option>Coach Application</option>
                    </select>
                  </div>

                  <div>
                    <label className="text-xs font-display font-semibold uppercase tracking-widest text-[var(--text-muted)] mb-1.5 block">Message *</label>
                    <textarea required value={form.message} onChange={(e) => setForm({...form, message: e.target.value})} placeholder="Write your message..." rows={5} className="input-field resize-none" />
                  </div>

                  <button type="submit" className="btn-primary w-full justify-center">
                    Send Message <Send size={14} />
                  </button>
                </form>
              )}
            </AnimateIn>
          </div>
        </div>
      </section>
    </div>
  )
}
