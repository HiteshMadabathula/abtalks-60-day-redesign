import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import EmptyState from '@/components/EmptyState'
import { useUser } from '@/context/UserContext'
import {
  Flame,
  CheckCircle2,
  ArrowRight,
  Shield,
  Zap,
  User,
  Clock,
  Sparkles,
  Check,
  Trophy,
  ChevronLeft,
  ChevronRight,
  Bot,
  RefreshCw,
} from 'lucide-react'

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
// Student State Mock Variants
// ---------------------------------------------------------------------------

type StudentMode = 'active' | 'missed' | 'new'

interface StudentProfile {
  name: string
  role: string
  avatar: string | null
  currentStreak: number
  bestStreak: number
  shields: number
  completedDays: number
  totalDays: number
  xp: number
  rank: number
  totalChallengers: number
  githubConnected: boolean
  githubUsername: string | null
  linkedinConnected: boolean
  todayTask: {
    dayNumber: number
    title: string
    category: string
    estTime: string
    completed: boolean
  }
  achievements: Array<{
    id: string
    title: string
    icon: string
    unlocked: boolean
    date?: string
  }>
  recentActivity: Array<{
    id: string
    title: string
    time: string
    type: 'task' | 'achievement' | 'github'
  }>
}

const MOCK_DATA: Record<StudentMode, StudentProfile> = {
  active: {
    name: 'Alex Chen',
    role: 'Senior Track Candidate',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
    currentStreak: 14,
    bestStreak: 14,
    shields: 2,
    completedDays: 24,
    totalDays: 60,
    xp: 2450,
    rank: 14,
    totalChallengers: 14200,
    githubConnected: true,
    githubUsername: 'alexchen-dev',
    linkedinConnected: true,
    todayTask: {
      dayNumber: 24,
      title: 'Custom React Hooks & Performance',
      category: 'React & TypeScript',
      estTime: '20 min',
      completed: false,
    },
    achievements: [
      { id: '1', title: '7-Day Flame', icon: '🔥', unlocked: true, date: 'Day 7' },
      { id: '2', title: 'Vite Master', icon: '⚡', unlocked: true, date: 'Day 14' },
      { id: '3', title: 'Clean Code', icon: '🎯', unlocked: true, date: 'Day 20' },
      { id: '4', title: 'Halfway Hero', icon: '🏆', unlocked: false },
      { id: '5', title: '60-Day Champ', icon: '🚀', unlocked: false },
    ],
    recentActivity: [
      { id: 'a1', title: 'Completed Day 23: State Management & Reducers', time: 'Yesterday', type: 'task' },
      { id: 'a2', title: 'Unlocked Badge: Clean Code Master', time: '3 days ago', type: 'achievement' },
      { id: 'a3', title: 'Pushed repository commit to GitHub', time: '3 days ago', type: 'github' },
    ],
  },
  missed: {
    name: 'Jordan Smith',
    role: 'Frontend Apprentice',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80',
    currentStreak: 0,
    bestStreak: 9,
    shields: 1,
    completedDays: 10,
    totalDays: 60,
    xp: 980,
    rank: 412,
    totalChallengers: 14200,
    githubConnected: true,
    githubUsername: 'jsmith-code',
    linkedinConnected: false,
    todayTask: {
      dayNumber: 11,
      title: 'Asynchronous State & Data Fetching',
      category: 'Async JS',
      estTime: '25 min',
      completed: false,
    },
    achievements: [
      { id: '1', title: '7-Day Flame', icon: '🔥', unlocked: true, date: 'Day 7' },
      { id: '2', title: 'Vite Master', icon: '⚡', unlocked: false },
      { id: '3', title: 'Clean Code', icon: '🎯', unlocked: false },
      { id: '4', title: 'Halfway Hero', icon: '🏆', unlocked: false },
      { id: '5', title: '60-Day Champ', icon: '🚀', unlocked: false },
    ],
    recentActivity: [
      { id: 'b1', title: 'Missed Day 10 Sprint', time: 'Yesterday', type: 'task' },
      { id: 'b2', title: 'Completed Day 9: Flexbox & Grid Patterns', time: '3 days ago', type: 'task' },
    ],
  },
  new: {
    name: 'New Developer',
    role: 'Setup Profile',
    avatar: null,
    currentStreak: 0,
    bestStreak: 0,
    shields: 3,
    completedDays: 0,
    totalDays: 60,
    xp: 0,
    rank: 14200,
    totalChallengers: 14200,
    githubConnected: false,
    githubUsername: null,
    linkedinConnected: false,
    todayTask: {
      dayNumber: 1,
      title: 'Scaffolding Mobile React Architecture',
      category: 'Setup & Routing',
      estTime: '15 min',
      completed: false,
    },
    achievements: [
      { id: '1', title: '7-Day Flame', icon: '🔥', unlocked: false },
      { id: '2', title: 'Vite Master', icon: '⚡', unlocked: false },
      { id: '3', title: 'Clean Code', icon: '🎯', unlocked: false },
      { id: '4', title: 'Halfway Hero', icon: '🏆', unlocked: false },
      { id: '5', title: '60-Day Champ', icon: '🚀', unlocked: false },
    ],
    recentActivity: [],
  },
}

// ---------------------------------------------------------------------------
// 60-Day Learning Journey Component
// ---------------------------------------------------------------------------

interface LearningJourneyProps {
  completedDays: number
  currentDay: number
  totalDays?: number
}

function LearningJourney({ completedDays, currentDay, totalDays = 60 }: LearningJourneyProps) {
  const navigate = useNavigate()
  const [selectedSprint, setSelectedSprint] = useState<number>(Math.ceil(currentDay / 15)) // Sprint 1-4 (15 days each)

  const sprintStart = (selectedSprint - 1) * 15 + 1
  const sprintEnd = Math.min(selectedSprint * 15, totalDays)

  return (
    <div className="space-y-4">
      {/* Sprint Pagination Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-1.5">
          <button
            onClick={() => setSelectedSprint((s) => Math.max(1, s - 1))}
            disabled={selectedSprint === 1}
            className="p-1 rounded-lg bg-[var(--color-soft-gray-100)] text-[var(--color-charcoal)] disabled:opacity-30 disabled:cursor-not-allowed hover:bg-[var(--color-soft-gray-200)] transition-colors cursor-pointer"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <span className="text-caption font-bold text-[var(--color-charcoal)]">
            Sprint {selectedSprint}: Days {sprintStart}–{sprintEnd}
          </span>
          <button
            onClick={() => setSelectedSprint((s) => Math.min(4, s + 1))}
            disabled={selectedSprint === 4}
            className="p-1 rounded-lg bg-[var(--color-soft-gray-100)] text-[var(--color-charcoal)] disabled:opacity-30 disabled:cursor-not-allowed hover:bg-[var(--color-soft-gray-200)] transition-colors cursor-pointer"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>

        {/* Legend Indicator */}
        <span className="text-micro font-bold text-[var(--color-primary)] bg-[var(--color-primary-subtle)] px-2.5 py-0.5 rounded-full border border-[var(--color-primary-border)]">
          {completedDays}/{totalDays} Days Done
        </span>
      </div>

      {/* 15-Day Sprint Grid Layout (5 columns x 3 rows) */}
      <div className="grid grid-cols-5 gap-2.5 bg-[var(--color-soft-gray-50)] p-3.5 rounded-2xl border border-[var(--color-soft-gray-200)]">
        {Array.from({ length: sprintEnd - sprintStart + 1 }).map((_, index) => {
          const dayNumber = sprintStart + index
          const isCompleted = dayNumber <= completedDays
          const isCurrent = dayNumber === currentDay
          const isMilestone = dayNumber % 15 === 0 || dayNumber === 60

          return (
            <motion.button
              key={dayNumber}
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: index * 0.02, duration: 0.2 }}
              whileTap={{ scale: 0.92 }}
              onClick={() => navigate(`/day/${dayNumber}`)}
              className={`relative flex flex-col items-center justify-center h-12 rounded-xl transition-all cursor-pointer ${
                isCurrent
                  ? 'bg-[var(--color-primary)] text-white shadow-[var(--shadow-primary-glow)] ring-4 ring-[var(--color-primary)]/20 border-2 border-white scale-105 font-bold z-10'
                  : isCompleted
                  ? 'bg-[var(--color-emerald)] text-white shadow-xs font-semibold hover:bg-[var(--color-emerald-text)]'
                  : 'bg-[var(--color-surface)] text-[var(--color-soft-gray-400)] border border-[var(--color-soft-gray-200)] opacity-60 hover:opacity-100 hover:border-[var(--color-soft-gray-300)]'
              }`}
            >
              {/* Day Circle Content */}
              {isCompleted ? (
                <div className="flex flex-col items-center justify-center">
                  <Check className="w-3.5 h-3.5 stroke-[3]" />
                  <span className="text-[10px] font-bold mt-0.5">{dayNumber}</span>
                </div>
              ) : isCurrent ? (
                <div className="flex flex-col items-center justify-center">
                  <Flame className="w-3.5 h-3.5 text-white animate-pulse" />
                  <span className="text-[10px] font-extrabold mt-0.5">{dayNumber}</span>
                </div>
              ) : (
                <div className="flex flex-col items-center justify-center">
                  <span className="text-[11px] font-semibold text-[var(--color-charcoal-subtle)]">{dayNumber}</span>
                  {isMilestone && <Trophy className="w-3 h-3 text-[var(--color-amber)] mt-0.5" />}
                </div>
              )}

              {/* Milestone Indicator Badge */}
              {isMilestone && !isCompleted && !isCurrent && (
                <span className="absolute -top-1 -right-1 w-3.5 h-3.5 rounded-full bg-[var(--color-amber)] text-white text-[9px] flex items-center justify-center font-bold">
                  ★
                </span>
              )}
            </motion.button>
          )
        })}
      </div>

      {/* Legend & Navigation Helper */}
      <div className="flex items-center justify-between text-micro text-[var(--color-soft-gray-500)] px-1">
        <div className="flex items-center gap-1.5">
          <span className="w-2.5 h-2.5 rounded-full bg-[var(--color-emerald)]" />
          <span>Completed</span>
        </div>
        <div className="flex items-center gap-1.5">
          <span className="w-2.5 h-2.5 rounded-full bg-[var(--color-primary)] ring-2 ring-[var(--color-primary)]/30" />
          <span className="font-bold text-[var(--color-primary)]">Current Day ({currentDay})</span>
        </div>
        <div className="flex items-center gap-1.5">
          <span className="w-2.5 h-2.5 rounded-full bg-white border border-[var(--color-soft-gray-300)]" />
          <span>Locked</span>
        </div>
      </div>
    </div>
  )
}

// ---------------------------------------------------------------------------
// AI Coach Card Component
// ---------------------------------------------------------------------------

interface AICoachCardProps {
  student: StudentProfile
  studentMode: StudentMode
}

function AICoachCard({ student, studentMode }: AICoachCardProps) {
  const [adviceIndex, setAdviceIndex] = useState(0)
  const [isRefreshing, setIsRefreshing] = useState(false)

  // Dynamic AI encouragement based on streak, completed tasks, and achievements
  const encouragementBank = {
    active: [
      {
        message: `Outstanding velocity, ${student.name.split(' ')[0]}! You're holding a ${student.currentStreak}-day streak with ${student.completedDays} tasks completed. Your recent achievement proves you're operating at a senior engineering bar.`,
        tip: 'Focus area: Master custom hook memoization & performance in Sprint #24.',
      },
      {
        message: `Ranked #${student.rank} out of ${student.totalChallengers.toLocaleString()} developers! Your consistency score is in the top 1% of the platform.`,
        tip: 'Career tip: Commit today\'s sprint code to GitHub to keep your contribution green graph active.',
      },
    ],
    missed: [
      {
        message: `Don't sweat yesterday's gap, ${student.name.split(' ')[0]}! You've already completed ${student.completedDays} sprints. Tech leaders aren't perfect — they just restart immediately after a bump.`,
        tip: 'Recommended action: Complete yesterday\'s 20-min Sprint #10 or deploy 1 Streak Shield.',
      },
      {
        message: `You still have ${student.shields} Streak Shield(s) available! Protecting your streak record keeps your daily habit loop intact.`,
        tip: 'Pro tip: Set a daily 20-minute timer at 9 AM to lock in your coding schedule.',
      },
    ],
    new: [
      {
        message: `Welcome to your 60-day transformation! The first step is always the hardest. Complete Sprint #1 today to unlock your 7-Day Flame achievement.`,
        tip: 'First Milestone: Aim for a 3-day streak to establish your daily habit.',
      },
      {
        message: `Every senior engineer started at Day 1. By spending 20 minutes a day, you will build 5 production-grade applications over the next 60 days.`,
        tip: 'Pro tip: Focus on understanding the core design tokens before writing complex state.',
      },
    ],
  }

  const currentAdvices = encouragementBank[studentMode]
  const activeAdvice = currentAdvices[adviceIndex % currentAdvices.length]

  const handleRefresh = () => {
    setIsRefreshing(true)
    setTimeout(() => {
      setAdviceIndex((prev) => prev + 1)
      setIsRefreshing(false)
    }, 250)
  }

  return (
    <motion.section
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="p-4 rounded-2xl bg-gradient-to-br from-[#1E2028] via-[#2A2D38] to-[#121316] text-white shadow-[var(--shadow-float)] border border-white/10 space-y-3 relative overflow-hidden"
    >
      {/* Background AI Ambient Glow */}
      <div className="absolute -top-10 -right-10 w-28 h-28 bg-[var(--color-primary)]/20 rounded-full blur-2xl pointer-events-none" />

      {/* Header Badge */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-lg bg-[var(--color-primary)]/20 border border-[var(--color-primary)]/30 flex items-center justify-center text-[var(--color-primary)]">
            <Bot className="w-4 h-4 animate-pulse" />
          </div>
          <span className="text-micro font-extrabold uppercase tracking-wider text-[var(--color-primary)] bg-[var(--color-primary-subtle)]/10 px-2.5 py-0.5 rounded-full border border-[var(--color-primary)]/30">
            ✨ AI COACH INSIGHT
          </span>
        </div>

        <button
          onClick={handleRefresh}
          title="Refresh AI encouragement"
          className="p-1.5 rounded-lg bg-white/5 hover:bg-white/10 text-white/70 hover:text-white transition-colors cursor-pointer"
        >
          <RefreshCw className={`w-3.5 h-3.5 ${isRefreshing ? 'animate-spin' : ''}`} />
        </button>
      </div>

      {/* Encouragement Body */}
      <div className="space-y-2">
        <p className="text-caption text-white/90 leading-relaxed font-medium">
          "{activeAdvice.message}"
        </p>
        <div className="p-2.5 rounded-xl bg-white/5 border border-white/10 flex items-start gap-2 text-micro text-white/80">
          <Sparkles className="w-3.5 h-3.5 text-[var(--color-primary)] shrink-0 mt-0.5" />
          <span className="font-semibold text-[var(--color-primary-subtle)]">{activeAdvice.tip}</span>
        </div>
      </div>
    </motion.section>
  )
}

// ---------------------------------------------------------------------------
// Career Readiness Card Component
// ---------------------------------------------------------------------------

interface CareerReadinessCardProps {
  studentMode: StudentMode
}

function CareerReadinessCard({ studentMode }: CareerReadinessCardProps) {
  const readinessData = {
    active: {
      score: 88,
      githubConsistency: '96% (Active 14-day streak)',
      linkedinActivity: 'High (2 posts shared, profile synced)',
      recruiterVisibility: 'Top 5% (12 views this week)',
      improvements: [
        'Complete Sprint #24 to deploy App #3 (Custom Hooks)',
        'Pin your ABtalks 60-day repository to GitHub profile',
        'Share Day 12 completion post for +15% recruiter reach',
      ],
    },
    missed: {
      score: 62,
      githubConsistency: '45% (Streak frozen, 1 day gap)',
      linkedinActivity: 'Moderate (1 post shared)',
      recruiterVisibility: 'Top 25% (4 views this week)',
      improvements: [
        'Complete Day 10 Recovery Sprint to restore 96% score',
        'Sync LinkedIn account to increase recruiter reach',
        'Submit GitHub repository PR for Day 10',
      ],
    },
    new: {
      score: 15,
      githubConsistency: '0% (Needs initial commit)',
      linkedinActivity: 'Not Connected',
      recruiterVisibility: 'Standard (Setup required)',
      improvements: [
        'Complete Sprint #1 to earn your first 15% readiness score',
        'Connect GitHub account to track contribution graph',
        'Connect LinkedIn account for recruiter discovery',
      ],
    },
  }

  const data = readinessData[studentMode]

  return (
    <section className="p-4 rounded-2xl bg-[var(--color-surface)] border border-[var(--color-soft-gray-200)] shadow-[var(--shadow-subtle)] space-y-4">
      {/* Header & Score */}
      <div className="flex items-center justify-between">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-micro font-bold tracking-wider text-[var(--color-emerald-text)] bg-[var(--color-emerald-subtle)] px-2.5 py-0.5 rounded-full border border-[var(--color-emerald-text)]/20">
              CAREER READINESS
            </span>
          </div>
          <h2 className="text-heading-sm font-bold text-[var(--color-charcoal)] mt-1">
            Recruiter Preparedness Index
          </h2>
        </div>
        <div className="text-right">
          <span className="text-heading-lg font-extrabold text-[var(--color-emerald-text)]">
            {data.score}
            <span className="text-caption font-semibold text-[var(--color-soft-gray-500)]">/100</span>
          </span>
        </div>
      </div>

      {/* Progress Bar */}
      <div className="w-full bg-[var(--color-soft-gray-100)] rounded-full h-2 overflow-hidden">
        <div
          className="bg-[var(--color-emerald)] h-2 rounded-full transition-all duration-500"
          style={{ width: `${data.score}%` }}
        />
      </div>

      {/* Readiness Metrics Grid */}
      <div className="grid grid-cols-2 gap-2.5 pt-1">
        <div className="p-3 rounded-xl bg-[var(--color-soft-gray-50)] border border-[var(--color-soft-gray-200)] space-y-1">
          <span className="text-micro font-semibold text-[var(--color-soft-gray-500)] uppercase">
            GitHub Consistency
          </span>
          <p className="text-caption font-bold text-[var(--color-charcoal)] truncate">{data.githubConsistency}</p>
        </div>

        <div className="p-3 rounded-xl bg-[var(--color-soft-gray-50)] border border-[var(--color-soft-gray-200)] space-y-1">
          <span className="text-micro font-semibold text-[var(--color-soft-gray-500)] uppercase">
            LinkedIn Activity
          </span>
          <p className="text-caption font-bold text-[var(--color-charcoal)] truncate">{data.linkedinActivity}</p>
        </div>

        <div className="p-3 rounded-xl bg-[var(--color-soft-gray-50)] border border-[var(--color-soft-gray-200)] space-y-1 col-span-2">
          <div className="flex items-center justify-between">
            <span className="text-micro font-semibold text-[var(--color-soft-gray-500)] uppercase">
              Recruiter Visibility
            </span>
            <span className="text-micro font-bold text-[var(--color-primary)]">{data.recruiterVisibility}</span>
          </div>
          <p className="text-caption text-[var(--color-charcoal-subtle)]">
            Based on active streak, code quality, and LinkedIn shares.
          </p>
        </div>
      </div>

      {/* Suggested Improvements */}
      <div className="pt-2 border-t border-[var(--color-soft-gray-100)] space-y-2">
        <span className="text-micro font-bold uppercase tracking-wider text-[var(--color-primary)]">
          Suggested Actionable Improvements
        </span>
        <div className="space-y-1.5">
          {data.improvements.map((item, idx) => (
            <div key={idx} className="flex items-start gap-2 text-caption text-[var(--color-charcoal-muted)]">
              <span className="text-[var(--color-primary)] font-bold text-caption mt-0.5">•</span>
              <span className="flex-1 leading-snug">{item}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

// ---------------------------------------------------------------------------
// Main Component
// ---------------------------------------------------------------------------

export default function DashboardPage() {
  const navigate = useNavigate()
  const { persona, setPersona, profile } = useUser()
  const [studentMode, setStudentMode] = useState<StudentMode>(persona)
  const [shieldUsed, setShieldUsed] = useState(false)

  useEffect(() => {
    setStudentMode(persona)
  }, [persona])

  const handleModeChange = (mode: StudentMode) => {
    setStudentMode(mode)
    setPersona(mode)
    setShieldUsed(false)
  }

  const baseStudent = MOCK_DATA[studentMode]
  const student = {
    ...baseStudent,
    name: studentMode === 'new' && profile.name ? profile.name : baseStudent.name,
    role: studentMode === 'new' && profile.track ? profile.track : baseStudent.role,
    githubUsername: profile.githubUsername || baseStudent.githubUsername,
  }

  const completionPercent = Math.round((student.completedDays / student.totalDays) * 100)

  const handleUseShield = () => {
    setShieldUsed(true)
  }

  const handleStartTodayTask = () => {
    navigate(`/day/${student.todayTask.dayNumber}`)
  }

  return (
    <div className="flex flex-col min-h-full bg-[var(--color-warm-white)] text-[var(--color-charcoal)] pb-24 space-y-5 px-4 py-5">
      
      {/* -------------------------------------------------------------------
       * DEMO MODE SWITCHER (For Testing All States)
       * ------------------------------------------------------------------- */}
      <div className="p-2.5 rounded-xl bg-[var(--color-surface)] border border-[var(--color-soft-gray-200)] shadow-xs flex items-center justify-between">
        <span className="text-micro font-bold text-[var(--color-soft-gray-500)] uppercase">View State:</span>
        <div className="flex gap-1">
          {(['active', 'missed', 'new'] as StudentMode[]).map((mode) => (
            <button
              key={mode}
              onClick={() => handleModeChange(mode)}
              className={`px-2.5 py-1 rounded-lg text-caption font-semibold capitalize transition-colors cursor-pointer ${
                studentMode === mode
                  ? 'bg-[var(--color-primary)] text-white shadow-xs'
                  : 'bg-[var(--color-soft-gray-100)] text-[var(--color-charcoal-subtle)] hover:bg-[var(--color-soft-gray-200)]'
              }`}
            >
              {mode}
            </button>
          ))}
        </div>
      </div>

      {/* -------------------------------------------------------------------
       * GREETING & PROFILE CARD
       * ------------------------------------------------------------------- */}
      <motion.section
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="p-4 rounded-2xl bg-[var(--color-surface)] border border-[var(--color-soft-gray-200)] shadow-[var(--shadow-card)] space-y-4"
      >
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            {student.avatar ? (
              <img
                src={student.avatar}
                alt={student.name}
                className="w-12 h-12 rounded-full object-cover border-2 border-[var(--color-primary-subtle)]"
              />
            ) : (
              <div className="w-12 h-12 rounded-full bg-[var(--color-soft-gray-100)] flex items-center justify-center border-2 border-[var(--color-soft-gray-200)]">
                <User className="w-6 h-6 text-[var(--color-soft-gray-400)]" />
              </div>
            )}
            <div>
              <h1 className="text-heading-md font-bold text-[var(--color-charcoal)] leading-tight">
                {studentMode === 'new' ? 'Welcome, Challenger! 👋' : `Welcome back, ${student.name.split(' ')[0]}! 👋`}
              </h1>
              <p className="text-caption text-[var(--color-soft-gray-500)]">{student.role}</p>
            </div>
          </div>
          <div className="text-right">
            <span className="text-micro font-bold text-[var(--color-primary)] bg-[var(--color-primary-subtle)] px-2.5 py-1 rounded-full border border-[var(--color-primary-border)]">
              Rank #{student.rank}
            </span>
          </div>
        </div>

        {/* Social Status Row */}
        <div className="grid grid-cols-2 gap-2 pt-2 border-t border-[var(--color-soft-gray-100)]">
          <div className="flex items-center gap-2 px-2.5 py-1.5 rounded-xl bg-[var(--color-soft-gray-50)] border border-[var(--color-soft-gray-200)]">
            <GithubIcon className="w-4 h-4 text-[var(--color-charcoal)]" />
            <span className="text-caption truncate font-medium">
              {student.githubConnected ? `@${student.githubUsername}` : 'Connect GitHub'}
            </span>
            {student.githubConnected && <CheckCircle2 className="w-3.5 h-3.5 text-[var(--color-emerald)] shrink-0 ml-auto" />}
          </div>

          <div className="flex items-center gap-2 px-2.5 py-1.5 rounded-xl bg-[var(--color-soft-gray-50)] border border-[var(--color-soft-gray-200)]">
            <LinkedinIcon className="w-4 h-4 text-[var(--color-blue-text)]" />
            <span className="text-caption truncate font-medium">
              {student.linkedinConnected ? 'In Sync' : 'Connect LinkedIn'}
            </span>
            {student.linkedinConnected && <CheckCircle2 className="w-3.5 h-3.5 text-[var(--color-emerald)] shrink-0 ml-auto" />}
          </div>
        </div>
      </motion.section>

      {/* -------------------------------------------------------------------
       * RECOVERY MISSION CARD (When student misses a day)
       * ------------------------------------------------------------------- */}
      {studentMode === 'missed' && !shieldUsed && (
        <motion.div
          initial={{ scale: 0.95, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="p-4 rounded-2xl bg-gradient-to-br from-[var(--color-amber-subtle)] via-[var(--color-amber-subtle)] to-[var(--color-primary-subtle)] border-2 border-[var(--color-amber)] text-[var(--color-charcoal)] space-y-3 shadow-[var(--shadow-card)] relative overflow-hidden"
        >
          {/* Header Tag */}
          <div className="flex items-center justify-between">
            <span className="text-micro font-extrabold uppercase tracking-wider text-[var(--color-amber-text)] bg-[var(--color-amber-subtle)] px-2.5 py-0.5 rounded-full border border-[var(--color-amber)]/30 flex items-center gap-1">
              <Zap className="w-3.5 h-3.5 fill-current text-[var(--color-amber)]" />
              RECOVERY MISSION ACTIVE
            </span>
            <span className="text-caption font-bold text-[var(--color-amber-text)]">Day 10 Missed</span>
          </div>

          <div>
            <h2 className="text-heading-md font-extrabold text-[var(--color-charcoal)] flex items-center gap-2">
              <span>Operation: Rescue Your Streak 🚀</span>
            </h2>
            <p className="text-caption text-[var(--color-charcoal-muted)] mt-1 leading-relaxed">
              Every senior developer encounters setbacks. What separates top performers is how fast they bounce back. Don't let one missed day stop your momentum!
            </p>
          </div>

          {/* Recovery Options */}
          <div className="space-y-2 pt-1 border-t border-[var(--color-amber)]/20">
            <p className="text-micro font-bold uppercase text-[var(--color-soft-gray-500)]">Choose Recovery Path:</p>

            <button
              onClick={() => navigate('/day/10')}
              className="w-full p-3 rounded-xl bg-[var(--color-surface)] border border-[var(--color-amber)] hover:border-[var(--color-primary)] text-left flex items-center justify-between shadow-xs transition-colors cursor-pointer group"
            >
              <div>
                <p className="text-caption font-bold text-[var(--color-charcoal)] group-hover:text-[var(--color-primary)]">
                  1. Catch Up on Day 10 Sprint (20 min)
                </p>
                <p className="text-micro text-[var(--color-soft-gray-500)]">Recover streak naturally & earn +100 XP</p>
              </div>
              <ArrowRight className="w-4 h-4 text-[var(--color-amber)] group-hover:text-[var(--color-primary)] shrink-0" />
            </button>

            <button
              onClick={handleUseShield}
              className="w-full p-3 rounded-xl bg-[var(--color-amber)] hover:bg-[var(--color-amber-text)] text-white text-left flex items-center justify-between shadow-xs transition-colors cursor-pointer"
            >
              <div>
                <p className="text-caption font-bold">2. Deploy 1 Streak Shield ({student.shields} left)</p>
                <p className="text-micro text-white/80">Instantly protect your 9-day streak record</p>
              </div>
              <Shield className="w-4 h-4 shrink-0" />
            </button>
          </div>
        </motion.div>
      )}

      {studentMode === 'missed' && shieldUsed && (
        <motion.div
          initial={{ opacity: 0, y: -5 }}
          animate={{ opacity: 1, y: 0 }}
          className="p-3.5 rounded-2xl bg-[var(--color-emerald-subtle)] border border-[var(--color-emerald-text)]/30 text-[var(--color-emerald-text)] flex items-center gap-3 shadow-xs"
        >
          <CheckCircle2 className="w-5 h-5 shrink-0" />
          <div className="text-caption">
            <p className="font-bold">Streak Shield Deployed Successfully! 🎉</p>
            <p className="text-micro opacity-90">Your 10-day streak is protected. Ready for today's sprint!</p>
          </div>
        </motion.div>
      )}

      {/* Streak Stat Row */}
      <section className="grid grid-cols-3 gap-2.5">
        <div className="p-3 rounded-2xl bg-[var(--color-surface)] border border-[var(--color-soft-gray-200)] shadow-[var(--shadow-subtle)] text-center">
          <div className="flex items-center justify-center gap-1 text-[var(--color-primary)] mb-1">
            <Flame className="w-4 h-4" />
            <span className="text-micro font-bold text-[var(--color-soft-gray-500)] uppercase">Streak</span>
          </div>
          <p className="text-heading-md font-extrabold text-[var(--color-charcoal)]">
            {shieldUsed ? 10 : student.currentStreak} Days
          </p>
        </div>

        <div className="p-3 rounded-2xl bg-[var(--color-surface)] border border-[var(--color-soft-gray-200)] shadow-[var(--shadow-subtle)] text-center">
          <div className="flex items-center justify-center gap-1 text-[var(--color-blue)] mb-1">
            <Shield className="w-4 h-4" />
            <span className="text-micro font-bold text-[var(--color-soft-gray-500)] uppercase">Shields</span>
          </div>
          <p className="text-heading-md font-extrabold text-[var(--color-charcoal)]">
            {shieldUsed ? student.shields - 1 : student.shields} Left
          </p>
        </div>

        <div className="p-3 rounded-2xl bg-[var(--color-surface)] border border-[var(--color-soft-gray-200)] shadow-[var(--shadow-subtle)] text-center">
          <div className="flex items-center justify-center gap-1 text-[var(--color-amber)] mb-1">
            <Zap className="w-4 h-4" />
            <span className="text-micro font-bold text-[var(--color-soft-gray-500)] uppercase">XP</span>
          </div>
          <p className="text-heading-md font-extrabold text-[var(--color-charcoal)]">{student.xp}</p>
        </div>
      </section>

      {/* -------------------------------------------------------------------
       * AI COACH CARD
       * ------------------------------------------------------------------- */}
      <AICoachCard student={student} studentMode={studentMode} />

      {/* -------------------------------------------------------------------
       * TODAY'S TASK CARD
       * ------------------------------------------------------------------- */}
      <motion.section
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="p-4 rounded-2xl bg-[#1C1F27] dark:bg-[#1C1F27] text-white shadow-[var(--shadow-float)] space-y-3 border border-[var(--color-charcoal-muted)]/40"
      >
        <div className="flex items-center justify-between">
          <span className="text-micro font-bold tracking-wider text-[var(--color-primary)] uppercase bg-[var(--color-primary-subtle)]/10 px-2.5 py-0.5 rounded-full border border-[var(--color-primary)]/20">
            TODAY'S TASK • DAY {student.todayTask.dayNumber}
          </span>
          <div className="flex items-center gap-1 text-white/70 text-caption">
            <Clock className="w-3.5 h-3.5" />
            <span>{student.todayTask.estTime}</span>
          </div>
        </div>

        <div>
          <h2 className="text-heading-md font-bold text-white leading-snug">{student.todayTask.title}</h2>
          <p className="text-caption text-white/70 mt-0.5">{student.todayTask.category}</p>
        </div>

        <button
          onClick={handleStartTodayTask}
          className="w-full py-3 px-4 rounded-xl bg-[var(--color-primary)] hover:bg-[var(--color-primary-hover)] text-white font-bold text-body-base flex items-center justify-center gap-2 shadow-[var(--shadow-primary-glow)] transition-colors cursor-pointer"
        >
          <span>Continue Sprint #{student.todayTask.dayNumber}</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </motion.section>

      {/* -------------------------------------------------------------------
       * 60-DAY LEARNING JOURNEY SECTION (Replaces Simple Progress Bar)
       * ------------------------------------------------------------------- */}
      <section className="p-4 rounded-2xl bg-[var(--color-surface)] border border-[var(--color-soft-gray-200)] shadow-[var(--shadow-subtle)] space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-heading-sm font-bold text-[var(--color-charcoal)]">60-Day Learning Journey</h2>
            <p className="text-caption text-[var(--color-soft-gray-500)]">Track your daily streak & sprint milestones</p>
          </div>
          <span className="text-heading-sm font-extrabold text-[var(--color-primary)]">{completionPercent}%</span>
        </div>

        {/* Interactive 60-Day Circle Journey */}
        <LearningJourney
          completedDays={student.completedDays}
          currentDay={student.todayTask.dayNumber}
          totalDays={student.totalDays}
        />
      </section>

      {/* -------------------------------------------------------------------
       * CAREER READINESS CARD
       * ------------------------------------------------------------------- */}
      <CareerReadinessCard studentMode={studentMode} />

      {/* -------------------------------------------------------------------
       * ACHIEVEMENTS BADGES
       * ------------------------------------------------------------------- */}
      <section className="space-y-2.5">
        <div className="flex items-center justify-between">
          <h2 className="text-heading-sm font-bold text-[var(--color-charcoal)]">Achievements</h2>
          <span className="text-caption text-[var(--color-soft-gray-500)]">
            {student.achievements.filter((a) => a.unlocked).length} / {student.achievements.length} Unlocked
          </span>
        </div>

        <div className="flex gap-2.5 overflow-x-auto pb-1 scrollbar-none">
          {student.achievements.map((badge) => (
            <div
              key={badge.id}
              className={`p-3 rounded-2xl min-w-[105px] border flex flex-col items-center text-center space-y-1.5 ${
                badge.unlocked
                  ? 'bg-[var(--color-surface)] border-[var(--color-primary-border)] shadow-xs'
                  : 'bg-[var(--color-soft-gray-50)] border-[var(--color-soft-gray-200)] opacity-50 grayscale'
              }`}
            >
              <span className="text-2xl">{badge.icon}</span>
              <span className="text-caption font-bold text-[var(--color-charcoal)] leading-tight">{badge.title}</span>
              <span className="text-micro text-[var(--color-soft-gray-500)]">
                {badge.unlocked ? badge.date || 'Unlocked' : 'Locked'}
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* -------------------------------------------------------------------
       * RECENT ACTIVITY STREAM
       * ------------------------------------------------------------------- */}
      <section className="p-4 rounded-2xl bg-[var(--color-surface)] border border-[var(--color-soft-gray-200)] shadow-[var(--shadow-subtle)] space-y-3">
        <h2 className="text-heading-sm font-bold text-[var(--color-charcoal)]">Recent Activity</h2>
        {student.recentActivity.length > 0 ? (
          <div className="space-y-2.5">
            {student.recentActivity.map((act) => (
              <div key={act.id} className="flex items-start gap-3 text-caption">
                <div className="w-2 h-2 rounded-full bg-[var(--color-primary)] mt-1.5 shrink-0" />
                <div className="flex-1 min-w-0">
                  <p className="font-semibold text-[var(--color-charcoal)] truncate">{act.title}</p>
                  <p className="text-micro text-[var(--color-soft-gray-400)]">{act.time}</p>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <EmptyState
            variant="rocket"
            badge="READY TO LAUNCH"
            title="No Activity Logged Yet"
            description="Complete Sprint #1 to record your first daily accomplishment and start your contribution stream!"
            actionLabel="Start Sprint #1"
            onAction={handleStartTodayTask}
          />
        )}
      </section>

      {/* -------------------------------------------------------------------
       * DAILY MOTIVATION CARD
       * ------------------------------------------------------------------- */}
      <section className="p-4 rounded-2xl bg-[var(--color-primary-subtle)] border border-[var(--color-primary-border)] flex items-start gap-3">
        <Sparkles className="w-5 h-5 text-[var(--color-primary)] shrink-0 mt-0.5" />
        <div>
          <h3 className="text-caption font-bold text-[var(--color-primary-hover)] uppercase tracking-wider">
            DAILY MOTIVATION
          </h3>
          <p className="text-caption italic text-[var(--color-charcoal-muted)] mt-0.5 leading-relaxed">
            "Consistency isn't about perfection. It's about showing up every single day."
          </p>
        </div>
      </section>

    </div>
  )
}
