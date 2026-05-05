'use client'

import { useState, useEffect } from 'react'
import { useForm, FormProvider } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { ChevronRight, ChevronLeft, Check, Save } from 'lucide-react'
import Step1BasicInfo from './steps/Step1BasicInfo'
import Step2CricketProfile from './steps/Step2CricketProfile'
import Step3RoleBased from './steps/Step3RoleBased'
import Step4Fitness from './steps/Step4Fitness'
import Step5Availability from './steps/Step5Availability'
import Step6Logistics from './steps/Step6Logistics'
import Step7Gear from './steps/Step7Gear'
import Step8Consent from './steps/Step8Consent'
import SuccessScreen from './SuccessScreen'

const STEPS = [
  { id: 1, label: 'Basic Info', short: 'Info' },
  { id: 2, label: 'Cricket Profile', short: 'Cricket' },
  { id: 3, label: 'Role Details', short: 'Role' },
  { id: 4, label: 'Fitness', short: 'Fitness' },
  { id: 5, label: 'Availability', short: 'Avail.' },
  { id: 6, label: 'Logistics', short: 'Travel' },
  { id: 7, label: 'Gear', short: 'Gear' },
  { id: 8, label: 'Consent', short: 'Consent' },
]

const schema = z.object({
  // Step 1
  fullName: z.string().min(2, 'Full name required'),
  age: z.string().min(1, 'Age required'),
  dob: z.string().min(1, 'Date of birth required'),
  guardian: z.string().min(2, 'Guardian name required'),
  phone: z.string().min(10, 'Valid phone required').max(10, 'Max 10 digits'),
  whatsapp: z.string().min(10, 'Valid WhatsApp number required').max(10),
  email: z.string().email('Valid email required').or(z.literal('')),
  address: z.string().min(5, 'Address required'),

  // Step 2
  role: z.enum(['batsman', 'bowler', 'allrounder', 'wicketkeeper']),
  battingStyle: z.string().min(1, 'Batting style required'),
  bowlingStyle: z.string().optional(),
  experienceLevel: z.enum(['beginner', 'intermediate', 'advanced']),
  matchesPlayed: z.string().optional(),
  previousAcademy: z.string().optional(),
  achievements: z.string().optional(),

  // Step 3 — role-based (optional fields)
  battingPosition: z.string().optional(),
  strongShot: z.string().optional(),
  strikeRotation: z.string().optional(),
  bowlingTypeDetail: z.string().optional(),
  avgSpeed: z.string().optional(),
  bestSkill: z.string().optional(),
  wkExperience: z.string().optional(),
  wkStrength: z.string().optional(),
  strongerSkill: z.string().optional(),
  matchRole: z.string().optional(),

  // Step 4
  fitnessLevel: z.enum(['low', 'moderate', 'good', 'excellent']),
  injuries: z.string().optional(),
  runningCapacity: z.string().optional(),
  disciplineRating: z.string().min(1, 'Required'),

  // Step 5
  daysAvailable: z.array(z.string()).min(1, 'Select at least one day'),
  timePreference: z.enum(['morning', 'evening', 'both']),

  // Step 6
  transportNeeded: z.boolean(),
  distance: z.string().optional(),

  // Step 7
  academyDress: z.boolean(),
  whiteDress: z.boolean(),

  // Step 8
  parentConsent: z.literal(true, { errorMap: () => ({ message: 'Parent consent required' }) }),
  rulesAgreement: z.literal(true, { errorMap: () => ({ message: 'Must agree to rules' }) }),
  termsAccepted: z.literal(true, { errorMap: () => ({ message: 'Must accept terms' }) }),
})

export type RegistrationData = z.infer<typeof schema>

const STORAGE_KEY = 'ywcc_registration_draft'

export default function RegisterPage() {
  const [step, setStep] = useState(1)
  const [submitted, setSubmitted] = useState(false)
  const [savedNotice, setSavedNotice] = useState(false)

  const methods = useForm<RegistrationData>({
    resolver: zodResolver(schema),
    defaultValues: {
      daysAvailable: [],
      transportNeeded: false,
      academyDress: false,
      whiteDress: false,
    },
    mode: 'onChange',
  })

  // Load draft from localStorage
  useEffect(() => {
    const draft = localStorage.getItem(STORAGE_KEY)
    if (draft) {
      try {
        const data = JSON.parse(draft)
        methods.reset(data)
      } catch {}
    }
  }, [])

  const saveDraft = () => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(methods.getValues()))
    setSavedNotice(true)
    setTimeout(() => setSavedNotice(false), 2000)
  }

  const onSubmit = (data: RegistrationData) => {
    console.log('Registration data:', data)
    localStorage.removeItem(STORAGE_KEY)
    setSubmitted(true)
  }

  const progress = ((step - 1) / (STEPS.length - 1)) * 100

  if (submitted) {
    return <SuccessScreen data={methods.getValues()} />
  }

  const STEP_COMPONENTS: Record<number, React.ReactNode> = {
    1: <Step1BasicInfo />,
    2: <Step2CricketProfile />,
    3: <Step3RoleBased role={methods.watch('role')} />,
    4: <Step4Fitness />,
    5: <Step5Availability />,
    6: <Step6Logistics />,
    7: <Step7Gear />,
    8: <Step8Consent />,
  }

  const goNext = async () => {
    const fieldsToValidate: (keyof RegistrationData)[] = {
      1: ['fullName', 'age', 'dob', 'guardian', 'phone', 'whatsapp', 'address'],
      2: ['role', 'battingStyle', 'experienceLevel'],
      3: [],
      4: ['fitnessLevel', 'disciplineRating'],
      5: ['daysAvailable', 'timePreference'],
      6: [],
      7: [],
      8: ['parentConsent', 'rulesAgreement', 'termsAccepted'],
    }[step] as (keyof RegistrationData)[]

    const valid = await methods.trigger(fieldsToValidate)
    if (valid) setStep((s) => Math.min(s + 1, STEPS.length))
  }

  return (
    <div className="min-h-screen bg-[var(--bg-secondary)]">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 py-12">
        {/* Header */}
        <div className="text-center mb-10">
          <span className="section-label">Player Registration</span>
          <h1
            className="text-4xl sm:text-5xl font-bold text-[var(--text-primary)] mt-2"
            style={{ fontFamily: 'var(--font-oswald)' }}
          >
            JOIN YOUNG WARRIORS
          </h1>
          <p className="text-base font-body text-[var(--text-secondary)] mt-3">
            Complete your registration in a few simple steps
          </p>
        </div>

        {/* Progress */}
        <div className="mb-8">
          <div className="flex justify-between items-center mb-3">
            <span className="text-xs font-body text-[var(--text-muted)]">
              Step {step} of {STEPS.length}: {STEPS[step - 1].label}
            </span>
            <span className="text-xs font-body font-medium text-[var(--accent-green)]">
              {Math.round(progress)}% complete
            </span>
          </div>
          <div className="progress-bar">
            <div className="progress-bar-fill" style={{ width: `${progress}%` }} />
          </div>

          {/* Step dots */}
          <div className="flex items-center justify-between mt-4 overflow-x-auto gap-1 pb-1">
            {STEPS.map((s) => (
              <button
                key={s.id}
                onClick={() => s.id < step && setStep(s.id)}
                disabled={s.id > step}
                className="flex flex-col items-center gap-1 min-w-[40px]"
              >
                <div className={`step-dot ${s.id === step ? 'active' : s.id < step ? 'completed' : 'inactive'}`}>
                  {s.id < step ? <Check size={14} /> : s.id}
                </div>
                <span className={`text-[10px] font-body hidden sm:block ${s.id === step ? 'text-[var(--accent-green)] font-semibold' : 'text-[var(--text-muted)]'}`}>
                  {s.short}
                </span>
              </button>
            ))}
          </div>
        </div>

        {/* Form */}
        <FormProvider {...methods}>
          <form onSubmit={methods.handleSubmit(onSubmit)}>
            <div className="card p-6 sm:p-8 mb-6">
              {STEP_COMPONENTS[step]}
            </div>

            {/* Nav */}
            <div className="flex items-center justify-between gap-4">
              <div className="flex gap-3">
                {step > 1 && (
                  <button
                    type="button"
                    onClick={() => setStep((s) => s - 1)}
                    className="btn-secondary text-sm py-2.5 px-5"
                  >
                    <ChevronLeft size={16} /> Back
                  </button>
                )}
                <button
                  type="button"
                  onClick={saveDraft}
                  className="flex items-center gap-2 px-4 py-2.5 text-sm font-body text-[var(--text-muted)] hover:text-[var(--accent-green)] border border-[var(--border)] rounded-sm transition-all duration-200"
                >
                  <Save size={14} />
                  {savedNotice ? 'Saved!' : 'Save Draft'}
                </button>
              </div>

              {step < STEPS.length ? (
                <button
                  type="button"
                  onClick={goNext}
                  className="btn-primary text-sm py-2.5 px-6"
                >
                  Next <ChevronRight size={16} />
                </button>
              ) : (
                <button type="submit" className="btn-gold text-sm py-2.5 px-8">
                  <Check size={16} /> Submit Registration
                </button>
              )}
            </div>
          </form>
        </FormProvider>
      </div>
    </div>
  )
}
