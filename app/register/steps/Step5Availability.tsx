import { useFormContext } from 'react-hook-form'
import { RegistrationData } from '../page'

const DAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday']

export default function Step5Availability() {
  const { register, watch, setValue, formState: { errors } } = useFormContext<RegistrationData>()
  const selectedDays = watch('daysAvailable') || []
  const timePreference = watch('timePreference')

  const toggleDay = (day: string) => {
    const updated = selectedDays.includes(day)
      ? selectedDays.filter((d: string) => d !== day)
      : [...selectedDays, day]
    setValue('daysAvailable', updated)
  }

  return (
    <div>
      <h2 className="text-2xl font-bold text-[var(--text-primary)] mb-1" style={{ fontFamily: 'var(--font-oswald)' }}>
        AVAILABILITY
      </h2>
      <p className="text-sm font-body text-[var(--text-muted)] mb-6">When can you train?</p>

      <div className="space-y-6">
        <div>
          <label className="text-xs font-display font-semibold uppercase tracking-widest text-[var(--text-muted)] mb-3 block">Days Available *</label>
          <div className="flex flex-wrap gap-2">
            {DAYS.map((day) => (
              <button
                key={day}
                type="button"
                onClick={() => toggleDay(day)}
                className={`px-4 py-2.5 rounded-sm border text-sm font-display font-semibold transition-all duration-200 ${
                  selectedDays.includes(day)
                    ? 'border-[var(--accent-green)] bg-[var(--accent-green)] bg-opacity-10 text-[var(--accent-green)]'
                    : 'border-[var(--border)] text-[var(--text-secondary)] hover:border-[var(--accent-green)]'
                }`}
              >
                {day.slice(0, 3)}
              </button>
            ))}
          </div>
          {errors.daysAvailable && <p className="text-red-500 text-xs mt-1">Select at least one day</p>}
        </div>

        <div>
          <label className="text-xs font-display font-semibold uppercase tracking-widest text-[var(--text-muted)] mb-3 block">Time Preference *</label>
          <div className="grid grid-cols-3 gap-3">
            {[
              { value: 'morning', label: 'Morning', sub: '6:00 AM – 9:00 AM' },
              { value: 'evening', label: 'Evening', sub: '4:00 PM – 6:00 PM' },
              { value: 'both', label: 'Both', sub: 'Flexible' },
            ].map((opt) => (
              <button
                key={opt.value}
                type="button"
                onClick={() => setValue('timePreference', opt.value as RegistrationData['timePreference'])}
                className={`p-3 rounded-sm border text-center transition-all duration-200 ${
                  timePreference === opt.value
                    ? 'border-[var(--accent-green)] bg-[var(--accent-green)] bg-opacity-10'
                    : 'border-[var(--border)] hover:border-[var(--accent-green)]'
                }`}
              >
                <div className={`font-display font-semibold text-sm ${timePreference === opt.value ? 'text-[var(--accent-green)]' : 'text-[var(--text-primary)]'}`}>{opt.label}</div>
                <div className="text-[10px] font-body text-[var(--text-muted)] mt-0.5">{opt.sub}</div>
              </button>
            ))}
          </div>
          {errors.timePreference && <p className="text-red-500 text-xs mt-1">{errors.timePreference.message}</p>}
        </div>
      </div>
    </div>
  )
}
