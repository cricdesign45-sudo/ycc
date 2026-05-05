import { useFormContext } from 'react-hook-form'
import { RegistrationData } from '../page'

export default function Step7Gear() {
  const { register, watch, setValue } = useFormContext<RegistrationData>()
  const academyDress = watch('academyDress')
  const whiteDress = watch('whiteDress')

  return (
    <div>
      <h2 className="text-2xl font-bold text-[var(--text-primary)] mb-1" style={{ fontFamily: 'var(--font-oswald)' }}>
        GEAR & UNIFORM
      </h2>
      <p className="text-sm font-body text-[var(--text-muted)] mb-6">Select the uniform options you'd like to purchase</p>

      <div className="space-y-4">
        {[
          {
            key: 'academyDress' as const,
            label: 'Academy Dress',
            desc: 'Young Warriors branded uniform — recommended for all players',
            price: '₹1,500',
            value: academyDress,
          },
          {
            key: 'whiteDress' as const,
            label: 'White Dress',
            desc: 'Official white cricket uniform for match days',
            price: '₹1,000',
            value: whiteDress,
          },
        ].map((item) => (
          <button
            key={item.key}
            type="button"
            onClick={() => setValue(item.key, !item.value)}
            className={`w-full p-5 rounded-sm border text-left transition-all duration-200 flex items-center justify-between gap-4 ${
              item.value
                ? 'border-[var(--accent-gold)] bg-[var(--accent-gold)] bg-opacity-5'
                : 'border-[var(--border)] hover:border-[var(--accent-gold)]'
            }`}
          >
            <div className="flex-1">
              <div className={`font-display font-bold text-base ${item.value ? 'text-[var(--accent-gold)]' : 'text-[var(--text-primary)]'}`}>{item.label}</div>
              <div className="text-sm font-body text-[var(--text-muted)] mt-0.5">{item.desc}</div>
            </div>
            <div className="text-right">
              <div className={`font-display font-bold text-xl ${item.value ? 'text-[var(--accent-gold)]' : 'text-[var(--text-secondary)]'}`}>{item.price}</div>
              <div className={`text-xs font-body mt-0.5 ${item.value ? 'text-[var(--accent-gold)]' : 'text-[var(--text-muted)]'}`}>
                {item.value ? 'Selected' : 'Click to add'}
              </div>
            </div>
          </button>
        ))}

        {!academyDress && !whiteDress && (
          <p className="text-xs font-body text-[var(--text-muted)] italic">
            Uniform purchase is optional. You can buy later from the academy.
          </p>
        )}
      </div>
    </div>
  )
}
