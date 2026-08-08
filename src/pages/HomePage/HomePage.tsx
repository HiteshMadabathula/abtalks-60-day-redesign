import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import {
  Flame,
  Zap,
  Trophy,
  Users,
  ChevronDown,
  Star,
  ArrowRight,
  Sparkles,
  ShieldCheck,
  Code2,
  Target,
  Rocket,
  Clock,
  Layers,
} from 'lucide-react'

// ---------------------------------------------------------------------------
// Mock Data
// ---------------------------------------------------------------------------

const STATS = [
  { label: 'Completion Rate', value: '94%', sub: 'Highest in the industry', icon: Target },
  { label: 'Active Developers', value: '14.2k+', sub: 'Global community', icon: Users },
  { label: 'Avg. Salary Offer', value: '$115k', sub: 'For program grads', icon: Trophy },
  { label: 'Guided Sprint', value: '60 Days', sub: '20 mins a day', icon: Clock },
]

const HOW_IT_WORKS = [
  {
    step: '01',
    title: 'Daily Micro-Challenges',
    desc: 'Receive bite-sized, real-world coding prompts tailored for senior engineering standards.',
    icon: Code2,
    badge: 'Daily',
  },
  {
    step: '02',
    title: 'Protect Your Streak',
    desc: 'Gamified habit building with streak shields, XP milestones, and daily accountability.',
    icon: Flame,
    badge: 'Habit',
  },
  {
    step: '03',
    title: 'Ship Portfolio Apps',
    desc: 'Graduate with 5 production-grade React & TypeScript applications ready for tech demos.',
    icon: Rocket,
    badge: 'Career',
  },
]

const BENEFITS = [
  {
    title: 'Production Architecture',
    desc: 'Master Vite, React 19, TypeScript, and Tailwind CSS v4 using senior design patterns.',
    icon: Layers,
    color: 'emerald',
  },
  {
    title: 'Gamified Accountability',
    desc: 'Never code alone. Join daily leaderboards, earn achievement badges, and keep momentum.',
    icon: Zap,
    color: 'amber',
  },
  {
    title: 'Resume-Worthy Projects',
    desc: 'Ditch basic counter apps. Build complex stateful systems, custom design tokens, and APIs.',
    icon: Sparkles,
    color: 'blue',
  },
  {
    title: 'Senior Code Reviews',
    desc: 'Get structured feedback on code quality, performance optimizations, and accessibility.',
    icon: ShieldCheck,
    color: 'primary',
  },
]

const TESTIMONIALS = [
  {
    name: 'Alex Chen',
    role: 'Frontend Engineer @ Stripe',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
    quote: 'The 60-day sprint broke my tutorial hell cycle. Building daily habit loops changed everything for my career.',
    rating: 5,
  },
  {
    name: 'Sophia Martinez',
    role: 'UI Designer & Dev @ Linear',
    avatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=150&auto=format&fit=crop&q=80',
    quote: 'Extremely polished design system and clear daily focus. I landed 3 interviews within 2 weeks of finishing!',
    rating: 5,
  },
  {
    name: 'Marcus Vance',
    role: 'Fullstack Dev @ Vercel',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80',
    quote: 'Bite-sized 20 min exercises fit right into my busy workday. Highly recommend for any serious developer.',
    rating: 5,
  },
]

const FAQS = [
  {
    q: 'How much time do I need each day?',
    a: 'Each daily sprint is designed to take 20–30 minutes of focused coding, making it easy to fit into work or study routines.',
  },
  {
    q: 'Is this program suitable for beginners?',
    a: 'We recommend basic familiarity with JavaScript or React. The curriculum scales naturally from fundamentals to senior patterns.',
  },
  {
    q: 'What happens if I miss a daily sprint?',
    a: 'You earn Streak Shield tokens as you progress. You can use a shield to freeze your streak without losing momentum.',
  },
  {
    q: 'Do I get lifetime access to the materials?',
    a: 'Yes! Once enrolled, you retain permanent access to all 60 days of challenges, starter setups, and solutions.',
  },
]

// ---------------------------------------------------------------------------
// Main Component
// ---------------------------------------------------------------------------

export default function HomePage() {
  const navigate = useNavigate()
  const [openFaq, setOpenFaq] = useState<number | null>(0)

  const toggleFaq = (index: number) => {
    setOpenFaq(openFaq === index ? null : index)
  }

  const handleStartChallenge = () => {
    navigate('/day/1')
  }

  return (
    <div className="flex flex-col min-h-full bg-[var(--color-warm-white)] text-[var(--color-charcoal)] pb-24 space-y-10 px-4 py-6">
      
      {/* -------------------------------------------------------------------
       * HERO SECTION
       * ------------------------------------------------------------------- */}
      <motion.section
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
        className="flex flex-col items-center text-center pt-2 space-y-5"
      >
        {/* Badge */}
        <motion.div
          whileHover={{ scale: 1.03 }}
          className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[var(--color-primary-subtle)] border border-[var(--color-primary-border)] shadow-xs"
        >
          <Flame className="w-4 h-4 text-[var(--color-primary)] animate-pulse" />
          <span className="text-caption font-semibold text-[var(--color-primary-hover)]">
            60-Day Frontend Mastery Sprint
          </span>
        </motion.div>

        {/* Headline */}
        <h1 className="text-display font-extrabold tracking-tight text-[var(--color-charcoal)] leading-tight">
          Master Modern <br />
          <span className="text-[var(--color-primary)] bg-gradient-to-r from-[#FF7A00] to-[#FF9E42] bg-clip-text text-transparent">
            Frontend Engineering.
          </span>
        </h1>

        {/* Subheading */}
        <p className="text-body-base text-[var(--color-charcoal-subtle)] max-w-[340px] leading-relaxed">
          Build 5 production-grade React apps, protect your daily streak, and level up your career in 20 minutes a day.
        </p>

        {/* Hero CTA Button */}
        <motion.button
          whileTap={{ scale: 0.96 }}
          onClick={handleStartChallenge}
          className="w-full max-w-[350px] py-4 px-6 rounded-2xl bg-[var(--color-primary)] text-white font-bold text-body-lg shadow-[var(--shadow-primary-glow)] flex items-center justify-center gap-3 transition-colors hover:bg-[var(--color-primary-hover)] active:bg-[var(--color-primary-active)] cursor-pointer"
        >
          <span>Start 60-Day Challenge</span>
          <ArrowRight className="w-5 h-5" />
        </motion.button>

        {/* Social Proof */}
        <div className="flex items-center gap-3 pt-2">
          <div className="flex -space-x-2">
            {TESTIMONIALS.map((t, idx) => (
              <img
                key={idx}
                src={t.avatar}
                alt={t.name}
                className="w-7 h-7 rounded-full border-2 border-white object-cover"
              />
            ))}
          </div>
          <div className="text-left">
            <div className="flex items-center gap-1">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-3.5 h-3.5 fill-[var(--color-amber)] text-[var(--color-amber)]" />
              ))}
              <span className="text-caption font-bold ml-1">4.9/5</span>
            </div>
            <p className="text-micro text-[var(--color-soft-gray-500)]">Joined by 14,200+ developers</p>
          </div>
        </div>
      </motion.section>

      {/* -------------------------------------------------------------------
       * STATS SECTION
       * ------------------------------------------------------------------- */}
      <section className="grid grid-cols-2 gap-3">
        {STATS.map((stat, idx) => {
          const IconComponent = stat.icon
          return (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.08 }}
              className="p-4 rounded-2xl bg-[var(--color-surface)] border border-[var(--color-soft-gray-200)] shadow-[var(--shadow-card)] flex flex-col justify-between"
            >
              <div className="flex items-center justify-between mb-2">
                <span className="text-micro text-[var(--color-soft-gray-500)] font-semibold">{stat.label}</span>
                <IconComponent className="w-4 h-4 text-[var(--color-primary)]" />
              </div>
              <div>
                <p className="text-heading-xl font-extrabold text-[var(--color-charcoal)]">{stat.value}</p>
                <p className="text-caption text-[var(--color-soft-gray-500)] text-[11px] mt-0.5">{stat.sub}</p>
              </div>
            </motion.div>
          )
        })}
      </section>

      {/* -------------------------------------------------------------------
       * HOW IT WORKS SECTION
       * ------------------------------------------------------------------- */}
      <section className="space-y-4">
        <div className="text-center space-y-1">
          <span className="text-micro tracking-widest text-[var(--color-primary)] font-bold">SIMPLE METHODOLOGY</span>
          <h2 className="text-heading-lg font-bold text-[var(--color-charcoal)]">How It Works in 3 Steps</h2>
        </div>

        <div className="space-y-3">
          {HOW_IT_WORKS.map((item, idx) => {
            const Icon = item.icon
            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, x: -10 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="p-4 rounded-2xl bg-[var(--color-surface)] border border-[var(--color-soft-gray-200)] shadow-[var(--shadow-subtle)] flex items-start gap-4"
              >
                <div className="w-10 h-10 rounded-xl bg-[var(--color-primary-subtle)] flex items-center justify-center shrink-0 text-[var(--color-primary)] font-bold">
                  <Icon className="w-5 h-5" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between">
                    <h3 className="text-heading-sm font-bold text-[var(--color-charcoal)]">{item.title}</h3>
                    <span className="text-micro font-bold text-[var(--color-soft-gray-400)]">STEP {item.step}</span>
                  </div>
                  <p className="text-body-base text-[var(--color-charcoal-subtle)] mt-1 leading-snug">{item.desc}</p>
                </div>
              </motion.div>
            )
          })}
        </div>
      </section>

      {/* -------------------------------------------------------------------
       * BENEFITS SECTION
       * ------------------------------------------------------------------- */}
      <section className="space-y-4">
        <div className="text-center space-y-1">
          <span className="text-micro tracking-widest text-[var(--color-primary)] font-bold">WHY CHOOSE US</span>
          <h2 className="text-heading-lg font-bold text-[var(--color-charcoal)]">Engineered For Rapid Growth</h2>
        </div>

        <div className="grid grid-cols-1 gap-3">
          {BENEFITS.map((benefit, idx) => {
            const Icon = benefit.icon
            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.08 }}
                className="p-4 rounded-2xl bg-[var(--color-surface)] border border-[var(--color-soft-gray-200)] shadow-[var(--shadow-subtle)] flex items-start gap-3.5"
              >
                <div className="w-9 h-9 rounded-lg bg-[var(--color-soft-gray-100)] flex items-center justify-center shrink-0 text-[var(--color-charcoal)]">
                  <Icon className="w-5 h-5 text-[var(--color-primary)]" />
                </div>
                <div>
                  <h3 className="text-heading-sm font-bold text-[var(--color-charcoal)]">{benefit.title}</h3>
                  <p className="text-body-base text-[var(--color-charcoal-subtle)] mt-1 leading-snug">{benefit.desc}</p>
                </div>
              </motion.div>
            )
          })}
        </div>
      </section>

      {/* -------------------------------------------------------------------
       * TESTIMONIALS SECTION
       * ------------------------------------------------------------------- */}
      <section className="space-y-4">
        <div className="text-center space-y-1">
          <span className="text-micro tracking-widest text-[var(--color-primary)] font-bold">COMMUNITY REVIEWS</span>
          <h2 className="text-heading-lg font-bold text-[var(--color-charcoal)]">Loved By Developers</h2>
        </div>

        <div className="space-y-3">
          {TESTIMONIALS.map((t, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="p-4 rounded-2xl bg-[var(--color-surface)] border border-[var(--color-soft-gray-200)] shadow-[var(--shadow-subtle)] space-y-3"
            >
              <div className="flex items-center gap-1 text-[var(--color-amber)]">
                {[...Array(t.rating)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-current" />
                ))}
              </div>
              <p className="text-body-base italic text-[var(--color-charcoal-muted)]">"{t.quote}"</p>
              <div className="flex items-center gap-3 pt-1 border-t border-[var(--color-soft-gray-100)]">
                <img src={t.avatar} alt={t.name} className="w-8 h-8 rounded-full object-cover" />
                <div>
                  <h4 className="text-caption font-bold text-[var(--color-charcoal)]">{t.name}</h4>
                  <p className="text-micro text-[var(--color-soft-gray-500)]">{t.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* -------------------------------------------------------------------
       * FAQ SECTION
       * ------------------------------------------------------------------- */}
      <section className="space-y-4">
        <div className="text-center space-y-1">
          <span className="text-micro tracking-widest text-[var(--color-primary)] font-bold">FREQUENTLY ASKED</span>
          <h2 className="text-heading-lg font-bold text-[var(--color-charcoal)]">Got Questions?</h2>
        </div>

        <div className="space-y-2">
          {FAQS.map((faq, idx) => {
            const isOpen = openFaq === idx
            return (
              <div
                key={idx}
                className="rounded-xl bg-[var(--color-surface)] border border-[var(--color-soft-gray-200)] overflow-hidden transition-colors"
              >
                <button
                  onClick={() => toggleFaq(idx)}
                  className="w-full p-4 flex items-center justify-between text-left font-semibold text-body-base text-[var(--color-charcoal)] cursor-pointer"
                >
                  <span>{faq.q}</span>
                  <ChevronDown
                    className={`w-4 h-4 text-[var(--color-soft-gray-500)] transition-transform duration-200 shrink-0 ml-2 ${
                      isOpen ? 'rotate-180 text-[var(--color-primary)]' : ''
                    }`}
                  />
                </button>
                <AnimatePresence>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.2 }}
                      className="px-4 pb-4 text-body-base text-[var(--color-charcoal-subtle)] border-t border-[var(--color-soft-gray-100)] pt-2 leading-relaxed"
                    >
                      {faq.a}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            )
          })}
        </div>
      </section>

      {/* -------------------------------------------------------------------
       * STICKY BOTTOM CTA BAR
       * ------------------------------------------------------------------- */}
      <motion.div
        initial={{ y: 50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.3, duration: 0.4 }}
        className="fixed bottom-16 left-0 right-0 max-w-[390px] mx-auto px-4 z-40"
      >
        <div className="p-3 rounded-2xl bg-[var(--color-charcoal)] text-white shadow-[var(--shadow-float)] flex items-center justify-between border border-white/10 backdrop-blur-md">
          <div className="pl-1">
            <p className="text-caption font-bold text-white">Ready to start?</p>
            <p className="text-micro text-white/70">60 days to frontend mastery</p>
          </div>
          <button
            onClick={handleStartChallenge}
            className="py-2.5 px-4 rounded-xl bg-[var(--color-primary)] hover:bg-[var(--color-primary-hover)] text-white font-bold text-caption shadow-xs flex items-center gap-1.5 cursor-pointer transition-colors"
          >
            <span>Start Now</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </motion.div>

    </div>
  )
}
