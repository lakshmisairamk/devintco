import { useState } from 'react'
import OfficialProjectCard from '../../components/cards/OfficialProjectCard'
import Button from '../../components/ui/Button'
import Reveal from '../../components/ui/Reveal'
import SectionHeader from '../../components/ui/SectionHeader'
import usePageMeta from '../../utils/usePageMeta'
import {
  OFFICIAL_PROJECT_CATEGORIES,
  OFFICIAL_PROJECTS,
} from '../../data/officialContent'

/**
 * Phase 6 / Identity 4: PORTFOLIO — THE SHOWCASE
 * Silver, violet & indigo cinematic presentation featuring DEVINTCO's
 * documented completed client work (Scalez Icecream), structured so future
 * real projects can be appended cleanly to OFFICIAL_PROJECTS.
 */
export default function PreviewPortfolioV4() {
  usePageMeta({
    title: 'Portfolio — DEVINTCO',
    description:
      'Documented client work by DEVINTCO, featuring Scalez Icecream — website design, responsive layouts, product presentation, and brand storytelling.',
  })

  const [activeCategory, setActiveCategory] = useState('All')

  const filtered =
    activeCategory === 'All'
      ? OFFICIAL_PROJECTS
      : OFFICIAL_PROJECTS.filter((item) => item.category === activeCategory)

  return (
    <>
      {/* 1. Cinematic Violet/Indigo Showcase Hero */}
      <section
        aria-labelledby="v4-portfolio-heading"
        className="relative isolate overflow-hidden border-b border-lab-border bg-[#06060f] py-14 sm:py-20 lg:py-24"
      >
        <div aria-hidden="true" className="pointer-events-none absolute inset-0">
          <div
            className="absolute inset-0"
            style={{
              background:
                'radial-gradient(ellipse 75% 65% at 72% 35%, rgba(124, 58, 237, 0.16) 0%, rgba(67, 56, 202, 0.12) 45%, transparent 78%)',
            }}
          />
        </div>

        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <div className="mb-5 inline-flex items-center gap-2.5 rounded-full border border-violet-400/30 bg-[#120e24]/80 px-3.5 py-1.5 backdrop-blur-sm">
              <span
                aria-hidden="true"
                className="h-2 w-2 shrink-0 rounded-full bg-lab-violet-glow shadow-[0_0_8px_#8b5cf6]"
              />
              <span className="font-mono text-[11px] font-medium tracking-widest text-lab-silver uppercase sm:text-xs">
                THE SHOWCASE // CLIENT PORTFOLIO
              </span>
            </div>

            <h1
              id="v4-portfolio-heading"
              className="font-display text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl"
            >
              Built for{' '}
              <span className="bg-gradient-to-r from-white via-violet-300 to-indigo-400 bg-clip-text text-transparent">
                real businesses.
              </span>
            </h1>

            <p className="mt-5 text-base leading-relaxed text-lab-muted sm:text-lg">
              Documented client work focused on cohesive brand storytelling,
              responsive layouts, and user-focused web navigation.
            </p>
          </div>
        </div>
      </section>

      {/* 2. Interactive Filter & Documented Project Grid */}
      <section
        aria-labelledby="v4-portfolio-archive"
        className="bg-[#05060d] py-14 sm:py-20 lg:py-24"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-6 border-b border-lab-border pb-6 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <h2
                id="v4-portfolio-archive"
                className="font-display text-2xl font-bold text-white sm:text-3xl"
              >
                Documented Work
              </h2>
              <p className="mt-1 font-mono text-xs tracking-wider text-lab-muted uppercase">
                DISPLAYING {String(filtered.length).padStart(2, '0')} /{' '}
                {String(OFFICIAL_PROJECTS.length).padStart(2, '0')} COMPLETED{' '}
                {OFFICIAL_PROJECTS.length === 1 ? 'PROJECT' : 'PROJECTS'}
              </p>
            </div>

            <div
              role="group"
              aria-label="Filter portfolio by discipline"
              className="flex flex-wrap gap-2.5"
            >
              {OFFICIAL_PROJECT_CATEGORIES.map((category) => {
                const isActive = activeCategory === category
                return (
                  <button
                    key={category}
                    type="button"
                    aria-pressed={isActive}
                    onClick={() => setActiveCategory(category)}
                    className={`cursor-pointer rounded-lg border px-3.5 py-2 font-mono text-[11px] tracking-wider uppercase transition-all duration-200 sm:px-4 sm:text-xs ${
                      isActive
                        ? 'border-violet-400/75 bg-[#15112b] text-violet-200 shadow-[0_0_20px_rgba(124,58,237,0.22)]'
                        : 'border-lab-border bg-lab-surface/55 text-lab-muted hover:border-slate-400/40 hover:text-white'
                    }`}
                  >
                    {category}
                  </button>
                )
              })}
            </div>
          </div>

          <div
            aria-live="polite"
            className={`mt-10 grid grid-cols-1 gap-7 ${
              filtered.length === 1 ? '' : 'md:grid-cols-2'
            }`}
          >
            {filtered.map((project, index) => (
              <Reveal
                key={project.id}
                delay={(index % 2) * 90}
                className="grid"
              >
                <OfficialProjectCard
                  project={project}
                  layout={filtered.length === 1 ? 'horizontal' : 'stacked'}
                />
              </Reveal>
            ))}
          </div>

          <Reveal className="mt-14 flex flex-col items-start justify-between gap-6 rounded-2xl border border-violet-400/25 bg-gradient-to-r from-[#110e24]/85 to-[#0b1020]/85 p-6 sm:mt-16 sm:flex-row sm:items-center sm:p-8">
            <SectionHeader
              eyebrow="COMMISSION // NEW PROJECT"
              title="Ready to build your"
              highlight="digital presence?"
              description="Share your goals with DEVINTCO to plan a structured, tailored website or web application."
            />
            <div className="shrink-0">
              <Button to="/contact" variant="primary">
                Initiate Connection
              </Button>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  )
}
