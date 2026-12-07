import { useState } from 'react'
import {
  CAPABILITIES,
  PHILOSOPHY_PILLARS,
  PROCESS_STAGES,
  STUDIO_INTRO,
} from '../../data/labOverview'
import ServiceCard from '../cards/ServiceCard'
import Button from '../ui/Button'
import Reveal from '../ui/Reveal'
import SectionHeader from '../ui/SectionHeader'

/**
 * Phase 3: "Inside the Lab" homepage section.
 * Presents DEVINTCO's studio positioning, 4 philosophy pillars,
 * interactive 4-stage approach, and 8 core capabilities.
 */
function InsideLabSection() {
  const [activeStageIndex, setActiveStageIndex] = useState(0)
  const activeStage = PROCESS_STAGES[activeStageIndex]

  return (
    <section
      aria-labelledby="inside-lab-heading"
      className="relative isolate overflow-hidden border-b border-lab-border bg-lab-obsidian py-20 sm:py-24 lg:py-28"
    >
      {/* Subtle deep-navy ambient wash and faint lab grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
      >
        <div className="absolute inset-0 bg-gradient-to-b from-lab-navy/35 via-lab-obsidian to-lab-navy/25" />
        <div
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage:
              'linear-gradient(to right, rgba(148, 163, 184, 0.07) 1px, transparent 1px), linear-gradient(to bottom, rgba(148, 163, 184, 0.07) 1px, transparent 1px)',
            backgroundSize: '56px 56px',
            maskImage:
              'radial-gradient(ellipse 80% 60% at 50% 20%, #000 20%, transparent 100%)',
            WebkitMaskImage:
              'radial-gradient(ellipse 80% 60% at 50% 20%, #000 20%, transparent 100%)',
          }}
        />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl space-y-20 px-6 lg:space-y-24 lg:px-8">
        {/* 1. Studio Introduction */}
        <SectionHeader
          id="inside-lab-heading"
          eyebrow={STUDIO_INTRO.eyebrow}
          title={STUDIO_INTRO.title}
          highlight={STUDIO_INTRO.highlight}
          description={STUDIO_INTRO.description}
        />

        {/* 2. Four Philosophy Cards: IDEAS -> DESIGN -> DEVELOP -> GROW */}
        <div>
          <div className="mb-6 flex items-center justify-between border-b border-lab-border pb-3">
            <span className="font-mono text-xs tracking-widest text-lab-muted uppercase">
              STUDIO PHILOSOPHY
            </span>
            <span className="font-mono text-xs tracking-wider text-lab-cyan/80">
              IDEAS -&gt; DESIGN -&gt; DEVELOP -&gt; GROW
            </span>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {PHILOSOPHY_PILLARS.map((pillar, index) => {
              const isCyan = pillar.accent === 'cyan'
              return (
                <Reveal
                  key={pillar.number}
                  as="article"
                  delay={index * 80}
                  className="relative overflow-hidden rounded-xl border border-lab-border bg-lab-surface/65 p-6 backdrop-blur-sm"
                >
                  {/* Top colored accent bar */}
                  <div
                    aria-hidden="true"
                    className={`absolute inset-x-0 top-0 h-0.5 ${
                      isCyan
                        ? 'bg-gradient-to-r from-lab-cyan-glow to-transparent'
                        : 'bg-gradient-to-r from-lab-violet-glow to-transparent'
                    }`}
                  />

                  <span
                    className={`font-mono text-xs font-semibold tracking-widest ${
                      isCyan ? 'text-lab-cyan-glow' : 'text-lab-violet-glow'
                    }`}
                  >
                    {pillar.number}
                  </span>

                  <h3 className="mt-3 font-display text-2xl font-bold tracking-tight text-white">
                    {pillar.title}
                  </h3>

                  <p className="mt-3 text-sm leading-relaxed text-lab-muted">
                    {pillar.description}
                  </p>
                </Reveal>
              )
            })}
          </div>
        </div>

        {/* 3. Interactive Four-Stage Approach */}
        <div>
          <div className="mb-6 flex flex-col gap-2 border-b border-lab-border pb-3 sm:flex-row sm:items-center sm:justify-between">
            <span className="font-mono text-xs tracking-widest text-lab-muted uppercase">
              HOW WE WORK // FOUR-STAGE APPROACH
            </span>
            <span className="font-mono text-xs text-lab-silver/80">
              Select a stage to inspect
            </span>
          </div>

          {/* Stage selector buttons */}
          <div
            role="group"
            aria-label="DEVINTCO four-stage approach"
            className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4"
          >
            {PROCESS_STAGES.map((stage, index) => {
              const isActive = index === activeStageIndex
              return (
                <button
                  key={stage.id}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => setActiveStageIndex(index)}
                  className={`cursor-pointer rounded-xl border p-4 text-left transition-all duration-200 ${
                    isActive
                      ? 'border-lab-cyan-glow/75 bg-lab-navy/95 shadow-[0_0_24px_rgba(34,211,238,0.14)]'
                      : 'border-lab-border bg-lab-surface/50 hover:border-lab-silver/35 hover:bg-lab-surface/80'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`font-mono text-[11px] font-medium tracking-widest uppercase ${
                        isActive ? 'text-lab-cyan-glow' : 'text-lab-muted'
                      }`}
                    >
                      {stage.step}
                    </span>
                    <span
                      aria-hidden="true"
                      className={`h-2 w-2 rounded-full ${
                        isActive
                          ? 'bg-lab-cyan-glow shadow-[0_0_8px_#22d3ee]'
                          : 'bg-lab-border'
                      }`}
                    />
                  </div>

                  <p className="mt-2 font-display text-lg font-semibold text-white">
                    {stage.title}
                  </p>
                  <p className="mt-0.5 text-xs text-lab-muted">
                    {stage.subtitle}
                  </p>
                </button>
              )
            })}
          </div>

          {/* Active stage detail panel */}
          <Reveal
            aria-live="polite"
            delay={120}
            className="mt-4 rounded-2xl border border-lab-border bg-lab-navy/75 p-6 backdrop-blur-md sm:p-8"
          >
            <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between">
              <div className="max-w-3xl">
                <div className="flex items-center gap-3 font-mono text-xs tracking-widest uppercase">
                  <span className="text-lab-cyan-glow">{activeStage.step}</span>
                  <span aria-hidden="true" className="text-lab-border">
                    /
                  </span>
                  <span className="text-lab-violet-glow">
                    {activeStage.subtitle}
                  </span>
                </div>

                <h3 className="mt-2 font-display text-2xl font-bold text-white sm:text-3xl">
                  {activeStage.title}
                </h3>

                <p className="mt-3 text-base leading-relaxed text-lab-silver/90">
                  {activeStage.description}
                </p>
              </div>

              <div className="shrink-0 rounded-xl border border-lab-border bg-lab-obsidian/70 p-4 lg:max-w-xs">
                <span className="block font-mono text-[11px] tracking-widest text-lab-muted uppercase">
                  STAGE OUTPUT
                </span>
                <p className="mt-1.5 text-sm leading-relaxed text-lab-cyan-glow">
                  {activeStage.outcome}
                </p>
              </div>
            </div>
          </Reveal>
        </div>

        {/* 4. Eight Capabilities Preview + Link to Services */}
        <div>
          <div className="mb-8 flex flex-col gap-4 border-b border-lab-border pb-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <span className="font-mono text-xs tracking-widest text-lab-cyan-glow uppercase">
                CAPABILITIES // 08
              </span>
              <h3 className="mt-2 font-display text-2xl font-bold text-white sm:text-3xl">
                What we design and engineer
              </h3>
            </div>

            <Button to="/services" variant="secondary">
              Explore All Services
              <span aria-hidden="true" className="font-mono text-xs">
                -&gt;
              </span>
            </Button>
          </div>

          {/* 1-col mobile, 2-col tablet & desktop for optimal readability */}
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
            {CAPABILITIES.map((item, index) => (
              <Reveal key={item.number} delay={(index % 2) * 90} className="grid">
                <ServiceCard
                  number={item.number}
                  tag={item.tag}
                  title={item.title}
                  description={item.description}
                />
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default InsideLabSection
