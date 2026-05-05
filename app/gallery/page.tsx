'use client'

import { useState } from 'react'
import { Image as ImageIcon, Video, X, ZoomIn } from 'lucide-react'
import AnimateIn from '@/components/AnimateIn'

const GALLERY_ITEMS = [
  { id: 1, type: 'photo', title: 'Morning Practice Session', category: 'Training', color: '#2D6A4F' },
  { id: 2, type: 'photo', title: 'Batting Drills', category: 'Training', color: '#3D8B6B' },
  { id: 3, type: 'photo', title: 'District Tournament 2025', category: 'Match', color: '#C9A94D' },
  { id: 4, type: 'video', title: 'Bowling Masterclass', category: 'Training', color: '#4A4A4A' },
  { id: 5, type: 'photo', title: 'Award Ceremony', category: 'Event', color: '#2D6A4F' },
  { id: 6, type: 'photo', title: 'Team Photo — Batch 2025', category: 'Team', color: '#DFC06A' },
  { id: 7, type: 'video', title: 'Fitness Training Session', category: 'Fitness', color: '#3D8B6B' },
  { id: 8, type: 'photo', title: 'Ground Setup', category: 'Facility', color: '#6A6A68' },
  { id: 9, type: 'photo', title: 'Under 8 First Match', category: 'Match', color: '#C9A94D' },
]

export default function GalleryPage() {
  const [filter, setFilter] = useState<'all' | 'photo' | 'video'>('all')
  const [lightbox, setLightbox] = useState<number | null>(null)

  const filtered = GALLERY_ITEMS.filter((i) => filter === 'all' || i.type === filter)

  return (
    <div className="overflow-x-hidden">
      <section className="py-16 sm:py-24 hero-gradient border-b border-[var(--border)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <AnimateIn>
            <span className="section-label">Media Gallery</span>
            <h1
              className="text-5xl sm:text-7xl font-bold text-[var(--text-primary)] mt-2"
              style={{ fontFamily: 'var(--font-oswald)' }}
            >
              GALLERY
            </h1>
          </AnimateIn>
        </div>
      </section>

      <section className="py-12 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          {/* Filter */}
          <div className="flex gap-3 mb-8">
            {[
              { value: 'all', label: 'All', icon: null },
              { value: 'photo', label: 'Photos', icon: ImageIcon },
              { value: 'video', label: 'Videos', icon: Video },
            ].map(({ value, label, icon: Icon }) => (
              <button
                key={value}
                onClick={() => setFilter(value as typeof filter)}
                className={`flex items-center gap-2 px-4 py-2 text-sm font-display font-semibold rounded-sm border transition-all duration-200 ${
                  filter === value
                    ? 'border-[var(--accent-green)] bg-[var(--accent-green)] text-white'
                    : 'border-[var(--border)] text-[var(--text-secondary)] hover:border-[var(--accent-green)]'
                }`}
              >
                {Icon && <Icon size={14} />}
                {label}
              </button>
            ))}
          </div>

          {/* Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4">
            {filtered.map((item, i) => (
              <AnimateIn key={item.id} delay={i * 40}>
                <div
                  className="card aspect-square overflow-hidden cursor-pointer group relative"
                  onClick={() => setLightbox(item.id)}
                >
                  {/* Placeholder colored bg */}
                  <div
                    className="absolute inset-0 flex items-center justify-center transition-transform duration-500 group-hover:scale-105"
                    style={{ background: `linear-gradient(135deg, ${item.color}33 0%, ${item.color}11 100%)` }}
                  >
                    <div className="text-center p-4">
                      <div className="w-12 h-12 rounded-full bg-white bg-opacity-20 flex items-center justify-center mx-auto mb-3">
                        {item.type === 'video'
                          ? <Video size={20} className="text-white" />
                          : <ImageIcon size={20} className="text-white" />
                        }
                      </div>
                      <div
                        className="text-xs font-bold text-white text-center leading-tight"
                        style={{ fontFamily: 'var(--font-oswald)', textShadow: '0 1px 2px rgba(0,0,0,0.3)' }}
                      >
                        {item.title}
                      </div>
                    </div>
                  </div>

                  {/* Hover overlay */}
                  <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-30 transition-all duration-300 flex items-center justify-center">
                    <ZoomIn size={24} className="text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  </div>

                  {/* Category badge */}
                  <div className="absolute top-2 left-2">
                    <span className="badge-gray text-[9px]">{item.category}</span>
                  </div>
                  {item.type === 'video' && (
                    <div className="absolute top-2 right-2">
                      <span className="badge badge-green text-[9px]">Video</span>
                    </div>
                  )}
                </div>
              </AnimateIn>
            ))}
          </div>
        </div>
      </section>

      {/* Lightbox */}
      {lightbox !== null && (
        <div
          className="fixed inset-0 bg-black bg-opacity-90 z-50 flex items-center justify-center p-4"
          onClick={() => setLightbox(null)}
        >
          <button
            className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white bg-opacity-10 flex items-center justify-center text-white hover:bg-opacity-20 transition-all"
            onClick={() => setLightbox(null)}
          >
            <X size={18} />
          </button>
          {(() => {
            const item = GALLERY_ITEMS.find((i) => i.id === lightbox)!
            return (
              <div
                className="max-w-lg w-full aspect-video rounded-sm flex items-center justify-center"
                style={{ background: `linear-gradient(135deg, ${item.color}33 0%, ${item.color}11 100%)` }}
                onClick={(e) => e.stopPropagation()}
              >
                <div className="text-center p-8">
                  <div className="text-4xl mb-4">{item.type === 'video' ? '▶️' : '🏏'}</div>
                  <h3
                    className="text-2xl font-bold text-white"
                    style={{ fontFamily: 'var(--font-oswald)' }}
                  >
                    {item.title}
                  </h3>
                  <div className="text-white text-opacity-60 text-sm mt-2">{item.category}</div>
                </div>
              </div>
            )
          })()}
        </div>
      )}
    </div>
  )
}
