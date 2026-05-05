import { useFormContext } from 'react-hook-form'
import { RegistrationData } from '../page'

const ROLES = [
  { value: 'batsman', label: 'Batsman' },
  { value: 'bowler', label: 'Bowler' },
  { value: 'allrounder', label: 'All-Rounder' },
  { value: 'wicketkeeper', label: 'Wicketkeeper' },
]

const BATTING_STYLES = ['Right-hand bat', 'Left-hand bat']
const BOWLING_STYLES = ['Right-arm Fast', 'Right-arm Medium', 'Right-arm Off Spin', 'Right-arm Leg Spin', 'Left-arm Fast', 'Left-arm Medium', 'Left-arm Spin', 'Not a bowler']
const EXPERIENCE_LEVELS = [
  { value: 'beginner', label: 'Beginner (0–1 year)' },
  { value: 'intermediate', label: 'Intermediate (1–3 years)' },
  { value: 'advanced', label: 'Advanced (3+ years)' },
]

export default function Step2CricketProfile() {
  const { register, watch, setValue, formState: { errors } } = useFormContext<RegistrationData>()
  const selectedRole = watch('role')

  return (
    <div>
      <h2 className="text-2xl font-bold text-[var(--text-primary)] mb-1" style={{ fontFamily: 'var(--font-oswald)' }}>
        CRICKET PROFILE
      </h2>
      <p className="text-sm font-body text-[var(--text-muted)] mb-6">Your cricket background and playing style</p>

      <div className="space-y-5">
        {/* Role */}
        <div>
          <label className="text-xs font-display font-semibold uppercase tracking-widest text-[var(--text-muted)] mb-3 block">Playing Role *</label>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {ROLES.map((r) => (
              <button
                key={r.value}
                type="button"
                onClick={() => setValue('role', r.value as RegistrationData['role'])}
                className={`p-3 rounded-sm border text-center transition-all duration-200 font-display font-semibold text-sm ${
                  selectedRole === r.value
                    ? 'border-[var(--accent-green)] bg-[var(--accent-green)] bg-opacity-10 text-[var(--accent-green)]'
                    : 'border-[var(--border)] text-[var(--text-secondary)] hover:border-[var(--accent-green)]'
                }`}
              >
                {r.label}
              </button>
            ))}
          </div>
          {errors.role && <p className="text-red-500 text-xs mt-1">{errors.role.message}</p>}
        </div>

        <div className="grid sm:grid-cols-2 gap-4">
          <div>
            <label className="text-xs font-display font-semibold uppercase tracking-widest text-[var(--text-muted)] mb-1.5 block">Batting Style *</label>
            <select {...register('battingStyle')} className="input-field">
              <option value="">Select batting style</option>
              {BATTING_STYLES.map((s) => <option key={s} value={s}>{s}</option>)}
            </select>
            {errors.battingStyle && <p className="text-red-500 text-xs mt-1">{errors.battingStyle.message}</p>}
          </div>

          <div>
            <label className="text-xs font-display font-semibold uppercase tracking-widest text-[var(--text-muted)] mb-1.5 block">Bowling Style</label>
            <select {...register('bowlingStyle')} className="input-field">
              <option value="">Select bowling style</option>
              {BOWLING_STYLES.map((s) => <option key={s} value={s}>{s}</option>)}
            </select>
          </div>

          <div>
            <label className="text-xs font-display font-semibold uppercase tracking-widest text-[var(--text-muted)] mb-1.5 block">Experience Level *</label>
            <select {...register('experienceLevel')} className="input-field">
              <option value="">Select level</option>
              {EXPERIENCE_LEVELS.map((l) => <option key={l.value} value={l.value}>{l.label}</option>)}
            </select>
            {errors.experienceLevel && <p className="text-red-500 text-xs mt-1">{errors.experienceLevel.message}</p>}
          </div>

          <div>
            <label className="text-xs font-display font-semibold uppercase tracking-widest text-[var(--text-muted)] mb-1.5 block">Matches Played</label>
            <input {...register('matchesPlayed')} type="number" placeholder="Approximate number" className="input-field" />
          </div>
        </div>

        <div>
          <label className="text-xs font-display font-semibold uppercase tracking-widest text-[var(--text-muted)] mb-1.5 block">Previous Academy</label>
          <input {...register('previousAcademy')} placeholder="Name of previous academy (if any)" className="input-field" />
        </div>

        <div>
          <label className="text-xs font-display font-semibold uppercase tracking-widest text-[var(--text-muted)] mb-1.5 block">Achievements</label>
          <textarea {...register('achievements')} placeholder="Any awards, records, or notable performances..." rows={3} className="input-field resize-none" />
        </div>
      </div>
    </div>
  )
}
