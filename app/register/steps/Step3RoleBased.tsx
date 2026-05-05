import { useFormContext } from 'react-hook-form'
import { RegistrationData } from '../page'

interface Props { role: RegistrationData['role'] }

export default function Step3RoleBased({ role }: Props) {
  const { register } = useFormContext<RegistrationData>()

  return (
    <div>
      <h2 className="text-2xl font-bold text-[var(--text-primary)] mb-1" style={{ fontFamily: 'var(--font-oswald)' }}>
        ROLE-SPECIFIC DETAILS
      </h2>
      <p className="text-sm font-body text-[var(--text-muted)] mb-6">
        Additional details for your playing role: <strong className="text-[var(--text-secondary)]">{role || 'Not selected'}</strong>
      </p>

      {(!role) && (
        <div className="bg-[var(--bg-secondary)] border border-[var(--border)] rounded-sm p-4 text-sm font-body text-[var(--text-muted)] text-center">
          Please select your playing role in the previous step
        </div>
      )}

      {role === 'batsman' && (
        <div className="space-y-4">
          <div>
            <label className="text-xs font-display font-semibold uppercase tracking-widest text-[var(--text-muted)] mb-1.5 block">Batting Position</label>
            <select {...register('battingPosition')} className="input-field">
              <option value="">Select position</option>
              {['Opener', 'No. 3', 'No. 4', 'No. 5', 'Middle Order', 'Lower Order'].map(p => <option key={p}>{p}</option>)}
            </select>
          </div>
          <div>
            <label className="text-xs font-display font-semibold uppercase tracking-widest text-[var(--text-muted)] mb-1.5 block">Strongest Shot</label>
            <input {...register('strongShot')} placeholder="e.g. Cover Drive, Pull Shot, Cut..." className="input-field" />
          </div>
          <div>
            <label className="text-xs font-display font-semibold uppercase tracking-widest text-[var(--text-muted)] mb-1.5 block">Strike Rotation (1–5)</label>
            <input {...register('strikeRotation')} type="range" min={1} max={5} className="w-full accent-[var(--accent-green)]" />
          </div>
        </div>
      )}

      {role === 'bowler' && (
        <div className="space-y-4">
          <div>
            <label className="text-xs font-display font-semibold uppercase tracking-widest text-[var(--text-muted)] mb-1.5 block">Bowling Type Detail</label>
            <input {...register('bowlingTypeDetail')} placeholder="e.g. Outswing bowler, Googly specialist..." className="input-field" />
          </div>
          <div>
            <label className="text-xs font-display font-semibold uppercase tracking-widest text-[var(--text-muted)] mb-1.5 block">Average Speed (km/h)</label>
            <input {...register('avgSpeed')} type="number" placeholder="Approximate speed" className="input-field" />
          </div>
          <div>
            <label className="text-xs font-display font-semibold uppercase tracking-widest text-[var(--text-muted)] mb-1.5 block">Best Skill</label>
            <input {...register('bestSkill')} placeholder="e.g. Yorker, Bouncer, Spin variation..." className="input-field" />
          </div>
        </div>
      )}

      {role === 'wicketkeeper' && (
        <div className="space-y-4">
          <div>
            <label className="text-xs font-display font-semibold uppercase tracking-widest text-[var(--text-muted)] mb-1.5 block">Keeping Experience</label>
            <input {...register('wkExperience')} placeholder="Years of keeping experience" className="input-field" />
          </div>
          <div>
            <label className="text-xs font-display font-semibold uppercase tracking-widest text-[var(--text-muted)] mb-1.5 block">Strength as Keeper</label>
            <input {...register('wkStrength')} placeholder="e.g. Stumping speed, glove work, reading spin..." className="input-field" />
          </div>
        </div>
      )}

      {role === 'allrounder' && (
        <div className="space-y-4">
          <div>
            <label className="text-xs font-display font-semibold uppercase tracking-widest text-[var(--text-muted)] mb-1.5 block">Stronger Skill</label>
            <select {...register('strongerSkill')} className="input-field">
              <option value="">Select stronger skill</option>
              <option value="batting">Batting</option>
              <option value="bowling">Bowling</option>
            </select>
          </div>
          <div>
            <label className="text-xs font-display font-semibold uppercase tracking-widest text-[var(--text-muted)] mb-1.5 block">Match Role</label>
            <input {...register('matchRole')} placeholder="e.g. Opening bat + first change bowler..." className="input-field" />
          </div>
        </div>
      )}
    </div>
  )
}
