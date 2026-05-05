import { Metadata } from 'next'
import Link from 'next/link'
import { ArrowRight, Target, Heart, Lightbulb, Globe } from 'lucide-react'
import AnimateIn from '@/components/AnimateIn'

export const metadata: Metadata = {
  title: 'About Us',
  description: 'Learn about Young Warriors Cricket Club — our story, vision, mission, and commitment to youth cricket development.',
}

const TIMELINE = [
  { year: '2025', title: 'Academy Founded', desc: 'Young Warriors Cricket Club established in Nerori, Jharkhand with a vision to nurture local cricket talent.' },
  { year: 'Q2 2025', title: 'First Batch Enrolled', desc: '40+ players joined across Under 8, Under 15, and Above 15 programs. Training begins at Mura and Nerori grounds.' },
  { year: 'Q3 2025', title: 'First Tournament', desc: 'Academy fields teams in district-level youth tournaments for the first time with impressive debut performances.' },
  { year: 'Q4 2025', title: 'Expanded Facilities', desc: 'New batting nets and fitness zone added. Video analysis introduced for the Above 15 program.' },
  { year: '2026', title: 'State Level Target', desc: 'Goal: qualify 5+ players for state-level trials. Expand to 150+ active members and open new training location.' },
]

const VALUES = [
  { icon: Target, title: 'Excellence', desc: 'We push every player to discover and exceed their potential through rigorous, structured training.' },
  { icon: Heart, title: 'Discipline', desc: 'Cricket is built on discipline. We instil the habits that separate good players from great ones.' },
  { icon: Lightbulb, title: 'Innovation', desc: 'Modern coaching methods, video analysis, and fitness science combined with proven cricketing wisdom.' },
  { icon: Globe, title: 'Inclusion', desc: 'Cricket is for everyone. Regardless of background, every young player deserves elite coaching access.' },
]

export default function AboutPage() {
  return (
    <div className="overflow-x-hidden">
      {/* Header */}
      <section className="py-16 sm:py-24 hero-gradient border-b border-[var(--border)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <AnimateIn>
            <span className="section-label">Our Story</span>
            <h1
              className="text-5xl sm:text-7xl font-bold text-[var(--text-primary)] mt-2 mb-6"
              style={{ fontFamily: 'var(--font-oswald)' }}
            >
              ABOUT
              <br />
              <span className="gradient-text">YOUNG WARRIORS</span>
            </h1>
            <p className="text-xl font-body text-[var(--text-secondary)] max-w-2xl leading-relaxed">
              Born from a passion for cricket and a belief that every child in Jharkhand deserves world-class coaching, Young Warriors Cricket Club is more than an academy — it's a movement.
            </p>
          </AnimateIn>
        </div>
      </section>

      {/* Story */}
      <section className="py-16 sm:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            <AnimateIn direction="left">
              <span className="section-label">The Beginning</span>
              <h2
                className="text-4xl font-bold text-[var(--text-primary)] mt-2 mb-6"
                style={{ fontFamily: 'var(--font-oswald)' }}
              >
                FROM A DREAM TO
                <br />
                A DYNASTY
              </h2>
              <div className="space-y-4 text-base font-body text-[var(--text-secondary)] leading-relaxed">
                <p>
                  Young Warriors Cricket Club was founded in 2025 with a singular mission: to provide structured, professional cricket coaching to the talented youth of Nerori and surrounding areas in Jharkhand.
                </p>
                <p>
                  Head Coach Chandrakant Mahto, with over 12 years of playing and coaching experience, saw the raw talent in local youth going untapped due to lack of formal training infrastructure. He assembled a team of dedicated coaches and launched the academy.
                </p>
                <p>
                  Starting with just a handful of players, the academy quickly grew as word spread about the quality of coaching and the genuine care for each player's development. Today, we train 120+ players across three age groups and multiple locations.
                </p>
              </div>
            </AnimateIn>

            <AnimateIn direction="right" delay={150}>
              <div className="grid grid-cols-2 gap-4">
                {[
                  { label: 'Founded', value: '2025' },
                  { label: 'Players', value: '120+' },
                  { label: 'Coaches', value: '3' },
                  { label: 'Locations', value: '3' },
                ].map(({ label, value }) => (
                  <div key={label} className="card p-6 text-center">
                    <div
                      className="text-4xl font-bold gradient-text mb-1"
                      style={{ fontFamily: 'var(--font-oswald)' }}
                    >
                      {value}
                    </div>
                    <div className="text-sm font-body text-[var(--text-muted)] uppercase tracking-widest font-medium">
                      {label}
                    </div>
                  </div>
                ))}
              </div>
            </AnimateIn>
          </div>
        </div>
      </section>

      {/* Vision & Mission */}
      <section className="py-16 sm:py-24 bg-[var(--bg-secondary)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid md:grid-cols-2 gap-8">
            <AnimateIn delay={0}>
              <div className="card p-8 border-l-4 border-l-[var(--accent-green)]">
                <div className="section-label mb-4">Our Vision</div>
                <h3
                  className="text-3xl font-bold text-[var(--text-primary)] mb-4"
                  style={{ fontFamily: 'var(--font-oswald)' }}
                >
                  SHAPING THE FUTURE OF JHARKHAND CRICKET
                </h3>
                <p className="text-base font-body text-[var(--text-secondary)] leading-relaxed">
                  To become Jharkhand's premier youth cricket development center — producing state, national, and international cricketers who carry the spirit and grit of Young Warriors wherever they play.
                </p>
              </div>
            </AnimateIn>

            <AnimateIn delay={120}>
              <div className="card p-8 border-l-4 border-l-[var(--accent-gold)]">
                <div className="text-xs font-display font-semibold tracking-[0.2em] uppercase text-[var(--accent-gold)] mb-4">Our Mission</div>
                <h3
                  className="text-3xl font-bold text-[var(--text-primary)] mb-4"
                  style={{ fontFamily: 'var(--font-oswald)' }}
                >
                  ACCESSIBLE EXCELLENCE FOR EVERY YOUNG PLAYER
                </h3>
                <p className="text-base font-body text-[var(--text-secondary)] leading-relaxed">
                  To provide professional-grade cricket coaching that is affordable, structured, and inclusive — empowering every young player with the skills, discipline, and confidence to succeed both on and off the field.
                </p>
              </div>
            </AnimateIn>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-16 sm:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <AnimateIn>
            <div className="text-center mb-12">
              <span className="section-label">What We Stand For</span>
              <h2
                className="text-4xl sm:text-5xl font-bold text-[var(--text-primary)] mt-2"
                style={{ fontFamily: 'var(--font-oswald)' }}
              >
                OUR CORE VALUES
              </h2>
            </div>
          </AnimateIn>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {VALUES.map((v, i) => (
              <AnimateIn key={v.title} delay={i * 80}>
                <div className="card p-6 text-center group">
                  <div className="w-12 h-12 rounded-full bg-[var(--accent-green)] bg-opacity-10 flex items-center justify-center mx-auto mb-4 group-hover:bg-opacity-20 transition-all">
                    <v.icon size={20} className="text-[var(--accent-green)]" />
                  </div>
                  <h3
                    className="text-lg font-bold text-[var(--text-primary)] mb-2"
                    style={{ fontFamily: 'var(--font-oswald)' }}
                  >
                    {v.title}
                  </h3>
                  <p className="text-sm font-body text-[var(--text-secondary)] leading-relaxed">{v.desc}</p>
                </div>
              </AnimateIn>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-16 sm:py-24 bg-[var(--bg-secondary)]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <AnimateIn>
            <div className="text-center mb-12">
              <span className="section-label">Our Journey</span>
              <h2
                className="text-4xl sm:text-5xl font-bold text-[var(--text-primary)] mt-2"
                style={{ fontFamily: 'var(--font-oswald)' }}
              >
                FUTURE GOALS TIMELINE
              </h2>
            </div>
          </AnimateIn>

          <div className="relative">
            <div className="absolute left-8 top-0 bottom-0 w-px bg-[var(--border)]" />
            <div className="space-y-8">
              {TIMELINE.map((item, i) => (
                <AnimateIn key={item.year} delay={i * 100}>
                  <div className="flex gap-6 pl-8 relative">
                    <div className="absolute left-0 top-1.5 w-4 h-4 rounded-full border-2 border-[var(--accent-green)] bg-[var(--bg-primary)] flex-shrink-0 -translate-x-1/2" />
                    <div className="card p-5 flex-1">
                      <div className="section-label mb-1">{item.year}</div>
                      <h3
                        className="text-lg font-bold text-[var(--text-primary)] mb-2"
                        style={{ fontFamily: 'var(--font-oswald)' }}
                      >
                        {item.title}
                      </h3>
                      <p className="text-sm font-body text-[var(--text-secondary)] leading-relaxed">{item.desc}</p>
                    </div>
                  </div>
                </AnimateIn>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 sm:py-20">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 text-center">
          <AnimateIn>
            <h2
              className="text-4xl font-bold text-[var(--text-primary)] mb-4"
              style={{ fontFamily: 'var(--font-oswald)' }}
            >
              BE PART OF THE STORY
            </h2>
            <p className="text-base font-body text-[var(--text-secondary)] mb-8">
              Every champion was once a beginner. Join Young Warriors and write your chapter.
            </p>
            <Link href="/register" className="btn-primary text-base px-8 py-3.5">
              Join the Academy <ArrowRight size={16} />
            </Link>
          </AnimateIn>
        </div>
      </section>
    </div>
  )
}
