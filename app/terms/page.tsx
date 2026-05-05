import { Metadata } from 'next'
import Link from 'next/link'
import AnimateIn from '@/components/AnimateIn'
import { ACADEMY } from '@/lib/data'

export const metadata: Metadata = { title: 'Terms & Conditions' }

function PolicyPage({ title, label, sections }: {
  title: string
  label: string
  sections: { heading: string; content: string }[]
}) {
  return (
    <div className="overflow-x-hidden">
      <section className="py-16 sm:py-20 hero-gradient border-b border-[var(--border)]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <AnimateIn>
            <span className="section-label">{label}</span>
            <h1
              className="text-5xl font-bold text-[var(--text-primary)] mt-2"
              style={{ fontFamily: 'var(--font-oswald)' }}
            >
              {title}
            </h1>
          </AnimateIn>
        </div>
      </section>

      <section className="py-12 sm:py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <div className="prose max-w-none">
            {sections.map((s, i) => (
              <AnimateIn key={i} delay={i * 60}>
                <div className="mb-8">
                  <h2
                    className="text-xl font-bold text-[var(--text-primary)] mb-3"
                    style={{ fontFamily: 'var(--font-oswald)' }}
                  >
                    {i + 1}. {s.heading}
                  </h2>
                  <p className="text-sm font-body text-[var(--text-secondary)] leading-relaxed">{s.content}</p>
                </div>
              </AnimateIn>
            ))}
          </div>

          <AnimateIn delay={300}>
            <div className="card p-6 mt-8">
              <p className="text-sm font-body text-[var(--text-muted)]">
                For questions, contact us at{' '}
                <a href={`mailto:${ACADEMY.emails[0]}`} className="text-[var(--accent-green)] hover:underline">{ACADEMY.emails[0]}</a>
              </p>
            </div>
          </AnimateIn>
        </div>
      </section>
    </div>
  )
}

export default function TermsPage() {
  return (
    <PolicyPage
      title="TERMS & CONDITIONS"
      label="Legal"
      sections={[
        {
          heading: 'Enrollment & Membership',
          content: 'By registering with Young Warriors Cricket Club, the player and their guardian agree to comply with all academy rules, training schedules, and policies. Membership is personal and non-transferable.',
        },
        {
          heading: 'Fee Payment',
          content: 'The admission fee (₹2,500) is a one-time, non-refundable payment. Monthly fees (₹500) are due by the 5th of each month. Late payments may result in suspension of training sessions.',
        },
        {
          heading: 'Attendance & Punctuality',
          content: 'Regular attendance is expected. Players missing more than 25% of sessions in a month without prior notice may be placed on probation. Repeated absence may result in enrollment cancellation without refund.',
        },
        {
          heading: 'Safety & Conduct',
          content: 'All players must follow the Code of Conduct and safety guidelines. The academy is not liable for injuries sustained during training or matches beyond reasonable care. Players must use appropriate protective gear.',
        },
        {
          heading: 'Media & Photography',
          content: 'Young Warriors CC may photograph and video record training sessions and matches for promotional purposes. By enrolling, you consent to such media use. Contact us if you wish to opt out.',
        },
        {
          heading: 'Equipment',
          content: 'Players are responsible for personal cricket equipment. The academy provides some shared equipment but is not liable for loss or damage of personal gear.',
        },
        {
          heading: 'Termination',
          content: 'The academy reserves the right to terminate enrollment for serious misconduct, non-payment, or behavior deemed harmful to the academy community. Refunds in such cases are at the academy\'s discretion.',
        },
        {
          heading: 'Changes to Terms',
          content: 'Young Warriors CC may update these terms at any time. Continued enrollment constitutes acceptance of revised terms. Material changes will be communicated via WhatsApp.',
        },
      ]}
    />
  )
}
