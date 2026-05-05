import { useFormContext } from 'react-hook-form'
import { RegistrationData } from '../page'
import Link from 'next/link'

export default function Step8Consent() {
  const { register, formState: { errors } } = useFormContext<RegistrationData>()

  return (
    <div>
      <h2 className="text-2xl font-bold text-[var(--text-primary)] mb-1" style={{ fontFamily: 'var(--font-oswald)' }}>
        CONSENT & AGREEMENT
      </h2>
      <p className="text-sm font-body text-[var(--text-muted)] mb-6">Please read and agree to the following</p>

      <div className="space-y-4">
        {[
          {
            key: 'parentConsent' as const,
            title: 'Parent / Guardian Consent',
            desc: 'I am the parent or legal guardian of the registering player and consent to their participation in Young Warriors Cricket Club training sessions, tournaments, and related activities.',
          },
          {
            key: 'rulesAgreement' as const,
            title: 'Academy Rules Agreement',
            desc: 'The player and I agree to follow all academy rules, training guidelines, and the Code of Conduct. We understand that disciplinary action may result from violations.',
          },
          {
            key: 'termsAccepted' as const,
            title: 'Terms & Conditions',
            desc: 'I have read and accept the Terms & Conditions, Privacy Policy, and Refund Policy of Young Warriors Cricket Club.',
          },
        ].map((item) => (
          <label
            key={item.key}
            className={`flex items-start gap-4 p-4 rounded-sm border cursor-pointer transition-all duration-200 ${
              errors[item.key] ? 'border-red-400 bg-red-50 dark:bg-red-900 dark:bg-opacity-10' : 'border-[var(--border)] hover:border-[var(--accent-green)]'
            }`}
          >
            <input
              {...register(item.key)}
              type="checkbox"
              className="mt-0.5 w-4 h-4 accent-[var(--accent-green)] flex-shrink-0"
            />
            <div>
              <div className="font-display font-semibold text-sm text-[var(--text-primary)] mb-1">{item.title}</div>
              <p className="text-sm font-body text-[var(--text-secondary)] leading-relaxed">{item.desc}</p>
              {errors[item.key] && (
                <p className="text-red-500 text-xs mt-1">{errors[item.key]?.message as string}</p>
              )}
            </div>
          </label>
        ))}

        <div className="bg-[var(--bg-secondary)] border border-[var(--border)] rounded-sm p-4 mt-6">
          <p className="text-xs font-body text-[var(--text-muted)] leading-relaxed">
            By submitting this form, you acknowledge that the information provided is accurate and complete.
            View our{' '}
            <Link href="/terms" className="text-[var(--accent-green)] hover:underline">Terms</Link>,{' '}
            <Link href="/privacy" className="text-[var(--accent-green)] hover:underline">Privacy Policy</Link>, and{' '}
            <Link href="/conduct" className="text-[var(--accent-green)] hover:underline">Code of Conduct</Link>.
          </p>
        </div>
      </div>
    </div>
  )
}
