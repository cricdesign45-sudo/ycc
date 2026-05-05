import Link from 'next/link'
import { CheckCircle, ArrowRight, Home, Trophy } from 'lucide-react'
import { RegistrationData } from './page'
import { ACADEMY } from '@/lib/data'

interface Props { data: RegistrationData }

export default function SuccessScreen({ data }: Props) {
  return (
    <div className="min-h-screen bg-[var(--bg-secondary)] flex items-center justify-center px-4">
      <div className="max-w-lg w-full text-center">
        <div className="card p-10 sm:p-12">
          <div className="w-20 h-20 rounded-full bg-[var(--accent-green)] bg-opacity-10 flex items-center justify-center mx-auto mb-6">
            <CheckCircle size={40} className="text-[var(--accent-green)]" />
          </div>

          <h1
            className="text-3xl sm:text-4xl font-bold text-[var(--text-primary)] mb-3"
            style={{ fontFamily: 'var(--font-oswald)' }}
          >
            WELCOME TO THE TEAM!
          </h1>
          <p className="text-base font-body text-[var(--text-secondary)] mb-2">
            Registration received for{' '}
            <strong className="text-[var(--text-primary)]">{data.fullName}</strong>
          </p>
          <p className="text-sm font-body text-[var(--text-muted)] mb-8">
            Our team will review your application and contact you within 24 hours on WhatsApp ({data.whatsapp}) to confirm your enrollment and payment details.
          </p>

          <div className="bg-[var(--bg-secondary)] rounded-sm p-5 text-left mb-8 space-y-2">
            <div className="flex justify-between text-sm font-body">
              <span className="text-[var(--text-muted)]">Player</span>
              <span className="text-[var(--text-primary)] font-semibold">{data.fullName}</span>
            </div>
            <div className="flex justify-between text-sm font-body">
              <span className="text-[var(--text-muted)]">Role</span>
              <span className="text-[var(--text-primary)] font-semibold capitalize">{data.role}</span>
            </div>
            <div className="flex justify-between text-sm font-body">
              <span className="text-[var(--text-muted)]">Experience</span>
              <span className="text-[var(--text-primary)] font-semibold capitalize">{data.experienceLevel}</span>
            </div>
            <div className="flex justify-between text-sm font-body">
              <span className="text-[var(--text-muted)]">WhatsApp</span>
              <span className="text-[var(--text-primary)] font-semibold">+91 {data.whatsapp}</span>
            </div>
          </div>

          <div
            className="text-xl font-bold text-[var(--accent-green)] tracking-widest mb-8"
            style={{ fontFamily: 'var(--font-oswald)' }}
          >
            LEARN • PLAY • EARN
          </div>

          <div className="flex flex-col sm:flex-row gap-3">
            <Link href="/" className="btn-secondary flex-1 justify-center text-sm">
              <Home size={14} /> Back to Home
            </Link>
            <a
              href={`https://wa.me/91${ACADEMY.whatsapp}?text=Hi!%20I%20just%20registered%20for%20Young%20Warriors%20CC.%20My%20name%20is%20${encodeURIComponent(data.fullName)}.`}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary flex-1 justify-center text-sm"
            >
              <Trophy size={14} /> WhatsApp Us
            </a>
          </div>
        </div>
      </div>
    </div>
  )
}
