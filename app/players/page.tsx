'use client'

import { useState } from 'react'
import { Search, Filter } from 'lucide-react'
import { MOCK_PLAYERS } from '@/lib/data'
import AnimateIn from '@/components/AnimateIn'

const ROLES = ['All', 'Batsman', 'Bowler', 'All-Rounder', 'Wicketkeeper']
const GROUPS = ['All', 'Under 8', 'Under 15', 'Above 15']

export default function PlayersPage() {
  const [search, setSearch] = useState('')
  const [roleFilter, setRoleFilter] = useState('All')
  const [groupFilter, setGroupFilter] = useState('All')
  const [page, setPage] = useState(1)

  const filtered = MOCK_PLAYERS.filter((p) => {
    const matchesSearch = p.name.toLowerCase().includes(search.toLowerCase())
    const matchesRole = roleFilter === 'All' || p.role === roleFilter
    const matchesGroup = groupFilter === 'All' || p.group === groupFilter
    return matchesSearch && matchesRole && matchesGroup
  })

  const PER_PAGE = 8
  const paginated = filtered.slice(0, page * PER_PAGE)

  const roleColors: Record<string, string> = {
    'Batsman': 'badge-green',
    'Bowler': 'badge-gold',
    'All-Rounder': 'bg-[var(--text-primary)] text-white badge',
    'Wicketkeeper': 'badge-gray',
  }

  return (
    <div className="overflow-x-hidden">
      <section className="py-16 sm:py-24 hero-gradient border-b border-[var(--border)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <AnimateIn>
            <span className="section-label">Player Directory</span>
            <h1
              className="text-5xl sm:text-7xl font-bold text-[var(--text-primary)] mt-2 mb-6"
              style={{ fontFamily: 'var(--font-oswald)' }}
            >
              OUR
              <br />
              <span className="gradient-text">PLAYERS</span>
            </h1>
          </AnimateIn>
        </div>
      </section>

      <section className="py-12 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          {/* Filters */}
          <div className="flex flex-col sm:flex-row gap-4 mb-8">
            <div className="relative flex-1">
              <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--text-muted)]" />
              <input
                type="text"
                placeholder="Search players..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="input-field pl-9"
              />
            </div>
            <div className="flex gap-2 flex-wrap">
              {ROLES.map((r) => (
                <button
                  key={r}
                  onClick={() => setRoleFilter(r)}
                  className={`px-3 py-2 text-xs font-display font-semibold rounded-sm border transition-all duration-200 ${
                    roleFilter === r
                      ? 'border-[var(--accent-green)] bg-[var(--accent-green)] bg-opacity-10 text-[var(--accent-green)]'
                      : 'border-[var(--border)] text-[var(--text-secondary)] hover:border-[var(--accent-green)]'
                  }`}
                >
                  {r}
                </button>
              ))}
            </div>
            <div className="flex gap-2 flex-wrap">
              {GROUPS.map((g) => (
                <button
                  key={g}
                  onClick={() => setGroupFilter(g)}
                  className={`px-3 py-2 text-xs font-display font-semibold rounded-sm border transition-all duration-200 ${
                    groupFilter === g
                      ? 'border-[var(--accent-gold)] bg-[var(--accent-gold)] bg-opacity-10 text-[var(--accent-gold)]'
                      : 'border-[var(--border)] text-[var(--text-secondary)] hover:border-[var(--accent-gold)]'
                  }`}
                >
                  {g}
                </button>
              ))}
            </div>
          </div>

          {/* Results count */}
          <div className="text-sm font-body text-[var(--text-muted)] mb-6">
            Showing {Math.min(paginated.length, filtered.length)} of {filtered.length} players
          </div>

          {/* Player cards */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
            {paginated.map((player, i) => (
              <AnimateIn key={player.id} delay={i * 50}>
                <div className="card p-5 group">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[var(--accent-green)] to-[var(--accent-green-light)] flex items-center justify-center flex-shrink-0 group-hover:scale-105 transition-transform duration-300">
                      <span
                        className="text-lg font-bold text-white"
                        style={{ fontFamily: 'var(--font-oswald)' }}
                      >
                        {player.name.charAt(0)}
                      </span>
                    </div>
                    <div className="flex-1 min-w-0">
                      <h3
                        className="font-bold text-[var(--text-primary)] text-base leading-tight truncate"
                        style={{ fontFamily: 'var(--font-oswald)' }}
                      >
                        {player.name}
                      </h3>
                      <div className="text-xs font-body text-[var(--text-muted)] mt-0.5">{player.group} · Age {player.age}</div>
                    </div>
                    <div className="text-xs font-display font-bold text-[var(--text-muted)]">#{player.rank}</div>
                  </div>

                  <div className="mt-4 pt-4 border-t border-[var(--border)] flex items-center justify-between">
                    <span className={`${roleColors[player.role] || 'badge-gray'} text-[10px]`}>
                      {player.role}
                    </span>
                    <span className="text-xs font-body text-[var(--text-muted)]">{player.location}</span>
                  </div>
                </div>
              </AnimateIn>
            ))}
          </div>

          {/* Load more */}
          {paginated.length < filtered.length && (
            <div className="text-center mt-10">
              <button
                onClick={() => setPage((p) => p + 1)}
                className="btn-secondary text-sm"
              >
                Load More Players
              </button>
            </div>
          )}

          {filtered.length === 0 && (
            <div className="text-center py-20">
              <div className="text-6xl mb-4" style={{ fontFamily: 'var(--font-oswald)' }}>🏏</div>
              <h3
                className="text-2xl font-bold text-[var(--text-primary)] mb-2"
                style={{ fontFamily: 'var(--font-oswald)' }}
              >
                NO PLAYERS FOUND
              </h3>
              <p className="text-sm font-body text-[var(--text-muted)]">Try adjusting your search or filters</p>
            </div>
          )}
        </div>
      </section>
    </div>
  )
}
