import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  CheckCircle2,
  Clock,
  BookOpen,
  CheckSquare,
  ExternalLink,
  ChevronLeft,
  Share2,
  AlertCircle,
  Sparkles,
  Trophy,
  ArrowRight,
  RefreshCw,
} from 'lucide-react'
import { useDayParam } from '@/hooks'

// Custom inline SVG icons for GitHub & LinkedIn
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

// ---------------------------------------------------------------------------
// Mock Data Types & Definitions
// ---------------------------------------------------------------------------

type PageViewState = 'in-progress' | 'loading' | 'missed' | 'completed'

interface ChecklistItem {
  id: string
  label: string
  done: boolean
}

export default function DayPage() {
  const dayNum = useDayParam() ?? 12
  const navigate = useNavigate()

  // State Management
  const [viewState, setViewState] = useState<PageViewState>('in-progress')
  const [checklist, setChecklist] = useState<ChecklistItem[]>([
    { id: '1', label: 'Configure mobile 390px viewport boundary', done: true },
    { id: '2', label: 'Implement React Router v6 <NavLink> navigation', done: true },
    { id: '3', label: 'Build reusable MobileLayout shell container', done: false },
    { id: '4', label: 'Enforce TypeScript strict mode & 0 build errors', done: false },
  ])
  const [githubUrl, setGithubUrl] = useState('https://github.com/user/abtalks')
  const [githubSubmitted, setGithubSubmitted] = useState(true)
  const [linkedinShared, setLinkedinShared] = useState(false)
  const [reflection, setReflection] = useState(
    'Learned how to set up clean mobile-first layouts with Tailwind CSS v4 design tokens and React Router v6 parameters.',
  )
  const completedCount = checklist.filter((item) => item.done).length

  const toggleChecklist = (id: string) => {
    setChecklist((prev) =>
      prev.map((item) => (item.id === id ? { ...item, done: !item.done } : item)),
    )
  }

  const handleCompleteChallenge = () => {
    setViewState('completed')
  }

  const handleNextDay = () => {
    navigate(`/day/${dayNum + 1}`)
  }

  // -------------------------------------------------------------------------
  // 1. LOADING STATE VIEW
  // -------------------------------------------------------------------------
  if (viewState === 'loading') {
    return (
      <div className="p-4 space-y-4 animate-pulse bg-[var(--color-warm-white)] min-h-full" aria-busy="true" aria-label="Loading challenge">
        <div className="h-6 bg-[var(--color-soft-gray-200)] rounded-lg w-1/3" />
        <div className="h-10 bg-[var(--color-soft-gray-200)] rounded-xl w-3/4" />
        <div className="h-24 bg-[var(--color-soft-gray-200)] rounded-2xl" />
        <div className="h-36 bg-[var(--color-soft-gray-200)] rounded-2xl" />
        <div className="h-24 bg-[var(--color-soft-gray-200)] rounded-2xl" />
      </div>
    )
  }

  return (
    <div className="flex flex-col min-h-full bg-[var(--color-warm-white)] text-[var(--color-charcoal)] pb-24 space-y-5 px-4 py-5">
      
      {/* -------------------------------------------------------------------
       * DEMO STATE SWITCHER (To test all required states)
       * ------------------------------------------------------------------- */}
      <div className="p-2.5 rounded-xl bg-[var(--color-surface)] border border-[var(--color-soft-gray-200)] shadow-xs flex items-center justify-between">
        <span className="text-micro font-bold text-[var(--color-soft-gray-500)] uppercase">Day State:</span>
        <div className="flex gap-1">
          {(['in-progress', 'loading', 'missed', 'completed'] as PageViewState[]).map((st) => (
            <button
              key={st}
              onClick={() => setViewState(st)}
              className={`px-2 py-0.5 rounded-lg text-micro font-semibold capitalize transition-colors cursor-pointer ${
                viewState === st
                  ? 'bg-[var(--color-primary)] text-white shadow-xs'
                  : 'bg-[var(--color-soft-gray-100)] text-[var(--color-charcoal-subtle)] hover:bg-[var(--color-soft-gray-200)]'
              }`}
            >
              {st.replace('-', ' ')}
            </button>
          ))}
        </div>
      </div>

      {/* -------------------------------------------------------------------
       * BACK BUTTON & HEADER META
       * ------------------------------------------------------------------- */}
      <div className="flex items-center justify-between">
        <Link
          to="/dashboard"
          className="inline-flex items-center gap-1 text-caption font-semibold text-[var(--color-charcoal-subtle)] hover:text-[var(--color-primary)] transition-colors"
        >
          <ChevronLeft className="w-4 h-4" />
          <span>Dashboard</span>
        </Link>
        <span className="text-micro font-bold text-[var(--color-primary)] bg-[var(--color-primary-subtle)] px-2.5 py-1 rounded-full border border-[var(--color-primary-border)]">
          Day {dayNum} of 60
        </span>
      </div>

      {/* -------------------------------------------------------------------
       * MISSED DAY WARNING BANNER (When state === 'missed')
       * ------------------------------------------------------------------- */}
      {viewState === 'missed' && (
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          className="p-4 rounded-2xl bg-[var(--color-amber-subtle)] border border-[var(--color-amber)] text-[var(--color-amber-text)] space-y-2"
        >
          <div className="flex items-center gap-2 font-bold text-body-base">
            <AlertCircle className="w-5 h-5 shrink-0" />
            <span>Sprint Overdue (Day {dayNum})</span>
          </div>
          <p className="text-caption leading-relaxed">
            This sprint was scheduled for yesterday. Complete all checklist items now to preserve your streak record!
          </p>
          <button
            onClick={() => setViewState('in-progress')}
            className="w-full mt-1 py-2 px-3 rounded-xl bg-[var(--color-amber)] text-white font-bold text-caption flex items-center justify-center gap-2 cursor-pointer"
          >
            <RefreshCw className="w-4 h-4" />
            <span>Catch Up & Complete Day {dayNum}</span>
          </button>
        </motion.div>
      )}

      {/* -------------------------------------------------------------------
       * CHALLENGE TITLE & HEADER CARD
       * ------------------------------------------------------------------- */}
      <motion.section
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="p-4 rounded-2xl bg-[var(--color-surface)] border border-[var(--color-soft-gray-200)] shadow-[var(--shadow-card)] space-y-3"
      >
        <div className="flex items-center gap-2">
          <span className="text-micro font-bold text-[var(--color-blue-text)] bg-[var(--color-blue-subtle)] px-2.5 py-0.5 rounded-full">
            Intermediate
          </span>
          <div className="flex items-center gap-1 text-caption text-[var(--color-soft-gray-500)]">
            <Clock className="w-3.5 h-3.5" />
            <span>25 min sprint</span>
          </div>
        </div>

        <h1 className="text-heading-lg font-bold text-[var(--color-charcoal)] leading-snug">
          Build a Resilient Mobile Navigation System & Design Tokens
        </h1>

        <p className="text-body-base text-[var(--color-charcoal-subtle)] leading-relaxed">
          In today's challenge, you will scaffold a mobile-first bottom navigation layout, set up route-level placeholders, and configure clean CSS design variables.
        </p>

        {/* Learning Objectives */}
        <div className="pt-3 border-t border-[var(--color-soft-gray-100)] space-y-2">
          <span className="text-micro font-bold uppercase tracking-wider text-[var(--color-soft-gray-500)]">
            Learning Objectives
          </span>
          <ul className="space-y-1.5 text-caption text-[var(--color-charcoal-muted)]">
            <li className="flex items-start gap-2">
              <CheckCircle2 className="w-4 h-4 text-[var(--color-emerald)] shrink-0 mt-0.5" />
              <span>Master React Router v6 <code className="bg-[var(--color-soft-gray-100)] text-[var(--color-charcoal-subtle)] px-1 rounded">NavLink</code> active states</span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle2 className="w-4 h-4 text-[var(--color-emerald)] shrink-0 mt-0.5" />
              <span>Configure Tailwind CSS v4 custom theme tokens</span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle2 className="w-4 h-4 text-[var(--color-emerald)] shrink-0 mt-0.5" />
              <span>Enforce 390px mobile-first layout constraints</span>
            </li>
          </ul>
        </div>
      </motion.section>

      {/* -------------------------------------------------------------------
       * INTERACTIVE TASK CHECKLIST
       * ------------------------------------------------------------------- */}
      <section className="p-4 rounded-2xl bg-[var(--color-surface)] border border-[var(--color-soft-gray-200)] shadow-[var(--shadow-subtle)] space-y-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <CheckSquare className="w-4 h-4 text-[var(--color-primary)]" />
            <h2 className="text-heading-sm font-bold text-[var(--color-charcoal)]">Sprint Checklist</h2>
          </div>
          <span className="text-caption font-bold text-[var(--color-primary)]">
            {completedCount} / {checklist.length}
          </span>
        </div>

        {/* Progress Bar */}
        <div className="w-full bg-[var(--color-soft-gray-100)] rounded-full h-2 overflow-hidden">
          <div
            className="bg-[var(--color-primary)] h-2 rounded-full transition-all duration-300"
            style={{ width: `${(completedCount / checklist.length) * 100}%` }}
          />
        </div>

        {/* Checklist List */}
        <div className="space-y-2 pt-1">
          {checklist.map((item) => (
            <label
              key={item.id}
              onClick={() => toggleChecklist(item.id)}
              className={`p-3 rounded-xl border flex items-center gap-3 transition-colors cursor-pointer ${
                item.done
                  ? 'bg-[var(--color-emerald-subtle)] border-[var(--color-emerald-text)]/20 text-[var(--color-charcoal)]'
                  : 'bg-[var(--color-soft-gray-50)] border-[var(--color-soft-gray-200)] text-[var(--color-charcoal-muted)] hover:bg-[var(--color-soft-gray-100)]'
              }`}
            >
              <input
                type="checkbox"
                checked={item.done}
                onChange={() => {}} // handled by parent label onClick
                className="w-4 h-4 accent-[var(--color-emerald)] rounded"
              />
              <span className={`text-caption font-medium flex-1 ${item.done ? 'line-through opacity-80' : ''}`}>
                {item.label}
              </span>
            </label>
          ))}
        </div>
      </section>

      {/* -------------------------------------------------------------------
       * CURATED RESOURCES
       * ------------------------------------------------------------------- */}
      <section className="p-4 rounded-2xl bg-[var(--color-surface)] border border-[var(--color-soft-gray-200)] shadow-[var(--shadow-subtle)] space-y-3">
        <div className="flex items-center gap-2">
          <BookOpen className="w-4 h-4 text-[var(--color-blue)]" />
          <h2 className="text-heading-sm font-bold text-[var(--color-charcoal)]">Curated Resources</h2>
        </div>

        <div className="space-y-2">
          {[
            { title: 'React Router v6 NavLink Guide', type: 'Documentation', url: 'https://reactrouter.com' },
            { title: 'Tailwind CSS v4 @theme Specs', type: 'Design Tokens', url: 'https://tailwindcss.com' },
          ].map((res, idx) => (
            <a
              key={idx}
              href={res.url}
              target="_blank"
              rel="noreferrer"
              className="p-3 rounded-xl bg-[var(--color-soft-gray-50)] border border-[var(--color-soft-gray-200)] flex items-center justify-between hover:bg-[var(--color-soft-gray-100)] transition-colors group"
            >
              <div>
                <p className="text-caption font-semibold text-[var(--color-charcoal)] group-hover:text-[var(--color-primary)] transition-colors">
                  {res.title}
                </p>
                <p className="text-micro text-[var(--color-soft-gray-500)]">{res.type}</p>
              </div>
              <ExternalLink className="w-4 h-4 text-[var(--color-soft-gray-400)] group-hover:text-[var(--color-primary)] shrink-0" />
            </a>
          ))}
        </div>
      </section>

      {/* -------------------------------------------------------------------
       * GITHUB & LINKEDIN SUBMISSIONS
       * ------------------------------------------------------------------- */}
      <section className="p-4 rounded-2xl bg-[var(--color-surface)] border border-[var(--color-soft-gray-200)] shadow-[var(--shadow-subtle)] space-y-3">
        <h2 className="text-heading-sm font-bold text-[var(--color-charcoal)]">Submissions & Social Proof</h2>

        {/* GitHub Repository Submission */}
        <div className="space-y-1.5">
          <label className="text-caption font-semibold flex items-center gap-1.5">
            <GithubIcon className="w-4 h-4 text-[var(--color-charcoal)]" />
            <span>GitHub Repository Link</span>
          </label>
          <div className="flex gap-2">
            <input
              type="text"
              value={githubUrl}
              onChange={(e) => setGithubUrl(e.target.value)}
              placeholder="https://github.com/username/repo"
              className="flex-1 px-3 py-2 rounded-xl bg-[var(--color-soft-gray-50)] border border-[var(--color-soft-gray-200)] text-caption font-mono text-[var(--color-charcoal)] focus:outline-none focus:border-[var(--color-primary)]"
            />
            <button
              onClick={() => setGithubSubmitted(true)}
              className="px-3.5 py-2 rounded-xl bg-[var(--color-charcoal)] text-white text-caption font-semibold hover:bg-black transition-colors cursor-pointer"
            >
              {githubSubmitted ? 'Submitted ✓' : 'Submit'}
            </button>
          </div>
        </div>

        {/* LinkedIn Share CTA */}
        <div className="pt-2 border-t border-[var(--color-soft-gray-100)] flex items-center justify-between">
          <div className="flex items-center gap-2">
            <LinkedinIcon className="w-5 h-5 text-[#0A66C2]" />
            <span className="text-caption font-medium">Share Sprint Achievement</span>
          </div>
          <button
            onClick={() => setLinkedinShared(true)}
            className={`px-3 py-1.5 rounded-xl text-caption font-semibold flex items-center gap-1.5 transition-colors cursor-pointer ${
              linkedinShared
                ? 'bg-[var(--color-emerald-subtle)] text-[var(--color-emerald-text)] border border-[var(--color-emerald-text)]/30'
                : 'bg-[var(--color-blue-subtle)] text-[var(--color-blue-text)] border border-[var(--color-blue-text)]/30 hover:bg-[var(--color-blue-subtle)]/80'
            }`}
          >
            <Share2 className="w-3.5 h-3.5" />
            <span>{linkedinShared ? 'Shared ✓' : 'Share on LinkedIn'}</span>
          </button>
        </div>
      </section>

      {/* -------------------------------------------------------------------
       * REFLECTION NOTES
       * ------------------------------------------------------------------- */}
      <section className="p-4 rounded-2xl bg-[var(--color-surface)] border border-[var(--color-soft-gray-200)] shadow-[var(--shadow-subtle)] space-y-2">
        <div className="flex items-center justify-between">
          <h2 className="text-heading-sm font-bold text-[var(--color-charcoal)]">Reflection Notes</h2>
          <span className="text-micro text-[var(--color-emerald-text)] font-semibold">Saved to local draft</span>
        </div>
        <textarea
          rows={3}
          value={reflection}
          onChange={(e) => setReflection(e.target.value)}
          placeholder="Record key takeaways, roadblocks, or solutions..."
          className="w-full p-3 rounded-xl bg-[var(--color-soft-gray-50)] border border-[var(--color-soft-gray-200)] text-caption text-[var(--color-charcoal)] focus:outline-none focus:border-[var(--color-primary)] resize-none"
        />
      </section>

      {/* -------------------------------------------------------------------
       * COMPLETION STATE CELEBRATION (When viewState === 'completed')
       * ------------------------------------------------------------------- */}
      {viewState === 'completed' && (
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="p-5 rounded-2xl bg-gradient-to-br from-[var(--color-primary-subtle)] to-[#FFF0E0] border border-[var(--color-primary-border)] text-center space-y-3 shadow-md"
        >
          <div className="w-12 h-12 rounded-full bg-[var(--color-primary)] text-white mx-auto flex items-center justify-center shadow-lg">
            <Trophy className="w-6 h-6 animate-bounce" />
          </div>
          <div>
            <h3 className="text-heading-md font-extrabold text-[var(--color-charcoal)]">Sprint Day {dayNum} Complete! 🎉</h3>
            <p className="text-caption text-[var(--color-charcoal-subtle)] mt-1">
              You earned <span className="font-bold text-[var(--color-primary-hover)]">+100 XP</span> & preserved your {dayNum}-day streak!
            </p>
          </div>
          <button
            onClick={handleNextDay}
            className="w-full py-3 px-4 rounded-xl bg-[var(--color-primary)] hover:bg-[var(--color-primary-hover)] text-white font-bold text-caption flex items-center justify-center gap-2 cursor-pointer shadow-[var(--shadow-primary-glow)] transition-colors"
          >
            <span>Proceed to Day {dayNum + 1} Challenge</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </motion.div>
      )}

      {/* -------------------------------------------------------------------
       * PRIMARY ACTION CTA (IN PROGRESS STATE)
       * ------------------------------------------------------------------- */}
      {viewState !== 'completed' && (
        <button
          onClick={handleCompleteChallenge}
          className="w-full py-4 px-6 rounded-2xl bg-[var(--color-primary)] hover:bg-[var(--color-primary-hover)] active:bg-[var(--color-primary-active)] text-white font-bold text-body-base flex items-center justify-center gap-2 shadow-[var(--shadow-primary-glow)] cursor-pointer transition-colors"
        >
          <Sparkles className="w-5 h-5" />
          <span>Mark Day {dayNum} as Complete</span>
        </button>
      )}

    </div>
  )
}
