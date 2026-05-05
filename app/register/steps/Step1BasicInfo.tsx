import { useFormContext } from 'react-hook-form'
import { RegistrationData } from '../page'

export default function Step1BasicInfo() {
  const { register, formState: { errors } } = useFormContext<RegistrationData>()

  return (
    <div>
      <h2 className="text-2xl font-bold text-[var(--text-primary)] mb-1" style={{ fontFamily: 'var(--font-oswald)' }}>
        BASIC INFORMATION
      </h2>
      <p className="text-sm font-body text-[var(--text-muted)] mb-6">Tell us about the player</p>

      <div className="grid sm:grid-cols-2 gap-4">
        <div className="sm:col-span-2">
          <label className="text-xs font-display font-semibold uppercase tracking-widest text-[var(--text-muted)] mb-1.5 block">Full Name *</label>
          <input {...register('fullName')} placeholder="Player's full name" className="input-field" />
          {errors.fullName && <p className="text-red-500 text-xs mt-1">{errors.fullName.message}</p>}
        </div>

        <div>
          <label className="text-xs font-display font-semibold uppercase tracking-widest text-[var(--text-muted)] mb-1.5 block">Age *</label>
          <input {...register('age')} type="number" placeholder="Age in years" className="input-field" />
          {errors.age && <p className="text-red-500 text-xs mt-1">{errors.age.message}</p>}
        </div>

        <div>
          <label className="text-xs font-display font-semibold uppercase tracking-widest text-[var(--text-muted)] mb-1.5 block">Date of Birth *</label>
          <input {...register('dob')} type="date" className="input-field" />
          {errors.dob && <p className="text-red-500 text-xs mt-1">{errors.dob.message}</p>}
        </div>

        <div className="sm:col-span-2">
          <label className="text-xs font-display font-semibold uppercase tracking-widest text-[var(--text-muted)] mb-1.5 block">Parent / Guardian Name *</label>
          <input {...register('guardian')} placeholder="Father/Mother/Guardian name" className="input-field" />
          {errors.guardian && <p className="text-red-500 text-xs mt-1">{errors.guardian.message}</p>}
        </div>

        <div>
          <label className="text-xs font-display font-semibold uppercase tracking-widest text-[var(--text-muted)] mb-1.5 block">Phone *</label>
          <input {...register('phone')} type="tel" placeholder="10-digit phone number" maxLength={10} className="input-field" />
          {errors.phone && <p className="text-red-500 text-xs mt-1">{errors.phone.message}</p>}
        </div>

        <div>
          <label className="text-xs font-display font-semibold uppercase tracking-widest text-[var(--text-muted)] mb-1.5 block">WhatsApp *</label>
          <input {...register('whatsapp')} type="tel" placeholder="WhatsApp number" maxLength={10} className="input-field" />
          {errors.whatsapp && <p className="text-red-500 text-xs mt-1">{errors.whatsapp.message}</p>}
        </div>

        <div className="sm:col-span-2">
          <label className="text-xs font-display font-semibold uppercase tracking-widest text-[var(--text-muted)] mb-1.5 block">Email</label>
          <input {...register('email')} type="email" placeholder="Email address (optional)" className="input-field" />
          {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email.message}</p>}
        </div>

        <div className="sm:col-span-2">
          <label className="text-xs font-display font-semibold uppercase tracking-widest text-[var(--text-muted)] mb-1.5 block">Address *</label>
          <textarea {...register('address')} placeholder="Full residential address" rows={3} className="input-field resize-none" />
          {errors.address && <p className="text-red-500 text-xs mt-1">{errors.address.message}</p>}
        </div>
      </div>
    </div>
  )
}
