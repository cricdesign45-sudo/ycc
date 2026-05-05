import { Metadata } from 'next'
import Link from 'next/link'
import { Phone, Award } from 'lucide-react'
import { COACHES } from '@/lib/data'
import AnimateIn from '@/components/AnimateIn'

export const metadata: Metadata = {
  title: 'Our Coaches',
  description: 'Meet the dedicated coaching team at Young Warriors Cricket Club — Chandrakant Mahto, Vishnu Swansi, and Buddeshwar Munda.',
}

export default function CoachesPage() {
  return (
    <div className="overflow-x-hidden">
      {/* Header */}
      <section className="py-16 sm:py-24 hero-gradient border-b border-[var(--border)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <AnimateIn>
            <span className="section-label">Coaching Team</span>
            <h1
              className="text-5xl sm:text-7xl font-bold text-[var(--text-primary)] mt-2 mb-6"
              style={{ fontFamily: 'var(--font-oswald)' }}
            >
              MEET THE
              <br />
              <span className="gradient-text">COACHES</span>
            </h1>
            <p className="text-xl font-body text-[var(--text-secondary)] max-w-2xl leading-relaxed">
              Three passionate, experienced coaches dedicated to developing the next generation of cricketers.
            </p>
          </AnimateIn>
        </div>
      </section>

      {/* Coaches */}
      <section className="py-16 sm:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="space-y-10">
            {COACHES.map((coach, i) => (
              <AnimateIn key={coach.id} delay={i * 100}>
                <div className="card overflow-hidden">
                  <div className="grid md:grid-cols-3">
                    {/* Left — profile */}
                    <div className="p-8 sm:p-10 bg-[var(--bg-secondary)] border-r border-[var(--border)] flex flex-col items-center text-center">
                      <div className="w-24 h-24 rounded-full bg-gradient-to-br from-[var(--accent-green)] to-[var(--accent-green-light)] flex items-center justify-center mb-4">
                        <span
                          className="text-4xl font-bold text-white"
                          style={{ fontFamily: 'var(--font-oswald)' }}
                        >
                          {coach.name.charAt(0)}
                        </span>
                      </div>
                      <h2
                        className="text-2xl font-bold text-[var(--text-primary)] mb-1"
                        style={{ fontFamily: 'var(--font-oswald)' }}
                      >
                        {coach.name}
                      </h2>
                      <div className="text-sm font-body text-[var(--accent-green)] font-semibold mb-3">{coach.role}</div>
                      <span className={`badge text-xs mb-4 ${coach.type === 'full-time' ? 'badge-green' : 'badge-gold'}`}>
                        {coach.type === 'full-time' ? 'Full Time' : 'Part Time'}
                      </span>

                      <div className="text-sm font-body text-[var(--text-muted)]">{coach.experience} experience</div>

                      {coach.contact && (
                        <a
                          href={`tel:+91${coach.contact}`}
                          className="mt-4 flex items-center gap-2 text-sm font-body text-[var(--accent-green)] hover:underline"
                        >
                          <Phone size={13} />
                          +91 {coach.contact}
                        </a>
                      )}
                    </div>

                    {/* Middle — bio */}
                    <div className="p-8 sm:p-10 border-r border-[var(--border)]">
                      <div className="section-label mb-3">About</div>
                      <p className="text-base font-body text-[var(--text-secondary)] leading-relaxed mb-6">{coach.bio}</p>

                      <div className="section-label mb-3">Specialization</div>
                      <div className="badge-green text-xs">{coach.specialization}</div>
                    </div>

                    {/* Right — achievements */}
                    <div className="p-8 sm:p-10">
                      <div className="section-label mb-4">Achievements</div>
                      <div className="space-y-3">
                        {coach.achievements.map((a) => (
                          <div key={a} className="flex items-start gap-3">
                            <Award size={14} className="text-[var(--accent-gold)] mt-0.5 flex-shrink-0" />
                            <span className="text-sm font-body text-[var(--text-secondary)]">{a}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </AnimateIn>
            ))}
          </div>
        </div>
      </section>

      {/* Join as coach CTA */}
      <section className="py-16 bg-[var(--bg-secondary)] border-t border-[var(--border)]">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 text-center">
          <AnimateIn>
            <h2
              className="text-4xl font-bold text-[var(--text-primary)] mb-4"
              style={{ fontFamily: 'var(--font-oswald)' }}
            >
              PASSIONATE ABOUT COACHING?
            </h2>
            <p className="text-base font-body text-[var(--text-secondary)] mb-8">
              We are always looking for dedicated coaches to join our team. Get in touch!
            </p>
            <Link href="/contact" className="btn-primary">Contact Us</Link>
          </AnimateIn>
        </div>
      </section>
    </div>
  )
}
