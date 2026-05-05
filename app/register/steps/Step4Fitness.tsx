import { useFormContext } from 'react-hook-form'
import { RegistrationData } from '../page'

const FITNESS_LEVELS = [
  { value: 'low', label: 'Low', desc: 'Getting started with fitness' },
  { value: 'moderate', label: 'Moderate', desc: 'Regular light exercise' },
  { value: 'good', label: 'Good', desc: 'Consistent training routine' },
  { value: 'excellent', label: 'Excellent', desc: 'Peak athletic condition' },
]

export default function Step4Fitness() {
  const { register, watch, setValue, formState: { errors } } = useFormContext<RegistrationData>()
  const selectedFitness = watch('fitnessLevel')

  return (
    <div>
      <h2 className="text-2xl font-bold text-[var(--text-primary)] mb-1" style={{ fontFamily: 'var(--font-oswald)' }}>
        FITNESS PROFILE
      </h2>
      <p className="text-sm font-body text-[var(--text-muted)] mb-6">Help us understand your current fitness level</p>

      <div className="space-y-5">
        <div>
          <label className="text-xs font-display font-semibold uppercase tracking-widest text-[var(--text-muted)] mb-3 block">Fitness Level *</label>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {FITNESS_LEVELS.map((f) => (
              <button
                key={f.value}
                type="button"
                onClick={() => setValue('fitnessLevel', f.value as RegistrationData['fitnessLevel'])}
                className={`p-3 rounded-sm border text-center transition-all duration-200 ${
                  selectedFitness === f.value
                    ? 'border-[var(--accent-green)] bg-[var(--accent-green)] bg-opacity-10'
                    : 'border-[var(--border)] hover:border-[var(--accent-green)]'
                }`}
              >
                <div className={`font-display font-semibold text-sm ${selectedFitness === f.value ? 'text-[var(--accent-green)]' : 'text-[var(--text-primary)]'}`}>{f.label}</div>
                <div className="text-[10px] font-body text-[var(--text-muted)] mt-0.5">{f.desc}</div>
              </button>
            ))}
          </div>
          {errors.fitnessLevel && <p className="text-red-500 text-xs mt-1">{errors.fitnessLevel.message}</p>}
        </div>

        <div>
          <label className="text-xs font-display font-semibold uppercase tracking-widest text-[var(--text-muted)] mb-1.5 block">Any Injuries or Medical Conditions</label>
          <textarea {...register('injuries')} placeholder="List any current injuries, chronic conditions, or physical limitations..." rows={3} className="input-field resize-none" />
        </div>

        <div>
          <label className="text-xs font-display font-semibold uppercase tracking-widest text-[var(--text-muted)] mb-1.5 block">Running Capacity</label>
          <select {...register('runningCapacity')} className="input-field">
            <option value="">Select running capacity</option>
            <option value="1km">Up to 1 km</option>
            <option value="2km">1–2 km</option>
            <option value="3km">2–3 km</option>
            <option value="5km+">5 km+</option>
          </select>
        </div>

        <div>
          <label className="text-xs font-display font-semibold uppercase tracking-widest text-[var(--text-muted)] mb-3 block">
            Self Discipline Rating * (1 = low, 5 = very high)
          </label>
          <div className="flex gap-3">
            {[1,2,3,4,5].map((n) => (
              <label key={n} className="flex-1">
                <input {...register('disciplineRating')} type="radio" value={String(n)} className="sr-only peer" />
                <div className="p-3 rounded-sm border border-[var(--border)] text-center cursor-pointer peer-checked:border-[var(--accent-gold)] peer-checked:bg-[var(--accent-gold)] peer-checked:bg-opacity-10 peer-checked:text-[var(--accent-gold)] text-[var(--text-secondary)] font-display font-semibold hover:border-[var(--accent-gold)] transition-all duration-200">
                  {n}
                </div>
              </label>
            ))}
          </div>
          {errors.disciplineRating && <p className="text-red-500 text-xs mt-1">{errors.disciplineRating.message}</p>}
        </div>
      </div>
    </div>
  )
}
