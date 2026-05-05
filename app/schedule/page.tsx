import { Metadata } from 'next'
import Link from 'next/link'
import { Clock, Calendar, ArrowRight, Sun, Moon } from 'lucide-react'
import { SCHEDULE } from '@/lib/data'
import AnimateIn from '@/components/AnimateIn'

export const metadata: Metadata = {
  title: 'Training Schedule',
  description: 'Young Warriors Cricket Club training schedule — weekday evening sessions 4–6 PM and Sunday morning sessions 6–9 AM.',
}

const WEEKLY_SCHEDULE = [
  { day: 'Monday', time: '4:00 PM – 6:00 PM', focus: 'Batting Practice + Fielding', active: true },
  { day: 'Tuesday', time: '4:00 PM – 6:00 PM', focus: 'Bowling Nets + Fitness', active: true },
  { day: 'Wednesday', time: '4:00 PM – 6:00 PM', focus: 'All-Round Skills + Video Analysis', active: true },
  { day: 'Thursday', time: '4:00 PM – 6:00 PM', focus: 'Batting + Wicketkeeping', active: true },
  { day: 'Friday', time: '4:00 PM – 6:00 PM', focus: 'Fielding Drills + Fitness', active: true },
  { day: 'Saturday', time: '4:00 PM – 6:00 PM', focus: 'Practice Match / Simulation', active: true },
  { day: 'Sunday', time: '6:00 AM – 9:00 AM', focus: 'Full Match Practice + Team Strategy', active: true, special: true },
]

export default function SchedulePage() {
  return (
    <div className="overflow-x-hidden">
      <section className="py-16 sm:py-24 hero-gradient border-b border-[var(--border)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <AnimateIn>
            <span className="section-label">Training Schedule</span>
            <h1
              className="text-5xl sm:text-7xl font-bold text-[var(--text-primary)] mt-2 mb-6"
              style={{ fontFamily: 'var(--font-oswald)' }}
            >
              TRAINING
              <br />
              <span className="gradient-text">SCHEDULE</span>
            </h1>
            <p className="text-xl font-body text-[var(--text-secondary)] max-w-2xl">
              Structured daily sessions designed for maximum skill development while fitting school and work schedules.
            </p>
          </AnimateIn>
        </div>
      </section>

      {/* Session Types */}
      <section className="py-16 sm:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid md:grid-cols-2 gap-8 mb-16">
            <AnimateIn>
              <div className="card p-8 border-l-4 border-l-[var(--accent-green)]">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-sm bg-[var(--accent-green)] bg-opacity-10 flex items-center justify-center">
                    <Moon size={18} className="text-[var(--accent-green)]" />
                  </div>
                  <span className="badge-green">Evening</span>
                </div>
                <h2
                  className="text-3xl font-bold text-[var(--text-primary)] mb-2"
                  style={{ fontFamily: 'var(--font-oswald)' }}
                >
                  WEEKDAY SESSIONS
                </h2>
                <div className="flex items-center gap-2 text-[var(--accent-green)] mb-4">
                  <Clock size={15} />
                  <span className="font-body font-semibold">4:00 PM – 6:00 PM</span>
                </div>
                <p className="text-base font-body text-[var(--text-secondary)] mb-4">Monday through Saturday. Focused skill-building sessions covering all disciplines of cricket.</p>
                <div className="flex flex-wrap gap-2">
                  {SCHEDULE.daily.activities.map((a) => (
                    <span key={a} className="badge-green text-[10px]">{a}</span>
                  ))}
                </div>
              </div>
            </AnimateIn>

            <AnimateIn delay={120}>
              <div className="card p-8 border-l-4 border-l-[var(--accent-gold)]">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-sm bg-[var(--accent-gold)] bg-opacity-10 flex items-center justify-center">
                    <Sun size={18} className="text-[var(--accent-gold)]" />
                  </div>
                  <span className="badge-gold">Morning</span>
                </div>
                <h2
                  className="text-3xl font-bold text-[var(--text-primary)] mb-2"
                  style={{ fontFamily: 'var(--font-oswald)' }}
                >
                  SUNDAY SESSIONS
                </h2>
                <div className="flex items-center gap-2 text-[var(--accent-gold)] mb-4">
                  <Clock size={15} />
                  <span className="font-body font-semibold">6:00 AM – 9:00 AM</span>
                </div>
                <p className="text-base font-body text-[var(--text-secondary)] mb-4">Early morning extended sessions focused on match practice, full game simulation, and team strategy.</p>
                <div className="flex flex-wrap gap-2">
                  {SCHEDULE.sunday.activities.map((a) => (
                    <span key={a} className="badge-gold text-[10px]">{a}</span>
                  ))}
                </div>
              </div>
            </AnimateIn>
          </div>

          {/* Weekly grid */}
          <AnimateIn>
            <div className="section-label mb-4">Weekly Overview</div>
            <h2
              className="text-3xl font-bold text-[var(--text-primary)] mb-8"
              style={{ fontFamily: 'var(--font-oswald)' }}
            >
              THIS WEEK'S PLAN
            </h2>
          </AnimateIn>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {WEEKLY_SCHEDULE.map((item, i) => (
              <AnimateIn key={item.day} delay={i * 60}>
                <div className={`card p-5 ${item.special ? 'border-[var(--accent-gold)]' : ''}`}>
                  <div className="flex items-center justify-between mb-3">
                    <span
                      className={`font-bold text-lg ${item.special ? 'text-[var(--accent-gold)]' : 'text-[var(--text-primary)]'}`}
                      style={{ fontFamily: 'var(--font-oswald)' }}
                    >
                      {item.day}
                    </span>
                    {item.special && <span className="badge-gold text-[10px]">Special</span>}
                  </div>
                  <div className="flex items-center gap-1.5 mb-3">
                    <Clock size={12} className={item.special ? 'text-[var(--accent-gold)]' : 'text-[var(--accent-green)]'} />
                    <span className="text-xs font-body font-semibold text-[var(--text-secondary)]">{item.time}</span>
                  </div>
                  <p className="text-xs font-body text-[var(--text-muted)]">{item.focus}</p>
                </div>
              </AnimateIn>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-[var(--bg-secondary)] border-t border-[var(--border)]">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 text-center">
          <AnimateIn>
            <h2
              className="text-3xl font-bold text-[var(--text-primary)] mb-4"
              style={{ fontFamily: 'var(--font-oswald)' }}
            >
              READY TO COMMIT?
            </h2>
            <p className="text-base font-body text-[var(--text-secondary)] mb-8">
              Consistency is the foundation of excellence. Join us and never miss a session.
            </p>
            <Link href="/register" className="btn-primary">Register Now <ArrowRight size={14} /></Link>
          </AnimateIn>
        </div>
      </section>
    </div>
  )
}
