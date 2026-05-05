import Link from 'next/link'
import { ArrowRight, Play, MapPin, Clock, Star, ChevronRight, Trophy, Users, Target, Zap } from 'lucide-react'
import { STATS, PROGRAMS, COACHES, TESTIMONIALS, SCHEDULE, FACILITIES, ACADEMY } from '@/lib/data'
import StatsCounter from '@/components/StatsCounter'
import AnimateIn from '@/components/AnimateIn'
import TestimonialsSlider from '@/components/TestimonialsSlider'

export default function HomePage() {
  return (
    <div className="overflow-x-hidden">
      {/* ── HERO ────────────────────────────────────────────────── */}
      <section className="relative min-h-[92vh] flex items-center hero-gradient overflow-hidden">
        {/* Decorative cricket field lines */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          {/* Pitch oval */}
          <div className="absolute right-[-10%] top-[10%] w-[60vw] h-[80vh] border border-[var(--border)] rounded-full opacity-30" />
          <div className="absolute right-[5%] top-[20%] w-[40vw] h-[60vh] border border-[var(--accent-green)] rounded-full opacity-10" />
          {/* Cricket ball circles */}
          <div className="absolute top-[15%] right-[20%] w-64 h-64 rounded-full bg-[var(--accent-green)] opacity-[0.04] blur-3xl" />
          <div className="absolute bottom-[20%] left-[10%] w-96 h-96 rounded-full bg-[var(--accent-gold)] opacity-[0.04] blur-3xl" />
          {/* Grid pattern */}
          <svg className="absolute inset-0 w-full h-full opacity-[0.025]" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
                <path d="M 40 0 L 0 0 0 40" fill="none" stroke="currentColor" strokeWidth="1" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#grid)" />
          </svg>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 w-full py-20">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            {/* Left — Copy */}
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-[var(--accent-green)] bg-opacity-10 border border-[var(--accent-green)] border-opacity-20 rounded-sm mb-6">
                <div className="w-1.5 h-1.5 rounded-full bg-[var(--accent-green)] animate-pulse" />
                <span className="text-xs font-display font-semibold tracking-[0.2em] uppercase text-[var(--accent-green)]">
                  Est. {ACADEMY.established} · Nerori, Jharkhand
                </span>
              </div>

              <h1
                className="font-bold leading-none mb-6 text-[var(--text-primary)]"
                style={{ fontFamily: 'var(--font-oswald)', fontSize: 'clamp(3rem, 8vw, 5.5rem)' }}
              >
                YOUNG
                <br />
                <span className="gradient-text">WARRIORS</span>
                <br />
                CRICKET CLUB
              </h1>

              <p className="text-lg font-body text-[var(--text-secondary)] mb-8 max-w-lg leading-relaxed">
                Where champions are forged. Professional coaching, structured training, and a pathway to excellence — for cricketers aged 6 and above.
              </p>

              <div
                className="text-2xl font-bold tracking-[0.3em] text-[var(--accent-green)] mb-10"
                style={{ fontFamily: 'var(--font-oswald)' }}
              >
                LEARN • PLAY • EARN
              </div>

              <div className="flex flex-wrap gap-4">
                <Link href="/register" className="btn-primary text-base px-8 py-3.5">
                  Register Now
                  <ArrowRight size={18} />
                </Link>
                <Link href="/programs" className="btn-secondary text-base px-8 py-3.5">
                  View Programs
                </Link>
              </div>

              {/* Quick facts */}
              <div className="flex flex-wrap gap-6 mt-10 pt-8 border-t border-[var(--border)]">
                <div className="flex items-center gap-2">
                  <Clock size={15} className="text-[var(--accent-green)]" />
                  <span className="text-sm font-body text-[var(--text-secondary)]">Daily 4–6 PM</span>
                </div>
                <div className="flex items-center gap-2">
                  <MapPin size={15} className="text-[var(--accent-green)]" />
                  <span className="text-sm font-body text-[var(--text-secondary)]">Nerori & Mura</span>
                </div>
                <div className="flex items-center gap-2">
                  <Users size={15} className="text-[var(--accent-green)]" />
                  <span className="text-sm font-body text-[var(--text-secondary)]">Ages 6+</span>
                </div>
              </div>
            </div>

            {/* Right — Visual Card */}
            <div className="relative hidden lg:flex justify-center items-center">
              <div className="relative">
                {/* Main card */}
                <div className="card w-80 p-8 bg-[var(--surface)]">
                  {/* Cricket ball graphic */}
                  <div className="relative mx-auto w-32 h-32 mb-6">
                    <svg viewBox="0 0 100 100" className="w-full h-full drop-shadow-xl">
                      <circle cx="50" cy="50" r="48" fill="#DC2626" />
                      <circle cx="50" cy="50" r="48" fill="url(#ballGrad)" />
                      <defs>
                        <radialGradient id="ballGrad" cx="35%" cy="30%">
                          <stop offset="0%" stopColor="#EF4444" />
                          <stop offset="100%" stopColor="#991B1B" />
                        </radialGradient>
                      </defs>
                      {/* Seam lines */}
                      <path d="M 50 2 Q 80 25 50 50 Q 20 75 50 98" fill="none" stroke="white" strokeWidth="1.5" opacity="0.6" />
                      <path d="M 2 50 Q 25 20 50 50 Q 75 80 98 50" fill="none" stroke="white" strokeWidth="1.5" opacity="0.6" />
                      {/* Stitches */}
                      {[20, 30, 40, 60, 70, 80].map((y) => (
                        <line key={y} x1="45" y1={y} x2="55" y2={y} stroke="white" strokeWidth="1" opacity="0.4" />
                      ))}
                      <circle cx="35" cy="35" r="8" fill="white" opacity="0.08" />
                    </svg>
                  </div>

                  <div
                    className="text-2xl font-bold text-center text-[var(--text-primary)] mb-2"
                    style={{ fontFamily: 'var(--font-oswald)' }}
                  >
                    JOIN THE ACADEMY
                  </div>
                  <p className="text-sm font-body text-[var(--text-muted)] text-center mb-6">
                    Admissions open for 2025 season
                  </p>

                  <div className="space-y-3 mb-6">
                    {[
                      { icon: Trophy, text: '3 Expert Coaches' },
                      { icon: Target, text: 'All Age Groups' },
                      { icon: Zap, text: '₹500/month only' },
                    ].map(({ icon: Icon, text }) => (
                      <div key={text} className="flex items-center gap-3">
                        <div className="w-7 h-7 rounded-sm bg-[var(--accent-green)] bg-opacity-10 flex items-center justify-center flex-shrink-0">
                          <Icon size={13} className="text-[var(--accent-green)]" />
                        </div>
                        <span className="text-sm font-body text-[var(--text-secondary)]">{text}</span>
                      </div>
                    ))}
                  </div>

                  <Link href="/register" className="btn-primary w-full justify-center text-sm">
                    Start Your Journey
                    <ArrowRight size={14} />
                  </Link>
                </div>

                {/* Floating badge */}
                <div className="absolute -top-4 -right-4 card px-3 py-2 bg-[var(--accent-gold)] border-none text-white">
                  <div className="text-lg font-bold leading-none" style={{ fontFamily: 'var(--font-oswald)' }}>₹2500</div>
                  <div className="text-[10px] font-medium opacity-80">Admission</div>
                </div>
                <div className="absolute -bottom-4 -left-4 card px-3 py-2">
                  <div className="flex items-center gap-1.5">
                    <div className="flex">
                      {[1,2,3,4,5].map(i => (
                        <Star key={i} size={10} fill="#C9A94D" className="text-[var(--accent-gold)]" />
                      ))}
                    </div>
                    <span className="text-xs font-body font-medium text-[var(--text-secondary)]">5.0 Rated</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-40">
          <span className="text-[10px] font-body tracking-widest uppercase text-[var(--text-muted)]">Scroll</span>
          <div className="w-px h-12 bg-gradient-to-b from-[var(--accent-green)] to-transparent" />
        </div>
      </section>

      {/* ── STATS ───────────────────────────────────────────────── */}
      <section className="border-y border-[var(--border)] bg-[var(--bg-secondary)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12 sm:py-16">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 sm:gap-12">
            {STATS.map((stat, i) => (
              <AnimateIn key={stat.label} delay={i * 100}>
                <StatsCounter
                  end={stat.value}
                  suffix={stat.suffix}
                  label={stat.label}
                  delay={i * 150}
                />
              </AnimateIn>
            ))}
          </div>
        </div>
      </section>

      {/* ── HIGHLIGHTS ──────────────────────────────────────────── */}
      <section className="py-16 sm:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <AnimateIn>
            <div className="mb-12 sm:mb-16">
              <span className="section-label">Why Choose Us</span>
              <h2
                className="text-4xl sm:text-5xl font-bold text-[var(--text-primary)] mt-2"
                style={{ fontFamily: 'var(--font-oswald)' }}
              >
                BUILT FOR
                <br />
                <span className="gradient-text">CHAMPIONS</span>
              </h2>
            </div>
          </AnimateIn>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {[
              {
                icon: Trophy,
                title: 'Professional Programs',
                desc: 'Age-specific training programs from Under 8 to adult level, structured for maximum skill development.',
                href: '/programs',
              },
              {
                icon: Users,
                title: 'Expert Coaches',
                desc: '3 dedicated coaches with combined 30+ years of experience in coaching and playing cricket.',
                href: '/coaches',
              },
              {
                icon: Target,
                title: 'Multiple Grounds',
                desc: 'Training at Kasturba, Mura, and Nerori — giving players varied pitch and field experience.',
                href: '/facilities',
              },
              {
                icon: Clock,
                title: 'Flexible Timings',
                desc: 'Evening weekday sessions (4–6 PM) and early morning Sunday sessions (6–9 AM) to suit all schedules.',
                href: '/schedule',
              },
              {
                icon: Zap,
                title: 'Affordable Fees',
                desc: 'Premium coaching at just ₹500/month, making quality cricket training accessible to all.',
                href: '/fees',
              },
              {
                icon: Star,
                title: 'Gamified Rankings',
                desc: 'Performance-based leaderboard tracking batting, bowling, fielding, fitness, and discipline.',
                href: '/rankings',
              },
            ].map((item, i) => (
              <AnimateIn key={item.title} delay={i * 80}>
                <Link href={item.href} className="card group p-6 block">
                  <div className="w-10 h-10 rounded-sm bg-[var(--accent-green)] bg-opacity-10 flex items-center justify-center mb-4 group-hover:bg-opacity-20 transition-all duration-200">
                    <item.icon size={18} className="text-[var(--accent-green)]" />
                  </div>
                  <h3
                    className="text-lg font-bold text-[var(--text-primary)] mb-2"
                    style={{ fontFamily: 'var(--font-oswald)' }}
                  >
                    {item.title}
                  </h3>
                  <p className="text-sm font-body text-[var(--text-secondary)] leading-relaxed">
                    {item.desc}
                  </p>
                  <div className="flex items-center gap-1 mt-4 text-xs font-display font-semibold text-[var(--accent-green)] opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                    Learn more <ChevronRight size={12} />
                  </div>
                </Link>
              </AnimateIn>
            ))}
          </div>
        </div>
      </section>

      {/* ── PROGRAMS PREVIEW ────────────────────────────────────── */}
      <section className="py-16 sm:py-24 bg-[var(--bg-secondary)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <AnimateIn>
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
              <div>
                <span className="section-label">Training Programs</span>
                <h2
                  className="text-4xl sm:text-5xl font-bold text-[var(--text-primary)] mt-2"
                  style={{ fontFamily: 'var(--font-oswald)' }}
                >
                  FIND YOUR
                  <br />
                  <span className="gradient-text">LEVEL</span>
                </h2>
              </div>
              <Link href="/programs" className="btn-secondary text-sm self-start sm:self-auto">
                All Programs <ArrowRight size={14} />
              </Link>
            </div>
          </AnimateIn>

          <div className="grid md:grid-cols-3 gap-6">
            {PROGRAMS.map((prog, i) => (
              <AnimateIn key={prog.id} delay={i * 120}>
                <div className="card group overflow-hidden">
                  {/* Header */}
                  <div className={`p-6 ${
                    prog.color === 'green' ? 'bg-[var(--accent-green)]' :
                    prog.color === 'gold' ? 'bg-[var(--accent-gold)]' :
                    'bg-[var(--text-primary)]'
                  }`}>
                    <div className="flex items-start justify-between">
                      <div>
                        <div className="text-white text-opacity-70 text-xs font-display tracking-widest uppercase mb-1">
                          {prog.ageGroup}
                        </div>
                        <h3
                          className="text-3xl font-bold text-white leading-none"
                          style={{ fontFamily: 'var(--font-oswald)' }}
                        >
                          {prog.title}
                        </h3>
                        <div className="text-white text-opacity-80 text-sm mt-1 font-body">{prog.subtitle}</div>
                      </div>
                      <span className="text-xs font-display font-semibold tracking-wider uppercase bg-white bg-opacity-20 text-white px-2 py-1 rounded-sm">
                        {prog.level}
                      </span>
                    </div>

                    {/* Progress bar — enrollment */}
                    <div className="mt-4">
                      <div className="flex justify-between text-xs text-white text-opacity-70 mb-1.5 font-body">
                        <span>{prog.enrolled}/{prog.capacity} enrolled</span>
                        <span>{Math.round((prog.enrolled / prog.capacity) * 100)}%</span>
                      </div>
                      <div className="h-1.5 bg-white bg-opacity-20 rounded-full overflow-hidden">
                        <div
                          className="h-full bg-white bg-opacity-70 rounded-full transition-all duration-1000"
                          style={{ width: `${(prog.enrolled / prog.capacity) * 100}%` }}
                        />
                      </div>
                    </div>
                  </div>

                  {/* Body */}
                  <div className="p-6">
                    <p className="text-sm font-body text-[var(--text-secondary)] mb-4 leading-relaxed">
                      {prog.description}
                    </p>

                    <div className="flex flex-wrap gap-1.5 mb-5">
                      {prog.skills.map((s) => (
                        <span key={s} className="badge-gray text-[10px]">{s}</span>
                      ))}
                    </div>

                    <div className="flex items-center justify-between pt-4 border-t border-[var(--border)]">
                      <div>
                        <div className="text-xs text-[var(--text-muted)] font-body">Monthly fee</div>
                        <div
                          className="text-xl font-bold text-[var(--accent-green)]"
                          style={{ fontFamily: 'var(--font-oswald)' }}
                        >
                          ₹{prog.fees.monthly}
                        </div>
                      </div>
                      <Link
                        href="/register"
                        className="btn-primary text-xs py-2 px-4"
                      >
                        Join Now
                      </Link>
                    </div>
                  </div>
                </div>
              </AnimateIn>
            ))}
          </div>
        </div>
      </section>

      {/* ── SCHEDULE PREVIEW ────────────────────────────────────── */}
      <section className="py-16 sm:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <AnimateIn direction="left">
              <span className="section-label">Training Schedule</span>
              <h2
                className="text-4xl sm:text-5xl font-bold text-[var(--text-primary)] mt-2 mb-6"
                style={{ fontFamily: 'var(--font-oswald)' }}
              >
                COMMIT TO
                <br />
                <span className="gradient-text">GREATNESS</span>
              </h2>
              <p className="text-base font-body text-[var(--text-secondary)] mb-8 leading-relaxed">
                Structured sessions designed to maximize skill development while building discipline, teamwork, and mental toughness.
              </p>
              <Link href="/schedule" className="btn-primary">
                Full Schedule <ArrowRight size={16} />
              </Link>
            </AnimateIn>

            <AnimateIn direction="right" delay={150}>
              <div className="space-y-4">
                {[SCHEDULE.daily, SCHEDULE.sunday].map((s) => (
                  <div key={s.label} className="card p-6">
                    <div className="flex items-start justify-between mb-4">
                      <div>
                        <h3
                          className="text-xl font-bold text-[var(--text-primary)]"
                          style={{ fontFamily: 'var(--font-oswald)' }}
                        >
                          {s.days}
                        </h3>
                        <div className="flex items-center gap-2 mt-1">
                          <Clock size={13} className="text-[var(--accent-green)]" />
                          <span className="text-sm font-body font-medium text-[var(--accent-green)]">{s.time}</span>
                        </div>
                      </div>
                      <span className={`badge text-xs ${s.type === 'Evening' ? 'badge-green' : 'badge-gold'}`}>
                        {s.type}
                      </span>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {s.activities.map((a) => (
                        <span key={a} className="badge-gray text-[10px]">{a}</span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </AnimateIn>
          </div>
        </div>
      </section>

      {/* ── COACHES PREVIEW ─────────────────────────────────────── */}
      <section className="py-16 sm:py-24 bg-[var(--bg-secondary)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <AnimateIn>
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
              <div>
                <span className="section-label">Meet the Coaches</span>
                <h2
                  className="text-4xl sm:text-5xl font-bold text-[var(--text-primary)] mt-2"
                  style={{ fontFamily: 'var(--font-oswald)' }}
                >
                  TRAINED BY THE
                  <br />
                  <span className="gradient-text">BEST</span>
                </h2>
              </div>
              <Link href="/coaches" className="btn-secondary text-sm self-start sm:self-auto">
                All Coaches <ArrowRight size={14} />
              </Link>
            </div>
          </AnimateIn>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {COACHES.map((coach, i) => (
              <AnimateIn key={coach.id} delay={i * 100}>
                <div className="card p-6 group">
                  {/* Avatar placeholder */}
                  <div className="w-16 h-16 rounded-full bg-gradient-to-br from-[var(--accent-green)] to-[var(--accent-green-light)] flex items-center justify-center mb-4 group-hover:scale-105 transition-transform duration-300">
                    <span
                      className="text-2xl font-bold text-white"
                      style={{ fontFamily: 'var(--font-oswald)' }}
                    >
                      {coach.name.charAt(0)}
                    </span>
                  </div>

                  <div className="flex items-start justify-between mb-2">
                    <div>
                      <h3
                        className="text-lg font-bold text-[var(--text-primary)]"
                        style={{ fontFamily: 'var(--font-oswald)' }}
                      >
                        {coach.name}
                      </h3>
                      <div className="text-sm font-body text-[var(--accent-green)] font-medium">{coach.role}</div>
                    </div>
                    <span className={`badge text-[10px] ${coach.type === 'full-time' ? 'badge-green' : 'badge-gold'}`}>
                      {coach.type === 'full-time' ? 'Full Time' : 'Part Time'}
                    </span>
                  </div>

                  <p className="text-sm font-body text-[var(--text-secondary)] leading-relaxed mb-4 line-clamp-2">
                    {coach.bio}
                  </p>

                  <div className="flex items-center justify-between pt-4 border-t border-[var(--border)]">
                    <span className="text-xs font-body text-[var(--text-muted)]">{coach.experience} experience</span>
                    <span className="text-xs font-body font-medium text-[var(--text-secondary)]">{coach.specialization}</span>
                  </div>
                </div>
              </AnimateIn>
            ))}
          </div>
        </div>
      </section>

      {/* ── TESTIMONIALS ────────────────────────────────────────── */}
      <section className="py-16 sm:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <AnimateIn>
            <div className="text-center mb-12">
              <span className="section-label">Testimonials</span>
              <h2
                className="text-4xl sm:text-5xl font-bold text-[var(--text-primary)] mt-2"
                style={{ fontFamily: 'var(--font-oswald)' }}
              >
                WHAT FAMILIES
                <br />
                <span className="gradient-text">SAY ABOUT US</span>
              </h2>
            </div>
          </AnimateIn>
          <TestimonialsSlider />
        </div>
      </section>

      {/* ── MAP SECTION ─────────────────────────────────────────── */}
      <section className="py-16 sm:py-24 bg-[var(--bg-secondary)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <AnimateIn>
            <div className="text-center mb-12">
              <span className="section-label">Find Us</span>
              <h2
                className="text-4xl sm:text-5xl font-bold text-[var(--text-primary)] mt-2"
                style={{ fontFamily: 'var(--font-oswald)' }}
              >
                OUR LOCATION
              </h2>
              <p className="text-base font-body text-[var(--text-secondary)] mt-3">
                Nerori, Jharkhand — Serving players from Kasturba, Mura & surrounding areas
              </p>
            </div>
          </AnimateIn>

          <AnimateIn delay={150}>
            <div className="card overflow-hidden h-80 sm:h-96 relative">
              <iframe
                src="https://maps.google.com/maps?q=Nerori,Jharkhand&z=13&output=embed"
                className="w-full h-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Young Warriors Cricket Club Location"
              />
              <div className="absolute top-4 left-4 card px-4 py-3 flex items-center gap-3 pointer-events-none">
                <MapPin size={16} className="text-[var(--accent-green)]" />
                <div>
                  <div
                    className="text-sm font-bold text-[var(--text-primary)]"
                    style={{ fontFamily: 'var(--font-oswald)' }}
                  >
                    YOUNG WARRIORS CC
                  </div>
                  <div className="text-xs font-body text-[var(--text-muted)]">Nerori, Jharkhand</div>
                </div>
              </div>
            </div>
          </AnimateIn>
        </div>
      </section>

      {/* ── CTA ─────────────────────────────────────────────────── */}
      <section className="py-20 sm:py-28 relative overflow-hidden">
        <div className="absolute inset-0 bg-[var(--accent-green)] opacity-[0.03]" />
        <div className="absolute inset-0">
          <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-[var(--accent-green)] to-transparent opacity-30" />
          <div className="absolute bottom-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-[var(--accent-gold)] to-transparent opacity-30" />
        </div>
        <div className="max-w-3xl mx-auto px-4 sm:px-6 text-center relative">
          <AnimateIn>
            <span className="section-label">Limited Spots</span>
            <h2
              className="text-4xl sm:text-6xl font-bold text-[var(--text-primary)] mt-3 mb-6"
              style={{ fontFamily: 'var(--font-oswald)' }}
            >
              READY TO START YOUR
              <br />
              <span className="gradient-text">CRICKET JOURNEY?</span>
            </h2>
            <p className="text-lg font-body text-[var(--text-secondary)] mb-10 leading-relaxed">
              Join Young Warriors Cricket Club today. One-time admission of ₹2500 and just ₹500/month — no hidden costs.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/register" className="btn-primary text-base px-10 py-4">
                Register Now <ArrowRight size={18} />
              </Link>
              <Link
                href={`https://wa.me/91${ACADEMY.whatsapp}?text=Hi!%20I%27d%20like%20to%20join%20Young%20Warriors%20Cricket%20Club.`}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary text-base px-10 py-4"
              >
                WhatsApp Us
              </Link>
            </div>
          </AnimateIn>
        </div>
      </section>
    </div>
  )
}
