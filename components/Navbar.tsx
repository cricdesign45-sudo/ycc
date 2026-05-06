'use client'

import { useState, useEffect, useRef } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Menu, X, ChevronDown } from 'lucide-react'
import DarkModeToggle from './DarkModeToggle'
import { NAV_LINKS, ACADEMY } from '@/lib/data'
import { cn } from '@/lib/utils'

const MORE_LINKS = [
  { href: '/gallery', label: 'Gallery' },
  { href: '/facilities', label: 'Facilities' },
  { href: '/faq', label: 'FAQ' },
  { href: '/terms', label: 'Terms' },
  { href: '/conduct', label: 'Code of Conduct' },
  { href: '/store', label: 'Store' },
]

const PRIMARY_NAV = NAV_LINKS.filter(l => !['Gallery', 'Players', 'Rankings'].includes(l.label))

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [moreOpen, setMoreOpen] = useState(false)
  const pathname = usePathname()
  const moreRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', handler, { passive: true })
    return () => window.removeEventListener('scroll', handler)
  }, [])

  useEffect(() => {
    setOpen(false)
  }, [pathname])

  useEffect(() => {
    const handleClick = (e: MouseEvent) => {
      if (moreRef.current && !moreRef.current.contains(e.target as Node)) {
        setMoreOpen(false)
      }
    }
    document.addEventListener('click', handleClick)
    return () => document.removeEventListener('click', handleClick)
  }, [])

  return (
    <nav
      className={cn(
        'nav-sticky transition-all duration-300',
        scrolled ? 'shadow-sm' : ''
      )}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3 group">
            <div className="relative w-9 h-9 flex-shrink-0">
              <svg viewBox="0 0 36 36" fill="none" className="w-full h-full">
                <circle cx="18" cy="18" r="17" fill="#2D6A4F" />
                <ellipse cx="18" cy="18" rx="8" ry="8" fill="none" stroke="white" strokeWidth="1.5" />
                <path d="M10 18 Q14 12 18 18 Q22 24 26 18" stroke="white" strokeWidth="1" fill="none" />
                <path d="M18 10 Q24 14 18 18 Q12 22 18 26" stroke="white" strokeWidth="1" fill="none" />
                <circle cx="18" cy="18" r="2" fill="white" />
              </svg>
            </div>
            <div className="flex flex-col leading-none">
              <span
                className="font-display font-bold text-base tracking-wide text-[var(--text-primary)] group-hover:text-[var(--accent-green)] transition-colors duration-200"
                style={{ fontFamily: 'var(--font-oswald)' }}
              >
                YOUNG WARRIORS
              </span>
              <span className="text-[10px] font-body font-medium text-[var(--text-muted)] tracking-[0.15em] uppercase">
                Cricket Club · Est. {ACADEMY.established}
              </span>
            </div>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden lg:flex items-center gap-1">
            {PRIMARY_NAV.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  'relative px-3 py-2 text-sm font-body font-medium rounded-sm transition-all duration-200',
                  'hover:text-[var(--accent-green)] hover:bg-[var(--bg-secondary)]',
                  pathname === link.href
                    ? 'text-[var(--accent-green)]'
                    : 'text-[var(--text-secondary)]'
                )}
              >
                {link.label}
                {pathname === link.href && (
                  <span className="absolute bottom-0 left-3 right-3 h-0.5 bg-[var(--accent-green)] rounded-full" />
                )}
              </Link>
            ))}

            {/* More dropdown */}
            <div className="relative" ref={moreRef}>
              <button
                onClick={() => setMoreOpen(!moreOpen)}
                className="flex items-center gap-1 px-3 py-2 text-sm font-body font-medium text-[var(--text-secondary)] rounded-sm hover:text-[var(--accent-green)] hover:bg-[var(--bg-secondary)] transition-all duration-200"
              >
                More
                <ChevronDown
                  size={14}
                  className={cn('transition-transform duration-200', moreOpen ? 'rotate-180' : '')}
                />
              </button>
              {moreOpen && (
                <div className="absolute top-full right-0 mt-1 w-48 bg-[var(--surface)] border border-[var(--border)] rounded-sm shadow-[var(--card-shadow-hover)] py-1 z-50">
                  {MORE_LINKS.map((link) => (
                    <Link
                      key={link.href}
                      href={link.href}
                      className="block px-4 py-2.5 text-sm font-body text-[var(--text-secondary)] hover:text-[var(--accent-green)] hover:bg-[var(--bg-secondary)] transition-colors duration-150"
                      onClick={() => setMoreOpen(false)}
                    >
                      {link.label}
                    </Link>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Right side */}
          <div className="hidden lg:flex items-center gap-3">
            <DarkModeToggle />
            <Link href="/register" className="btn-primary text-sm py-2 px-4">
              Register Now
            </Link>
          </div>

          {/* Mobile menu button */}
          <div className="flex lg:hidden items-center gap-3">
            <DarkModeToggle />
            <button
              onClick={() => setOpen(!open)}
              className="p-2 text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors"
              aria-label="Toggle menu"
            >
              {open ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="lg:hidden border-t border-[var(--border)] bg-[var(--bg-primary)]">
          <div className="max-w-7xl mx-auto px-4 py-4 flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  'px-3 py-2.5 text-sm font-body font-medium rounded-sm transition-all duration-200',
                  pathname === link.href
                    ? 'text-[var(--accent-green)] bg-[var(--bg-secondary)]'
                    : 'text-[var(--text-secondary)] hover:text-[var(--accent-green)] hover:bg-[var(--bg-secondary)]'
                )}
              >
                {link.label}
              </Link>
            ))}
            {MORE_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="px-3 py-2.5 text-sm font-body font-medium rounded-sm text-[var(--text-secondary)] hover:text-[var(--accent-green)] hover:bg-[var(--bg-secondary)] transition-all duration-200"
              >
                {link.label}
              </Link>
            ))}
            <div className="pt-3 border-t border-[var(--border)] mt-2">
              <Link href="/register" className="btn-primary w-full justify-center text-sm">
                Register Now
              </Link>
            </div>
          </div>
        </div>
      )}
    </nav>
  )
}
