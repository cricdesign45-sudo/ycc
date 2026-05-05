import Link from 'next/link'
import { Instagram, Youtube, Mail, Phone, MapPin, ExternalLink } from 'lucide-react'
import { ACADEMY } from '@/lib/data'

const FOOTER_LINKS = {
  Academy: [
    { href: '/about', label: 'About Us' },
    { href: '/programs', label: 'Programs' },
    { href: '/coaches', label: 'Our Coaches' },
    { href: '/facilities', label: 'Facilities' },
    { href: '/schedule', label: 'Training Schedule' },
  ],
  Players: [
    { href: '/register', label: 'Register Now' },
    { href: '/players', label: 'Player Directory' },
    { href: '/rankings', label: 'Rankings' },
    { href: '/fees', label: 'Fee Structure' },
    { href: '/gallery', label: 'Gallery' },
  ],
  Info: [
    { href: '/faq', label: 'FAQ' },
    { href: '/contact', label: 'Contact Us' },
    { href: '/terms', label: 'Terms & Conditions' },
    { href: '/privacy', label: 'Privacy Policy' },
    { href: '/conduct', label: 'Code of Conduct' },
  ],
}

export default function Footer() {
  return (
    <footer className="border-t border-[var(--border)] bg-[var(--bg-secondary)]">
      {/* Main footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 lg:gap-12">
          {/* Brand */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 flex-shrink-0">
                <svg viewBox="0 0 36 36" fill="none" className="w-full h-full">
                  <circle cx="18" cy="18" r="17" fill="#2D6A4F" />
                  <ellipse cx="18" cy="18" rx="8" ry="8" fill="none" stroke="white" strokeWidth="1.5" />
                  <path d="M10 18 Q14 12 18 18 Q22 24 26 18" stroke="white" strokeWidth="1" fill="none" />
                  <path d="M18 10 Q24 14 18 18 Q12 22 18 26" stroke="white" strokeWidth="1" fill="none" />
                  <circle cx="18" cy="18" r="2" fill="white" />
                </svg>
              </div>
              <div>
                <div
                  className="font-bold text-base tracking-wide text-[var(--text-primary)]"
                  style={{ fontFamily: 'var(--font-oswald)' }}
                >
                  YOUNG WARRIORS CC
                </div>
                <div className="text-[10px] font-medium text-[var(--text-muted)] tracking-[0.15em] uppercase">
                  Est. {ACADEMY.established}
                </div>
              </div>
            </div>
            <p className="text-sm font-body text-[var(--text-secondary)] leading-relaxed mb-6 max-w-xs">
              Building the next generation of cricket champions through professional coaching, discipline, and passion for the game.
            </p>

            {/* Tagline */}
            <div
              className="inline-block text-lg font-bold tracking-widest text-[var(--accent-green)] mb-6"
              style={{ fontFamily: 'var(--font-oswald)' }}
            >
              LEARN • PLAY • EARN
            </div>

            {/* Contact */}
            <div className="space-y-2.5">
              <div className="flex items-start gap-2.5">
                <MapPin size={14} className="text-[var(--accent-green)] mt-0.5 flex-shrink-0" />
                <span className="text-xs font-body text-[var(--text-secondary)]">{ACADEMY.location.address}</span>
              </div>
              {ACADEMY.phones.map((phone) => (
                <div key={phone} className="flex items-center gap-2.5">
                  <Phone size={14} className="text-[var(--accent-green)] flex-shrink-0" />
                  <a href={`tel:+91${phone}`} className="text-xs font-body text-[var(--text-secondary)] hover:text-[var(--accent-green)] transition-colors">
                    +91 {phone}
                  </a>
                </div>
              ))}
              {ACADEMY.emails.map((email) => (
                <div key={email} className="flex items-center gap-2.5">
                  <Mail size={14} className="text-[var(--accent-green)] flex-shrink-0" />
                  <a href={`mailto:${email}`} className="text-xs font-body text-[var(--text-secondary)] hover:text-[var(--accent-green)] transition-colors break-all">
                    {email}
                  </a>
                </div>
              ))}
            </div>
          </div>

          {/* Links */}
          {Object.entries(FOOTER_LINKS).map(([category, links]) => (
            <div key={category}>
              <h4
                className="text-sm font-semibold tracking-widest text-[var(--text-primary)] uppercase mb-4"
                style={{ fontFamily: 'var(--font-oswald)' }}
              >
                {category}
              </h4>
              <ul className="space-y-2">
                {links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-sm font-body text-[var(--text-muted)] hover:text-[var(--accent-green)] transition-colors duration-200 animated-underline"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-[var(--border)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-5 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs font-body text-[var(--text-muted)] text-center sm:text-left">
            © {new Date().getFullYear()} Young Warriors Cricket Club. All rights reserved.
          </p>
          <div className="flex items-center gap-4">
            <a
              href={ACADEMY.social.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="w-8 h-8 flex items-center justify-center rounded-sm border border-[var(--border)] text-[var(--text-muted)] hover:text-[var(--accent-green)] hover:border-[var(--accent-green)] transition-all duration-200"
              aria-label="Instagram"
            >
              <Instagram size={14} />
            </a>
            <a
              href={ACADEMY.social.youtube}
              target="_blank"
              rel="noopener noreferrer"
              className="w-8 h-8 flex items-center justify-center rounded-sm border border-[var(--border)] text-[var(--text-muted)] hover:text-red-500 hover:border-red-400 transition-all duration-200"
              aria-label="YouTube"
            >
              <Youtube size={14} />
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
