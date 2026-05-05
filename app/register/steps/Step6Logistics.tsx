import { useFormContext } from 'react-hook-form'
import { RegistrationData } from '../page'

export default function Step6Logistics() {
  const { register, watch, setValue } = useFormContext<RegistrationData>()
  const transportNeeded = watch('transportNeeded')

  return (
    <div>
      <h2 className="text-2xl font-bold text-[var(--text-primary)] mb-1" style={{ fontFamily: 'var(--font-oswald)' }}>
        LOGISTICS
      </h2>
      <p className="text-sm font-body text-[var(--text-muted)] mb-6">Transport and travel arrangements</p>

      <div className="space-y-6">
        <div>
          <label className="text-xs font-display font-semibold uppercase tracking-widest text-[var(--text-muted)] mb-3 block">Transport Required?</label>
          <div className="grid grid-cols-2 gap-3">
            {[
              { value: true, label: 'Yes', sub: 'Need academy transport' },
              { value: false, label: 'No', sub: 'Self-arranged' },
            ].map((opt) => (
              <button
                key={String(opt.value)}
                type="button"
                onClick={() => setValue('transportNeeded', opt.value)}
                className={`p-4 rounded-sm border text-center transition-all duration-200 ${
                  transportNeeded === opt.value
                    ? 'border-[var(--accent-green)] bg-[var(--accent-green)] bg-opacity-10'
                    : 'border-[var(--border)] hover:border-[var(--accent-green)]'
                }`}
              >
                <div className={`font-display font-bold text-xl ${transportNeeded === opt.value ? 'text-[var(--accent-green)]' : 'text-[var(--text-primary)]'}`}>{opt.label}</div>
                <div className="text-xs font-body text-[var(--text-muted)] mt-1">{opt.sub}</div>
              </button>
            ))}
          </div>
        </div>

        {transportNeeded && (
          <div>
            <label className="text-xs font-display font-semibold uppercase tracking-widest text-[var(--text-muted)] mb-1.5 block">Distance from Academy</label>
            <select {...register('distance')} className="input-field">
              <option value="">Select distance range</option>
              <option value="under2km">Under 2 km</option>
              <option value="2to5km">2–5 km</option>
              <option value="5to10km">5–10 km</option>
              <option value="above10km">Above 10 km</option>
            </select>
            <p className="text-xs font-body text-[var(--text-muted)] mt-2">
              Transport fee: ₹300/month (under 5km) · ₹500/month (above 5km)
            </p>
          </div>
        )}
      </div>
    </div>
  )
}
