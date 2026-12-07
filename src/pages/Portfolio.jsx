import { useState } from 'react'
import ExperimentCard from '../components/cards/ExperimentCard'
import Button from '../components/ui/Button'
import LabBackground from '../components/ui/LabBackground'
import Reveal from '../components/ui/Reveal'
import SectionHeader from '../components/ui/SectionHeader'
import { EXPERIMENT_CATEGORIES, EXPERIMENTS } from '../data/experiments'

function Portfolio() {
  const [activeCategory, setActiveCategory] = useState('All')

  const filteredExperiments =
    activeCategory === 'All'
      ? EXPERIMENTS
      : EXPERIMENTS.filter((item) => item.category === activeCategory)

  return (
    <>
      {/* Portfolio Header */}
      <section
        aria-labelledby="portfolio-heading"
        className="relative isolate overflow-hidden border-b border-lab-border bg-lab-obsidian py-16 sm:py-20 lg:py-24"
      >
        <LabBackground />

        <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-8">
          <Reveal className="max-w-3xl">
            <div className="mb-5 inline-flex items-center gap-2.5 rounded-full border border-lab-border bg-lab-surface/75 px-3.5 py-1.5 backdrop-blur-sm">
              <span
                aria-hidden="true"
                className="h-2 w-2 rounded-full bg-lab-cyan-glow shadow-[0_0_8px_#22d3ee]"
              />
              <span className="font-mono text-xs font-medium tracking-widest text-lab-silver uppercase">
                ARCHIVE // EXPERIMENTAL LAB
              </span>
            </div>

            <h1
              id="portfolio-heading"
              className="font-display text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl"
            >
              Selected{' '}
              <span className="bg-gradient-to-r from-lab-silver via-lab-cyan-glow to-lab-violet-glow bg-clip-text text-transparent">
                Experiments.
              </span>
            </h1>

            <p className="mt-5 text-base leading-relaxed text-lab-muted sm:text-lg">
              An evolving archive of concepts, prototypes, and architectural
              studies crafted inside the DEVINTCO digital laboratory.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Filterable Experiments Archive */}
      <section
        aria-labelledby="archive-grid-heading"
        className="bg-lab-obsidian py-16 sm:py-20 lg:py-24"
      >
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="flex flex-col gap-6 border-b border-lab-border pb-6 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <h2
                id="archive-grid-heading"
                className="font-display text-2xl font-bold text-white sm:text-3xl"
              >
                Explore by discipline
              </h2>
              <p className="mt-1 font-mono text-xs tracking-wider text-lab-muted uppercase">
                SHOWING {String(filteredExperiments.length).padStart(2, '0')} /{' '}
                {String(EXPERIMENTS.length).padStart(2, '0')} EXPERIMENTS
              </p>
            </div>

            {/* Accessible category filter buttons */}
            <div
              role="group"
              aria-label="Filter experiments by category"
              className="flex flex-wrap gap-2.5"
            >
              {EXPERIMENT_CATEGORIES.map((category) => {
                const isActive = activeCategory === category
                return (
                  <button
                    key={category}
                    type="button"
                    aria-pressed={isActive}
                    onClick={() => setActiveCategory(category)}
                    className={`cursor-pointer rounded-lg border px-4 py-2 font-mono text-xs tracking-wider uppercase transition-all duration-200 ${
                      isActive
                        ? 'border-lab-cyan-glow/75 bg-lab-navy text-lab-cyan-glow shadow-[0_0_20px_rgba(34,211,238,0.16)]'
                        : 'border-lab-border bg-lab-surface/55 text-lab-muted hover:border-lab-silver/35 hover:text-white'
                    }`}
                  >
                    {category}
                  </button>
                )
              })}
            </div>
          </div>

          {/* Filtered Experiments Grid */}
          <div
            aria-live="polite"
            className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2"
          >
            {filteredExperiments.map((experiment, index) => (
              <Reveal
                key={experiment.id}
                delay={(index % 2) * 90}
                className="grid"
              >
                <ExperimentCard experiment={experiment} />
              </Reveal>
            ))}
          </div>

          {/* Bottom Inquiry Prompt */}
          <Reveal className="mt-16 flex flex-col items-start justify-between gap-6 rounded-2xl border border-lab-border bg-lab-navy/60 p-8 backdrop-blur-sm sm:flex-row sm:items-center">
            <SectionHeader
              eyebrow="COLLABORATE // LAB"
              title="Have a concept you want to"
              highlight="engineer?"
              description="Share your goals with DEVINTCO and we will help shape it from idea to launch."
            />
            <div className="shrink-0">
              <Button to="/contact" variant="primary">
                Initiate Project
                <span aria-hidden="true" className="font-mono text-xs">
                  -&gt;
                </span>
              </Button>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  )
}

export default Portfolio
