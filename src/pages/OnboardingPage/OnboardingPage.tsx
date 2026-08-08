import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import {
  ChevronLeft,
  ArrowRight,
  Sparkles,
  CheckCircle2,
  GraduationCap,
  Code2,
  Clock,
  Rocket,
} from 'lucide-react'
import { useUser } from '@/context/UserContext'

function GithubIcon({ className }: { className?: string }) {
  return (
    <svg className={className} fill="currentColor" viewBox="0 0 24 24">
      <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
    </svg>
  )
}

function LinkedinIcon({ className }: { className?: string }) {
  return (
    <svg className={className} fill="currentColor" viewBox="0 0 24 24">
      <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.46 10.9v8.37H9.25V10.9H6.46M7.86 6.72a1.4 1.4 0 1 0 1.4 1.4 1.4 1.4 0 0 0-1.4-1.4z" />
    </svg>
  )
}

const CODING_TRACKS = [
  { id: 'frontend', title: 'Frontend Engineering', desc: 'React 19, TypeScript & Design Systems' },
  { id: 'fullstack', title: 'Fullstack Development', desc: 'Next.js, Node.js & Database Architecture' },
  { id: 'ai', title: 'AI Systems Integration', desc: 'LLM APIs, LangChain & Agentic UI' },
  { id: 'mobile', title: 'Mobile React Native', desc: 'iOS & Android Native Mobile Apps' },
]

const EXPERIENCE_LEVELS = ['Beginner', 'Intermediate', 'Advanced']

const REMINDER_TIMES = ['08:00 AM', '12:00 PM', '06:00 PM', '09:00 PM']

export default function OnboardingPage() {
  const navigate = useNavigate()
  const { profile, updateProfile, setPersona } = useUser()
  const [step, setStep] = useState<number>(1)

  // Local Form State
  const [formData, setFormData] = useState({
    name: profile.name || '',
    college: profile.college || '',
    degree: profile.degree || '',
    gradYear: profile.gradYear || '2025',
    track: profile.track || 'Frontend Engineering',
    experienceLevel: profile.experienceLevel || 'Intermediate',
    githubUsername: profile.githubUsername || '',
    linkedinUrl: profile.linkedinUrl || '',
    reminderTime: profile.reminderTime || '09:00 AM',
  })

  const [errors, setErrors] = useState<Record<string, string>>({})

  const handleChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: '' }))
    }
  }

  const validateStep = (currentStep: number): boolean => {
    const newErrors: Record<string, string> = {}
    if (currentStep === 1) {
      if (!formData.name.trim()) newErrors.name = 'Full Name is required'
      if (!formData.college.trim()) newErrors.college = 'College/University is required'
      if (!formData.degree.trim()) newErrors.degree = 'Degree is required'
    }
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleNext = () => {
    if (!validateStep(step)) return
    if (step < 3) {
      setStep((s) => s + 1)
    } else {
      // Save and Complete Onboarding
      updateProfile(formData)
      setPersona('new')
      navigate('/dashboard')
    }
  }

  const handleBack = () => {
    if (step > 1) {
      setStep((s) => s - 1)
    } else {
      navigate('/welcome')
    }
  }

  const handleSkipOptional = () => {
    const skippedData = {
      ...formData,
      githubUsername: '',
      linkedinUrl: '',
    }
    updateProfile(skippedData)
    setPersona('new')
    navigate('/dashboard')
  }

  return (
    <div className="flex flex-col min-h-full bg-[var(--color-warm-white)] text-[var(--color-charcoal)] px-4 py-5 justify-between space-y-5">
      
      {/* -------------------------------------------------------------------
       * HEADER & PROGRESS INDICATOR
       * ------------------------------------------------------------------- */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <button
            onClick={handleBack}
            className="inline-flex items-center gap-1 text-caption font-semibold text-[var(--color-charcoal-subtle)] hover:text-[var(--color-primary)] transition-colors cursor-pointer"
          >
            <ChevronLeft className="w-4 h-4" />
            <span>{step === 1 ? 'Persona Select' : 'Back'}</span>
          </button>
          
          <div className="flex items-center gap-2">
            {step === 3 && (
              <button
                onClick={handleSkipOptional}
                className="text-caption font-semibold text-[var(--color-primary)] hover:underline cursor-pointer"
              >
                Skip Optional
              </button>
            )}
            <span className="text-micro font-extrabold uppercase tracking-wider text-[var(--color-primary)] bg-[var(--color-primary-subtle)] px-2.5 py-0.5 rounded-full border border-[var(--color-primary-border)]">
              STEP {step} OF 3
            </span>
          </div>
        </div>

        {/* Animated Onboarding Progress Bar */}
        <div className="w-full bg-[var(--color-soft-gray-100)] rounded-full h-2 overflow-hidden">
          <motion.div
            className="bg-[var(--color-primary)] h-2 rounded-full"
            animate={{ width: `${(step / 3) * 100}%` }}
            transition={{ duration: 0.3 }}
          />
        </div>
      </div>

      {/* -------------------------------------------------------------------
       * MULTI-STEP ANIMATED FORM CONTENT
       * ------------------------------------------------------------------- */}
      <div className="flex-1">
        <AnimatePresence mode="wait">
          
          {/* STEP 1: Academic & Personal Info */}
          {step === 1 && (
            <motion.div
              key="step1"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.25 }}
              className="space-y-4"
            >
              <div className="space-y-1">
                <h1 className="text-heading-lg font-extrabold text-[var(--color-charcoal)] leading-snug flex items-center gap-2">
                  <GraduationCap className="w-6 h-6 text-[var(--color-primary)]" />
                  <span>Academic Details</span>
                </h1>
                <p className="text-caption text-[var(--color-charcoal-subtle)]">
                  Help us personalize your sprint trajectory and leaderboard placement.
                </p>
              </div>

              <div className="space-y-3 pt-1">
                {/* Name */}
                <div className="space-y-1">
                  <label className="text-caption font-semibold text-[var(--color-charcoal)]">Full Name *</label>
                  <input
                    type="text"
                    value={formData.name}
                    onChange={(e) => handleChange('name', e.target.value)}
                    placeholder="e.g. Alex Chen"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[var(--color-surface)] border border-[var(--color-soft-gray-200)] text-caption text-[var(--color-charcoal)] focus:outline-none focus:border-[var(--color-primary)]"
                  />
                  {errors.name && <p className="text-micro text-[var(--color-red)] font-semibold">{errors.name}</p>}
                </div>

                {/* College */}
                <div className="space-y-1">
                  <label className="text-caption font-semibold text-[var(--color-charcoal)]">College / University *</label>
                  <input
                    type="text"
                    value={formData.college}
                    onChange={(e) => handleChange('college', e.target.value)}
                    placeholder="e.g. Stanford University"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[var(--color-surface)] border border-[var(--color-soft-gray-200)] text-caption text-[var(--color-charcoal)] focus:outline-none focus:border-[var(--color-primary)]"
                  />
                  {errors.college && <p className="text-micro text-[var(--color-red)] font-semibold">{errors.college}</p>}
                </div>

                {/* Degree & Grad Year */}
                <div className="grid grid-cols-2 gap-2.5">
                  <div className="space-y-1">
                    <label className="text-caption font-semibold text-[var(--color-charcoal)]">Degree *</label>
                    <input
                      type="text"
                      value={formData.degree}
                      onChange={(e) => handleChange('degree', e.target.value)}
                      placeholder="e.g. B.S. CS"
                      className="w-full px-3.5 py-2.5 rounded-xl bg-[var(--color-surface)] border border-[var(--color-soft-gray-200)] text-caption text-[var(--color-charcoal)] focus:outline-none focus:border-[var(--color-primary)]"
                    />
                    {errors.degree && <p className="text-micro text-[var(--color-red)] font-semibold">{errors.degree}</p>}
                  </div>

                  <div className="space-y-1">
                    <label className="text-caption font-semibold text-[var(--color-charcoal)]">Grad Year</label>
                    <select
                      value={formData.gradYear}
                      onChange={(e) => handleChange('gradYear', e.target.value)}
                      className="w-full px-3 py-2.5 rounded-xl bg-[var(--color-surface)] border border-[var(--color-soft-gray-200)] text-caption text-[var(--color-charcoal)] focus:outline-none focus:border-[var(--color-primary)] cursor-pointer"
                    >
                      {['2024', '2025', '2026', '2027', '2028+'].map((yr) => (
                        <option key={yr} value={yr}>
                          {yr}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {/* STEP 2: Coding Profile & Track */}
          {step === 2 && (
            <motion.div
              key="step2"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.25 }}
              className="space-y-4"
            >
              <div className="space-y-1">
                <h1 className="text-heading-lg font-extrabold text-[var(--color-charcoal)] leading-snug flex items-center gap-2">
                  <Code2 className="w-6 h-6 text-[var(--color-primary)]" />
                  <span>Coding Track & Skill</span>
                </h1>
                <p className="text-caption text-[var(--color-charcoal-subtle)]">
                  Select your primary focus track for the 60-day challenge curriculum.
                </p>
              </div>

              {/* Tracks Grid */}
              <div className="space-y-2 pt-1">
                <label className="text-caption font-semibold text-[var(--color-charcoal)]">Preferred Track</label>
                <div className="space-y-2">
                  {CODING_TRACKS.map((tr) => (
                    <button
                      key={tr.id}
                      type="button"
                      onClick={() => handleChange('track', tr.title)}
                      className={`w-full p-3 rounded-xl border text-left flex items-start justify-between transition-colors cursor-pointer ${
                        formData.track === tr.title
                          ? 'bg-[var(--color-primary-subtle)] border-[var(--color-primary)] text-[var(--color-charcoal)]'
                          : 'bg-[var(--color-surface)] border-[var(--color-soft-gray-200)] text-[var(--color-charcoal-subtle)] hover:border-[var(--color-soft-gray-300)]'
                      }`}
                    >
                      <div>
                        <p className="text-caption font-bold text-[var(--color-charcoal)]">{tr.title}</p>
                        <p className="text-micro text-[var(--color-soft-gray-500)] mt-0.5">{tr.desc}</p>
                      </div>
                      {formData.track === tr.title && (
                        <CheckCircle2 className="w-4 h-4 text-[var(--color-primary)] shrink-0 mt-0.5" />
                      )}
                    </button>
                  ))}
                </div>
              </div>

              {/* Experience Level */}
              <div className="space-y-1.5 pt-1">
                <label className="text-caption font-semibold text-[var(--color-charcoal)]">Experience Level</label>
                <div className="grid grid-cols-3 gap-2">
                  {EXPERIENCE_LEVELS.map((lvl) => (
                    <button
                      key={lvl}
                      type="button"
                      onClick={() => handleChange('experienceLevel', lvl)}
                      className={`py-2 px-2 rounded-xl border text-caption font-semibold transition-colors cursor-pointer ${
                        formData.experienceLevel === lvl
                          ? 'bg-[var(--color-primary)] text-white border-[var(--color-primary)]'
                          : 'bg-[var(--color-surface)] text-[var(--color-charcoal-subtle)] border-[var(--color-soft-gray-200)] hover:bg-[var(--color-soft-gray-100)]'
                      }`}
                    >
                      {lvl}
                    </button>
                  ))}
                </div>
              </div>
            </motion.div>
          )}

          {/* STEP 3: Social & Reminders */}
          {step === 3 && (
            <motion.div
              key="step3"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.25 }}
              className="space-y-4"
            >
              <div className="space-y-1">
                <h1 className="text-heading-lg font-extrabold text-[var(--color-charcoal)] leading-snug flex items-center gap-2">
                  <Sparkles className="w-6 h-6 text-[var(--color-primary)]" />
                  <span>Social & Habits</span>
                </h1>
                <p className="text-caption text-[var(--color-charcoal-subtle)]">
                  Connect social links for recruiter visibility & set your daily sprint reminder.
                </p>
              </div>

              <div className="space-y-3 pt-1">
                {/* GitHub */}
                <div className="space-y-1">
                  <label className="text-caption font-semibold text-[var(--color-charcoal)] flex items-center gap-1.5">
                    <GithubIcon className="w-4 h-4" />
                    <span>GitHub Username (Optional)</span>
                  </label>
                  <input
                    type="text"
                    value={formData.githubUsername}
                    onChange={(e) => handleChange('githubUsername', e.target.value)}
                    placeholder="e.g. alexchen-dev"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[var(--color-surface)] border border-[var(--color-soft-gray-200)] text-caption text-[var(--color-charcoal)] focus:outline-none focus:border-[var(--color-primary)]"
                  />
                </div>

                {/* LinkedIn */}
                <div className="space-y-1">
                  <label className="text-caption font-semibold text-[var(--color-charcoal)] flex items-center gap-1.5">
                    <LinkedinIcon className="w-4 h-4 text-[#0A66C2]" />
                    <span>LinkedIn URL (Optional)</span>
                  </label>
                  <input
                    type="text"
                    value={formData.linkedinUrl}
                    onChange={(e) => handleChange('linkedinUrl', e.target.value)}
                    placeholder="https://linkedin.com/in/username"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[var(--color-surface)] border border-[var(--color-soft-gray-200)] text-caption text-[var(--color-charcoal)] focus:outline-none focus:border-[var(--color-primary)]"
                  />
                </div>

                {/* Reminder Time */}
                <div className="space-y-1.5 pt-1">
                  <label className="text-caption font-semibold text-[var(--color-charcoal)] flex items-center gap-1.5">
                    <Clock className="w-4 h-4 text-[var(--color-primary)]" />
                    <span>Daily Sprint Reminder</span>
                  </label>
                  <div className="grid grid-cols-2 gap-2">
                    {REMINDER_TIMES.map((t) => (
                      <button
                        key={t}
                        type="button"
                        onClick={() => handleChange('reminderTime', t)}
                        className={`py-2 px-3 rounded-xl border text-caption font-semibold transition-colors cursor-pointer ${
                          formData.reminderTime === t
                            ? 'bg-[var(--color-primary)] text-white border-[var(--color-primary)] shadow-xs'
                            : 'bg-[var(--color-surface)] text-[var(--color-charcoal-subtle)] border-[var(--color-soft-gray-200)] hover:bg-[var(--color-soft-gray-100)]'
                        }`}
                      >
                        {t}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          )}

        </AnimatePresence>
      </div>

      {/* -------------------------------------------------------------------
       * FOOTER NAVIGATION CTA BUTTON
       * ------------------------------------------------------------------- */}
      <div className="pt-2 space-y-2">
        <button
          onClick={handleNext}
          className="w-full py-4 px-6 rounded-2xl bg-[var(--color-primary)] hover:bg-[var(--color-primary-hover)] active:bg-[var(--color-primary-active)] text-white font-bold text-body-base flex items-center justify-center gap-2 shadow-[var(--shadow-primary-glow)] cursor-pointer transition-colors"
        >
          {step === 3 ? (
            <>
              <Rocket className="w-5 h-5" />
              <span>Launch 60-Day Sprint</span>
            </>
          ) : (
            <>
              <span>Continue to Step {step + 1}</span>
              <ArrowRight className="w-5 h-5" />
            </>
          )}
        </button>

        {step === 3 && (
          <button
            onClick={handleSkipOptional}
            className="w-full py-2.5 px-4 rounded-xl bg-[var(--color-soft-gray-100)] hover:bg-[var(--color-soft-gray-200)] text-[var(--color-charcoal-subtle)] font-semibold text-caption cursor-pointer transition-colors text-center"
          >
            Skip Optional Fields & Finish
          </button>
        )}
      </div>

    </div>
  )
}
