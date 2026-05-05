import { Metadata } from 'next'
import Link from 'next/link'
import { ArrowRight, MapPin, Clock, Users, CheckCircle } from 'lucide-react'
import { PROGRAMS } from '@/lib/data'
import AnimateIn from '@/components/AnimateIn'

export const metadata: Metadata = {
  title: 'Training Programs',
  description: 'Cricket training programs for all ages — Under 8, Under 15, and Above 15. Professional coaching in Nerori, Mura, and Kasturba.',
}

export default function ProgramsPage() {
  return (
    <div className="overflow-x-hidden">
      {/* Header */}
      <section className="py-16 sm:py-24 hero-gradient border-b border-[var(--border)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <AnimateIn>
            <span className="section-label">Training Programs</span>
            <h1
              className="text-5xl sm:text-7xl font-bold text-[var(--text-primary)] mt-2 mb-6"
              style={{ fontFamily: 'var(--font-oswald)' }}
            >
              FIND YOUR
              <br />
              <span className="gradient-text">PROGRAM</span>
            </h1>
            <p className="text-xl font-body text-[var(--text-secondary)] max-w-2xl leading-relaxed">
              Structured programs tailored to every age and skill level — from first-time players to aspiring district cricketers.
            </p>
          </AnimateIn>
        </div>
      </section>

      {/* Program cards */}
      <section className="py-16 sm:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="space-y-12">
            {PROGRAMS.map((prog, i) => (
              <AnimateIn key={prog.id} delay={i * 100}>
                <div className="card overflow-hidden">
                  <div className="grid lg:grid-cols-3">
                    {/* Left — colored band */}
                    <div className={`p-8 sm:p-10 flex flex-col justify-between ${
                      prog.color === 'green' ? 'bg-[var(--accent-green)]' :
                      prog.color === 'gold' ? 'bg-[var(--accent-gold)]' :
                      'bg-[var(--text-primary)]'
                    }`}>
                      <div>
                        <div className="text-white text-opacity-70 text-xs font-display tracking-widest uppercase mb-2">
                          {prog.ageGroup}
                        </div>
                        <h2
                          className="text-5xl font-bold text-white leading-none mb-2"
                          style={{ fontFamily: 'var(--font-oswald)' }}
                        >
                          {prog.title}
                        </h2>
                        <div className="text-white text-opacity-80 text-lg font-body">{prog.subtitle}</div>
                      </div>

                      <div className="mt-8">
                        <div className="text-white text-opacity-60 text-xs font-body mb-2">Enrollment</div>
                        <div className="h-2 bg-white bg-opacity-20 rounded-full overflow-hidden mb-1.5">
                          <div
                            className="h-full bg-white bg-opacity-70 rounded-full"
                            style={{ width: `${(prog.enrolled / prog.capacity) * 100}%` }}
                          />
                        </div>
                        <div className="text-white text-opacity-70 text-xs font-body">
                          {prog.enrolled} of {prog.capacity} spots filled
                        </div>
                      </div>
                    </div>

                    {/* Middle */}
                    <div className="p-8 sm:p-10 border-r border-[var(--border)]">
                      <p className="text-base font-body text-[var(--text-secondary)] leading-relaxed mb-6">
                        {prog.description}
                      </p>

                      <div className="space-y-3 mb-6">
                        <div className="flex items-center gap-3">
                          <MapPin size={15} className="text-[var(--accent-green)] flex-shrink-0" />
                          <span className="text-sm font-body text-[var(--text-secondary)]">
                            {prog.locations.join(', ')}
                          </span>
                        </div>
                        <div className="flex items-center gap-3">
                          <Clock size={15} className="text-[var(--accent-green)] flex-shrink-0" />
                          <span className="text-sm font-body text-[var(--text-secondary)]">
                            Duration: {prog.duration}
                          </span>
                        </div>
                        <div className="flex items-center gap-3">
                          <Users size={15} className="text-[var(--accent-green)] flex-shrink-0" />
                          <span className="text-sm font-body text-[var(--text-secondary)]">
                            Max {prog.capacity} players per batch
                          </span>
                        </div>
                      </div>

                      <div className="flex flex-wrap gap-2">
                        {prog.skills.map((s) => (
                          <span key={s} className="badge-green text-[10px]">{s}</span>
                        ))}
                      </div>
                    </div>

                    {/* Right — fees & highlights */}
                    <div className="p-8 sm:p-10">
                      <div className="mb-6">
                        <div className="text-xs font-body text-[var(--text-muted)] uppercase tracking-widest mb-1">Admission Fee</div>
                        <div
                          className="text-4xl font-bold text-[var(--text-primary)]"
                          style={{ fontFamily: 'var(--font-oswald)' }}
                        >
                          ₹{prog.fees.admission.toLocaleString('en-IN')}
                        </div>
                        <div className="text-sm font-body text-[var(--text-muted)] mt-1">
                          + ₹{prog.fees.monthly}/month
                        </div>
                      </div>

                      <div className="space-y-2 mb-8">
                        {prog.highlights.map((h) => (
                          <div key={h} className="flex items-start gap-2.5">
                            <CheckCircle size={14} className="text-[var(--accent-green)] mt-0.5 flex-shrink-0" />
                            <span className="text-sm font-body text-[var(--text-secondary)]">{h}</span>
                          </div>
                        ))}
                      </div>

                      <Link href="/register" className="btn-primary w-full justify-center text-sm">
                        Join This Program
                        <ArrowRight size={14} />
                      </Link>
                    </div>
                  </div>
                </div>
              </AnimateIn>
            ))}
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="py-16 bg-[var(--bg-secondary)] border-t border-[var(--border)]">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 text-center">
          <AnimateIn>
            <h2
              className="text-4xl font-bold text-[var(--text-primary)] mb-4"
              style={{ fontFamily: 'var(--font-oswald)' }}
            >
              NOT SURE WHICH PROGRAM?
            </h2>
            <p className="text-base font-body text-[var(--text-secondary)] mb-8">
              WhatsApp us and our coaches will guide you to the right program based on age and experience.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/register" className="btn-primary">Register Now</Link>
              <Link href="/contact" className="btn-secondary">Contact Us</Link>
            </div>
          </AnimateIn>
        </div>
      </section>
    </div>
  )
}
