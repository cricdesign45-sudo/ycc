import { Metadata } from 'next'
import Link from 'next/link'
import { FACILITIES } from '@/lib/data'
import AnimateIn from '@/components/AnimateIn'
import { CheckCircle } from 'lucide-react'

export const metadata: Metadata = { title: 'Facilities' }

const FACILITY_ICONS: Record<string, string> = {
  bat: '🏏', ground: '🌿', fitness: '💪', video: '📹', kit: '🎒', medical: '🏥',
}

export default function FacilitiesPage() {
  return (
    <div className="overflow-x-hidden">
      <section className="py-16 sm:py-24 hero-gradient border-b border-[var(--border)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <AnimateIn>
            <span className="section-label">World-Class Infrastructure</span>
            <h1
              className="text-5xl sm:text-7xl font-bold text-[var(--text-primary)] mt-2"
              style={{ fontFamily: 'var(--font-oswald)' }}
            >
              OUR
              <br />
              <span className="gradient-text">FACILITIES</span>
            </h1>
          </AnimateIn>
        </div>
      </section>

      <section className="py-16 sm:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {FACILITIES.map((f, i) => (
              <AnimateIn key={f.title} delay={i * 80}>
                <div className="card p-6 group">
                  <div className="text-3xl mb-4">{FACILITY_ICONS[f.icon]}</div>
                  <h3
                    className="text-lg font-bold text-[var(--text-primary)] mb-2"
                    style={{ fontFamily: 'var(--font-oswald)' }}
                  >
                    {f.title}
                  </h3>
                  <p className="text-sm font-body text-[var(--text-secondary)] leading-relaxed">{f.desc}</p>
                </div>
              </AnimateIn>
            ))}
          </div>

          <AnimateIn delay={300}>
            <div className="mt-12 card p-8">
              <h2
                className="text-2xl font-bold text-[var(--text-primary)] mb-6"
                style={{ fontFamily: 'var(--font-oswald)' }}
              >
                TRAINING LOCATIONS
              </h2>
              <div className="grid sm:grid-cols-3 gap-6">
                {[
                  { name: 'Kasturba Ground', programs: ['Under 8'], features: ['Soft ball cricket area', 'Open field', 'Basic nets'] },
                  { name: 'Mura Ground', programs: ['Under 8', 'Under 15'], features: ['Full-size pitch', 'Batting nets', 'Practice outfield'] },
                  { name: 'Nerori Main Ground', programs: ['Under 15', 'Above 15'], features: ['Tournament-grade pitch', 'Full facilities', 'Match practice area'] },
                ].map((loc) => (
                  <div key={loc.name} className="p-5 border border-[var(--border)] rounded-sm">
                    <h3
                      className="font-bold text-[var(--text-primary)] mb-2"
                      style={{ fontFamily: 'var(--font-oswald)' }}
                    >
                      {loc.name}
                    </h3>
                    <div className="flex flex-wrap gap-1 mb-3">
                      {loc.programs.map((p) => <span key={p} className="badge-green text-[10px]">{p}</span>)}
                    </div>
                    <div className="space-y-1.5">
                      {loc.features.map((f) => (
                        <div key={f} className="flex items-start gap-2">
                          <CheckCircle size={12} className="text-[var(--accent-green)] mt-0.5 flex-shrink-0" />
                          <span className="text-xs font-body text-[var(--text-secondary)]">{f}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </AnimateIn>
        </div>
      </section>
    </div>
  )
}
