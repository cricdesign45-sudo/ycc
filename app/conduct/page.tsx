import { Metadata } from 'next'
import AnimateIn from '@/components/AnimateIn'

export const metadata: Metadata = { title: 'Code of Conduct' }

const RULES = [
  { number: '01', title: 'Respect Everyone', desc: 'Treat coaches, fellow players, parents, and opponents with respect at all times, both on and off the field.' },
  { number: '02', title: 'Punctuality', desc: 'Arrive on time for all training sessions and matches. Notify coaches in advance if unable to attend.' },
  { number: '03', title: 'Effort & Attitude', desc: 'Give 100% effort in every session. A positive, growth-oriented attitude is expected from all players.' },
  { number: '04', title: 'Equipment & Uniform', desc: 'Maintain personal cricket equipment in good condition. Wear the correct uniform for training and match days.' },
  { number: '05', title: 'Fair Play', desc: 'Play with integrity and sportsman spirit. Accept umpire decisions gracefully. No arguing or unsportsmanlike behavior.' },
  { number: '06', title: 'Zero Tolerance', desc: 'Bullying, discrimination, harassment, or abuse in any form is strictly prohibited and will result in immediate dismissal.' },
  { number: '07', title: 'Phone & Devices', desc: 'Mobile phones must be kept away during training. No social media usage or gaming during sessions.' },
  { number: '08', title: 'Ground & Facility Care', desc: 'Respect the training ground and facilities. Clean up after sessions. No damage to equipment or property.' },
]

export default function ConductPage() {
  return (
    <div className="overflow-x-hidden">
      <section className="py-16 sm:py-24 hero-gradient border-b border-[var(--border)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <AnimateIn>
            <span className="section-label">Academy Standards</span>
            <h1 className="text-5xl sm:text-7xl font-bold text-[var(--text-primary)] mt-2" style={{ fontFamily: 'var(--font-oswald)' }}>
              CODE OF<br />
              <span className="gradient-text">CONDUCT</span>
            </h1>
            <p className="text-xl font-body text-[var(--text-secondary)] max-w-2xl mt-4">
              Champions are built through discipline and respect. These standards define who we are.
            </p>
          </AnimateIn>
        </div>
      </section>

      <section className="py-16 sm:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid sm:grid-cols-2 gap-5">
            {RULES.map((rule, i) => (
              <AnimateIn key={rule.number} delay={i * 60}>
                <div className="card p-6 flex gap-5">
                  <div
                    className="text-3xl font-bold text-[var(--border)] flex-shrink-0 leading-none mt-0.5"
                    style={{ fontFamily: 'var(--font-oswald)' }}
                  >
                    {rule.number}
                  </div>
                  <div>
                    <h3
                      className="text-lg font-bold text-[var(--text-primary)] mb-2"
                      style={{ fontFamily: 'var(--font-oswald)' }}
                    >
                      {rule.title}
                    </h3>
                    <p className="text-sm font-body text-[var(--text-secondary)] leading-relaxed">{rule.desc}</p>
                  </div>
                </div>
              </AnimateIn>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
