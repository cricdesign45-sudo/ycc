import { Metadata } from 'next'
import AnimateIn from '@/components/AnimateIn'
import { ACADEMY } from '@/lib/data'

export const metadata: Metadata = { title: 'Privacy Policy' }

export default function PrivacyPage() {
  const sections = [
    {
      heading: 'Information We Collect',
      content: 'We collect personal information including name, age, date of birth, contact details, guardian information, cricket profile, and health information as provided during registration. This is used solely for academy operations.',
    },
    {
      heading: 'Use of Information',
      content: 'Your information is used for enrollment management, communication regarding sessions and tournaments, performance tracking, safety purposes, and improving academy operations. We do not sell or share personal data with third parties.',
    },
    {
      heading: 'Data Storage',
      content: 'Player information is stored securely. We implement appropriate technical and organizational measures to protect personal data against unauthorized access, alteration, or deletion.',
    },
    {
      heading: 'Communications',
      content: 'By registering, you consent to receive academy communications via WhatsApp, phone, and email regarding sessions, schedules, tournaments, and important announcements.',
    },
    {
      heading: 'Your Rights',
      content: 'You have the right to access, correct, or request deletion of your personal information. Contact us via email to exercise these rights. We will respond within 7 working days.',
    },
    {
      heading: 'Contact Us',
      content: `For privacy-related concerns, contact us at ${ACADEMY.emails[0]} or via WhatsApp at +91 ${ACADEMY.whatsapp}.`,
    },
  ]

  return (
    <div className="overflow-x-hidden">
      <section className="py-16 sm:py-20 hero-gradient border-b border-[var(--border)]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <AnimateIn>
            <span className="section-label">Legal</span>
            <h1 className="text-5xl font-bold text-[var(--text-primary)] mt-2" style={{ fontFamily: 'var(--font-oswald)' }}>
              PRIVACY POLICY
            </h1>
          </AnimateIn>
        </div>
      </section>
      <section className="py-12 sm:py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          {sections.map((s, i) => (
            <AnimateIn key={i} delay={i * 60}>
              <div className="mb-8">
                <h2 className="text-xl font-bold text-[var(--text-primary)] mb-3" style={{ fontFamily: 'var(--font-oswald)' }}>
                  {i + 1}. {s.heading}
                </h2>
                <p className="text-sm font-body text-[var(--text-secondary)] leading-relaxed">{s.content}</p>
              </div>
            </AnimateIn>
          ))}
        </div>
      </section>
    </div>
  )
}
