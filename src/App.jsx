import React, { useEffect, useRef, useState } from 'react'
import { motion, useInView } from 'framer-motion'
import { Menu, X } from 'lucide-react'
import HeroSection from './components/HeroSection'
import ProblemSection from './components/ProblemSection'
import StatsBar from './components/StatsBar'
import DemoSection from './components/DemoSection'
import HowItWorksSection from './components/HowItWorksSection'
import RoiSection from './components/RoiSection'
import FeaturesSection from './components/FeaturesSection'
import ComparisonSection from './components/ComparisonSection'
import PricingSection from './components/PricingSection'
import SocialProofSection from './components/SocialProofSection'
import FAQSection from './components/FAQSection'
import FinalCtaSection from './components/FinalCtaSection'
import Footer from './components/Footer'

const sections = [
  { id: 'hero', label: 'Главная' },
  { id: 'demo', label: 'Демо' },
  { id: 'how-it-works', label: 'Как работает' },
  { id: 'roi', label: 'Экономика' },
  { id: 'pricing', label: 'Цены' },
  { id: 'faq', label: 'FAQ' },
]

function SectionWrapper({ id, children }) {
  const ref = useRef(null)
  const inView = useInView(ref, {
    amount: 0.2,
    once: false,
  })

  return (
    <section id={id} ref={ref} className="scroll-mt-24">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={inView ? { opacity: 1, y: 0 } : { opacity: 0.3, y: 40 }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
      >
        {children}
      </motion.div>
    </section>
  )
}

function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  useEffect(() => {
    document.documentElement.classList.add('dark')
  }, [])

  const handleScrollTo = (id) => {
    const el = document.getElementById(id)
    if (!el) return

    el.scrollIntoView({ behavior: 'smooth', block: 'start' })
    setIsMenuOpen(false)
  }

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 scroll-smooth">
      <div className="fixed inset-0 -z-10 gradient-bg opacity-70" />
      <header className="sticky top-0 z-40 border-b border-white/5 bg-slate-950/70 backdrop-blur-xl">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 md:px-6">
          <div
            className="flex cursor-pointer items-center gap-2"
            onClick={() => handleScrollTo('hero')}
          >
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-accent-blue to-accent-green text-lg font-semibold shadow-soft">
              UQ
            </div>
            <div className="flex flex-col leading-tight">
              <span className="text-sm font-semibold tracking-wide">
                UQsoft
              </span>
              <span className="text-xs text-slate-400">
                AI-база знаний в Telegram
              </span>
            </div>
          </div>

          <nav className="hidden items-center gap-6 text-sm text-slate-300 md:flex">
            {sections.map((s) => (
              <button
                key={s.id}
                onClick={() => handleScrollTo(s.id)}
                className="rounded-full px-3 py-1 text-xs font-medium text-slate-300 transition hover:bg-white/5 hover:text-white"
              >
                {s.label}
              </button>
            ))}
          </nav>

          <div className="hidden items-center gap-3 md:flex">
            <a
              href="https://t.me/uqsoft_bot"
              target="_blank"
              rel="noreferrer"
              className="rounded-full border border-accent-blue/40 bg-accent-blue px-4 py-1.5 text-xs font-semibold text-white shadow-soft transition hover:border-accent-blue hover:bg-accent-blue/90"
            >
              Открыть бота
            </a>
          </div>

          <button
            onClick={() => setIsMenuOpen((v) => !v)}
            className="inline-flex items-center justify-center rounded-full border border-white/10 bg-slate-900/60 p-2 text-slate-200 md:hidden"
            aria-label="Открыть меню"
          >
            {isMenuOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>

        {isMenuOpen && (
          <div className="border-t border-white/5 bg-slate-950/95 pb-4 md:hidden">
            <div className="mx-auto flex max-w-6xl flex-col gap-1 px-4 pt-2 text-sm">
              {sections.map((s) => (
                <button
                  key={s.id}
                  onClick={() => handleScrollTo(s.id)}
                  className="w-full rounded-lg px-3 py-2 text-left text-slate-200 hover:bg-white/5"
                >
                  {s.label}
                </button>
              ))}
              <a
                href="https://t.me/uqsoft_bot"
                target="_blank"
                rel="noreferrer"
                className="mt-2 inline-flex items-center justify-center rounded-lg bg-accent-blue px-4 py-2 text-xs font-semibold text-white shadow-soft"
              >
                Открыть UQsoft в Telegram
              </a>
            </div>
          </div>
        )}
      </header>

      <main className="mx-auto max-w-6xl px-4 pb-16 pt-10 md:px-6 md:pt-16">
        <SectionWrapper id="hero">
          <HeroSection onScrollToDemo={() => handleScrollTo('demo')} />
        </SectionWrapper>

        <StatsBar />

        <SectionWrapper id="problem">
          <ProblemSection />
        </SectionWrapper>

        <SectionWrapper id="demo">
          <DemoSection />
        </SectionWrapper>

        <SectionWrapper id="how-it-works">
          <HowItWorksSection />
        </SectionWrapper>

        <SectionWrapper id="roi">
          <RoiSection />
        </SectionWrapper>

        <SectionWrapper id="features">
          <FeaturesSection />
        </SectionWrapper>

        <SectionWrapper id="comparison">
          <ComparisonSection />
        </SectionWrapper>

        <SectionWrapper id="pricing">
          <PricingSection />
        </SectionWrapper>

        <SectionWrapper id="social-proof">
          <SocialProofSection />
        </SectionWrapper>

        <SectionWrapper id="faq">
          <FAQSection />
        </SectionWrapper>

        <SectionWrapper id="final-cta">
          <FinalCtaSection />
        </SectionWrapper>
      </main>

      <Footer />
    </div>
  )
}

export default App
