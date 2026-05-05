'use client'

import { useState } from 'react'
import { Trophy, Star } from 'lucide-react'
import { RANKINGS } from '@/lib/data'
import AnimateIn from '@/components/AnimateIn'

type Category = keyof typeof RANKINGS

const CATEGORIES: { key: Category; label: string }[] = [
  { key: 'batting', label: 'Batting' },
  { key: 'bowling', label: 'Bowling' },
  { key: 'fielding', label: 'Fielding' },
  { key: 'discipline', label: 'Discipline' },
]

const BADGE_STYLES: Record<string, string> = {
  gold: 'podium-1',
  silver: 'podium-2',
  bronze: 'podium-3',
}

const RANK_ICONS: Record<number, string> = { 1: '🥇', 2: '🥈', 3: '🥉' }

export default function RankingsPage() {
  const [active, setActive] = useState<Category>('batting')
  const [period, setPeriod] = useState<'weekly' | 'monthly'>('monthly')

  const players = RANKINGS[active]

  return (
    <div className="overflow-x-hidden">
      <section className="py-16 sm:py-24 hero-gradient border-b border-[var(--border)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <AnimateIn>
            <span className="section-label">Leaderboard</span>
            <h1
              className="text-5xl sm:text-7xl font-bold text-[var(--text-primary)] mt-2 mb-6"
              style={{ fontFamily: 'var(--font-oswald)' }}
            >
              PLAYER
              <br />
              <span className="gradient-text">RANKINGS</span>
            </h1>
          </AnimateIn>
        </div>
      </section>

      <section className="py-12 sm:py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          {/* Controls */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-8">
            {/* Category tabs */}
            <div className="flex gap-2 flex-wrap">
              {CATEGORIES.map(({ key, label }) => (
                <button
                  key={key}
                  onClick={() => setActive(key)}
                  className={`px-4 py-2 text-sm font-display font-semibold rounded-sm border transition-all duration-200 ${
                    active === key
                      ? 'border-[var(--accent-green)] bg-[var(--accent-green)] text-white'
                      : 'border-[var(--border)] text-[var(--text-secondary)] hover:border-[var(--accent-green)]'
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>

            {/* Period toggle */}
            <div className="flex items-center gap-1 p-1 bg-[var(--bg-secondary)] rounded-sm border border-[var(--border)]">
              {(['weekly', 'monthly'] as const).map((p) => (
                <button
                  key={p}
                  onClick={() => setPeriod(p)}
                  className={`px-3 py-1.5 text-xs font-display font-semibold rounded-sm transition-all duration-200 capitalize ${
                    period === p
                      ? 'bg-[var(--accent-green)] text-white'
                      : 'text-[var(--text-muted)] hover:text-[var(--text-primary)]'
                  }`}
                >
                  {p}
                </button>
              ))}
            </div>
          </div>

          {/* Top 3 podium */}
          <AnimateIn>
            <div className="grid grid-cols-3 gap-3 mb-8">
              {[players[1], players[0], players[2]].map((player, idx) => {
                const actualRank = idx === 0 ? 2 : idx === 1 ? 1 : 3
                const isCenter = idx === 1
                return (
                  <div
                    key={player?.name}
                    className={`card overflow-hidden text-center ${isCenter ? 'transform -translate-y-4' : ''}`}
                  >
                    <div className={`h-2 ${BADGE_STYLES[player?.badge || ''] || 'bg-[var(--bg-tertiary)]'}`} />
                    <div className="p-4">
                      <div className="text-2xl mb-2">{RANK_ICONS[actualRank] || `#${actualRank}`}</div>
                      <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[var(--accent-green)] to-[var(--accent-green-light)] flex items-center justify-center mx-auto mb-2">
                        <span className="text-base font-bold text-white" style={{ fontFamily: 'var(--font-oswald)' }}>
                          {player?.name.charAt(0)}
                        </span>
                      </div>
                      <div
                        className={`font-bold text-[var(--text-primary)] mb-1 ${isCenter ? 'text-base' : 'text-sm'}`}
                        style={{ fontFamily: 'var(--font-oswald)' }}
                      >
                        {player?.name.split(' ')[0]}
                      </div>
                      <div className="text-xs text-[var(--text-muted)] font-body">{player?.group}</div>
                      <div
                        className="text-lg font-bold gradient-text mt-2"
                        style={{ fontFamily: 'var(--font-oswald)' }}
                      >
                        {player?.score}
                      </div>
                    </div>
                  </div>
                )
              })}
            </div>
          </AnimateIn>

          {/* Full leaderboard */}
          <div className="space-y-3">
            {players.map((player, i) => (
              <AnimateIn key={player.name} delay={i * 60}>
                <div className={`card p-4 flex items-center gap-4 ${i < 3 ? 'border-[var(--border)]' : ''}`}>
                  {/* Rank */}
                  <div className={`w-8 h-8 rounded-sm flex items-center justify-center text-sm font-bold flex-shrink-0 ${
                    i === 0 ? 'podium-1 text-white' :
                    i === 1 ? 'podium-2 text-white' :
                    i === 2 ? 'podium-3 text-white' :
                    'bg-[var(--bg-secondary)] text-[var(--text-muted)]'
                  }`} style={{ fontFamily: 'var(--font-oswald)' }}>
                    {player.rank}
                  </div>

                  {/* Avatar */}
                  <div className="w-9 h-9 rounded-full bg-gradient-to-br from-[var(--accent-green)] to-[var(--accent-green-light)] flex items-center justify-center flex-shrink-0">
                    <span className="text-sm font-bold text-white" style={{ fontFamily: 'var(--font-oswald)' }}>
                      {player.name.charAt(0)}
                    </span>
                  </div>

                  {/* Info */}
                  <div className="flex-1 min-w-0">
                    <div
                      className="font-bold text-[var(--text-primary)] truncate"
                      style={{ fontFamily: 'var(--font-oswald)' }}
                    >
                      {player.name}
                    </div>
                    <div className="text-xs font-body text-[var(--text-muted)]">{player.group}</div>
                  </div>

                  {/* Stats */}
                  <div className="text-right">
                    <div
                      className="text-xl font-bold text-[var(--accent-green)]"
                      style={{ fontFamily: 'var(--font-oswald)' }}
                    >
                      {player.score}
                    </div>
                    <div className="text-[10px] font-body text-[var(--text-muted)] uppercase tracking-wider">Score</div>
                  </div>

                  {/* Badge */}
                  {player.badge && (
                    <div className={`w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0 ${BADGE_STYLES[player.badge]}`}>
                      <Star size={10} className="text-white" />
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
