import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import {
  Flame,
  UserPlus,
  Zap,
  AlertTriangle,
  ArrowRight,
  ShieldCheck,
  ChevronLeft,
} from 'lucide-react'
import { useUser } from '@/context/UserContext'
import type { PersonaMode } from '@/context/UserContext'

export default function WelcomePage() {
  const navigate = useNavigate()
  const { setPersona } = useUser()
  const [stage, setStage] = useState<'welcome' | 'personas'>('welcome')

  const handleSelectPersona = (mode: PersonaMode) => {
    setPersona(mode)
    if (mode === 'new') {
      navigate('/onboarding')
    } else {
      navigate('/dashboard')
    }
  }

  return (
    <div className="flex flex-col min-h-full bg-[var(--color-warm-white)] text-[var(--color-charcoal)] px-4 py-6 justify-between space-y-6">
      <AnimatePresence mode="wait">
        
        {/* ===================================================================
         * STAGE 1: WELCOME SCREEN (First Screen on App Launch)
         * =================================================================== */}
        {stage === 'welcome' && (
          <motion.div
            key="welcome-stage"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.3 }}
            className="flex-1 flex flex-col justify-between"
          >
            {/* Top Brand Indicator */}
            <div className="flex items-center justify-between">
              <span className="text-micro font-extrabold uppercase tracking-widest text-[var(--color-primary)] bg-[var(--color-primary-subtle)] px-2.5 py-1 rounded-full border border-[var(--color-primary-border)]">
                ⚡ ABTALKS SPRINT
              </span>
              <span className="text-micro text-[var(--color-soft-gray-500)] font-semibold">390px Mobile</span>
            </div>

            {/* Center Animated Logo & Copy */}
            <div className="flex flex-col items-center text-center space-y-5 my-auto py-8">
              {/* Animated Logo */}
              <motion.div
                animate={{ scale: [1, 1.06, 1], rotate: [0, 2, -2, 0] }}
                transition={{ repeat: Infinity, duration: 4, ease: 'easeInOut' }}
                className="w-24 h-24 rounded-3xl bg-gradient-to-tr from-[var(--color-primary)] to-[#FF9E42] p-0.5 shadow-[var(--shadow-primary-glow)] relative"
              >
                <div className="w-full h-full bg-[var(--color-surface)] rounded-[22px] flex items-center justify-center">
                  <Flame className="w-12 h-12 text-[var(--color-primary)] animate-bounce" />
                </div>
                <div className="absolute -bottom-1 -right-1 w-8 h-8 rounded-full bg-[var(--color-primary)] text-white flex items-center justify-center text-caption font-bold shadow-md">
                  🚀
                </div>
              </motion.div>

              {/* Title & Subtitle */}
              <div className="space-y-2 max-w-[330px]">
                <h1 className="text-display font-extrabold tracking-tight text-[var(--color-charcoal)] leading-tight">
                  Master Frontend <br />
                  <span className="text-[var(--color-primary)] bg-gradient-to-r from-[#FF7A00] to-[#FF9E42] bg-clip-text text-transparent">
                    Engineering in 60 Days.
                  </span>
                </h1>
                <p className="text-body-base text-[var(--color-charcoal-subtle)] leading-relaxed">
                  Build 5 production-grade React apps, protect your daily streak, and land top-tier tech roles.
                </p>
              </div>
            </div>

            {/* Continue Button */}
            <div className="space-y-3">
              <button
                onClick={() => setStage('personas')}
                className="w-full py-4 px-6 rounded-2xl bg-[var(--color-primary)] hover:bg-[var(--color-primary-hover)] active:bg-[var(--color-primary-active)] text-white font-bold text-body-base flex items-center justify-center gap-2 shadow-[var(--shadow-primary-glow)] cursor-pointer transition-colors"
              >
                <span>Continue</span>
                <ArrowRight className="w-5 h-5" />
              </button>

              <p className="text-micro text-center text-[var(--color-soft-gray-500)]">
                No passwords required • Instant persona access
              </p>
            </div>
          </motion.div>
        )}

        {/* ===================================================================
         * STAGE 2: PERSONA SELECTION SCREEN (Appears after tapping Continue)
         * =================================================================== */}
        {stage === 'personas' && (
          <motion.div
            key="personas-stage"
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -30 }}
            transition={{ duration: 0.3 }}
            className="flex-1 flex flex-col justify-between space-y-6"
          >
            {/* Header with Back to Welcome */}
            <div className="space-y-3">
              <button
                onClick={() => setStage('welcome')}
                className="inline-flex items-center gap-1 text-caption font-semibold text-[var(--color-charcoal-subtle)] hover:text-[var(--color-primary)] transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
                <span>Back to Welcome</span>
              </button>

              <div>
                <span className="text-micro font-extrabold uppercase tracking-wider text-[var(--color-primary)]">
                  SELECT DEMO EXPERIENCE
                </span>
                <h2 className="text-heading-lg font-extrabold text-[var(--color-charcoal)] leading-snug">
                  Choose Your Student Persona
                </h2>
              </div>
            </div>

            {/* Persona Cards */}
            <div className="space-y-3 my-auto">
              {/* 1. New Student Persona */}
              <motion.button
                whileHover={{ scale: 1.01 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => handleSelectPersona('new')}
                className="w-full p-4 rounded-2xl bg-[var(--color-surface)] border border-[var(--color-soft-gray-200)] hover:border-[var(--color-primary)] shadow-[var(--shadow-subtle)] text-left flex items-start gap-3.5 transition-colors cursor-pointer group"
              >
                <div className="w-10 h-10 rounded-xl bg-[var(--color-primary-subtle)] border border-[var(--color-primary-border)] flex items-center justify-center shrink-0 text-[var(--color-primary)] font-bold">
                  <UserPlus className="w-5 h-5" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between">
                    <h3 className="text-heading-sm font-bold text-[var(--color-charcoal)] group-hover:text-[var(--color-primary)] transition-colors">
                      New Student
                    </h3>
                    <ArrowRight className="w-4 h-4 text-[var(--color-soft-gray-400)] group-hover:text-[var(--color-primary)] transition-colors shrink-0" />
                  </div>
                  <p className="text-caption text-[var(--color-charcoal-subtle)] mt-0.5 leading-snug">
                    Opens multi-step profile setup flow (academic, degree, track & reminder goal).
                  </p>
                </div>
              </motion.button>

              {/* 2. Active Student Persona */}
              <motion.button
                whileHover={{ scale: 1.01 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => handleSelectPersona('active')}
                className="w-full p-4 rounded-2xl bg-[var(--color-surface)] border border-[var(--color-soft-gray-200)] hover:border-[var(--color-emerald)] shadow-[var(--shadow-subtle)] text-left flex items-start gap-3.5 transition-colors cursor-pointer group"
              >
                <div className="w-10 h-10 rounded-xl bg-[var(--color-emerald-subtle)] border border-[var(--color-emerald-text)]/30 flex items-center justify-center shrink-0 text-[var(--color-emerald-text)] font-bold">
                  <Zap className="w-5 h-5" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between">
                    <h3 className="text-heading-sm font-bold text-[var(--color-charcoal)] group-hover:text-[var(--color-emerald-text)] transition-colors">
                      Active Student
                    </h3>
                    <ArrowRight className="w-4 h-4 text-[var(--color-soft-gray-400)] group-hover:text-[var(--color-emerald-text)] transition-colors shrink-0" />
                  </div>
                  <p className="text-caption text-[var(--color-charcoal-subtle)] mt-0.5 leading-snug">
                    Opens dashboard showing 14-day active streak & 88% recruiter readiness.
                  </p>
                </div>
              </motion.button>

              {/* 3. Returning Student Persona */}
              <motion.button
                whileHover={{ scale: 1.01 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => handleSelectPersona('missed')}
                className="w-full p-4 rounded-2xl bg-[var(--color-surface)] border border-[var(--color-soft-gray-200)] hover:border-[var(--color-amber)] shadow-[var(--shadow-subtle)] text-left flex items-start gap-3.5 transition-colors cursor-pointer group"
              >
                <div className="w-10 h-10 rounded-xl bg-[var(--color-amber-subtle)] border border-[var(--color-amber)]/30 flex items-center justify-center shrink-0 text-[var(--color-amber-text)] font-bold">
                  <AlertTriangle className="w-5 h-5" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between">
                    <h3 className="text-heading-sm font-bold text-[var(--color-charcoal)] group-hover:text-[var(--color-amber-text)] transition-colors">
                      Returning Student
                    </h3>
                    <ArrowRight className="w-4 h-4 text-[var(--color-soft-gray-400)] group-hover:text-[var(--color-amber-text)] transition-colors shrink-0" />
                  </div>
                  <p className="text-caption text-[var(--color-charcoal-subtle)] mt-0.5 leading-snug">
                    Opens dashboard with active Recovery Mission & Streak Shield recovery options.
                  </p>
                </div>
              </motion.button>
            </div>

            {/* Footer Note */}
            <div className="p-3 rounded-2xl bg-[var(--color-soft-gray-50)] border border-[var(--color-soft-gray-200)] flex items-center justify-between text-caption">
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-[var(--color-emerald-text)] shrink-0" />
                <span className="text-caption text-[var(--color-charcoal-muted)] font-medium">
                  Mock Local State Active
                </span>
              </div>
              <span className="text-micro font-bold text-[var(--color-primary)]">60-Day Sprint</span>
            </div>
          </motion.div>
        )}

      </AnimatePresence>
    </div>
  )
}
