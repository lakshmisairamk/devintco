import Button from '../../components/ui/Button'
import Reveal from '../../components/ui/Reveal'
import SectionHeader from '../../components/ui/SectionHeader'
import usePageMeta from '../../utils/usePageMeta'
import {
  APPROACH_PHASES,
  OFFICIAL_PHILOSOPHY,
  STUDIO_INFO,
  WORKFLOW_STEPS,
} from '../../data/officialContent'

/**
 * Phase 6 / Identity 3: ABOUT — THE PHILOSOPHY
 * Graphite & metallic silver with restrained blue highlights.
 * Minimal, editorial, typography-led storytelling grounded in the official brochure.
 */
export default function PreviewAboutV4() {
  usePageMeta({
    title: 'About & Philosophy — DEVINTCO',
    description:
      'Learn about DEVINTCO, a digital design and engineering studio guided by IDEAS → DESIGN → DEVELOP → GROW.',
  })

  return (
    <>
      {/* 1. Minimal Editorial Studio Overview */}
      <section
        aria-labelledby="v4-about-heading"
        className="relative border-b border-lab-border bg-[#07090f] py-14 sm:py-20 lg:py-28"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse 65% 55% at 20% 25%, rgba(59, 130, 246, 0.08) 0%, transparent 70%)',
          }}
        />

        <div className="relative z-10 mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <span className="font-mono text-xs tracking-widest text-blue-300 uppercase">
            {STUDIO_INFO.positioning}
          </span>

          <h1
            id="v4-about-heading"
            className="mt-5 font-display text-4xl leading-[1.08] font-bold tracking-tight text-white sm:text-5xl lg:text-6xl"
          >
            Digital experiences,{' '}
            <span className="bg-gradient-to-r from-white via-slate-300 to-blue-300 bg-clip-text text-transparent">
              built with purpose.
            </span>
          </h1>

          <p className="mt-8 max-w-3xl text-lg leading-relaxed text-slate-300 sm:text-xl">
            {STUDIO_INFO.overview}
          </p>

          <p className="mt-5 max-w-3xl text-base leading-relaxed text-lab-muted sm:text-lg">
            {STUDIO_INFO.belief}
          </p>

          <blockquote className="mt-10 border-l-2 border-blue-400/60 pl-5 text-base leading-relaxed text-lab-silver italic sm:text-lg">
            {STUDIO_INFO.conviction}
          </blockquote>
        </div>
      </section>

      {/* 2. Core Philosophy: IDEAS -> DESIGN -> DEVELOP -> GROW */}
      <section
        aria-labelledby="v4-about-philosophy"
        className="border-b border-lab-border bg-[#0a0d15] py-14 sm:py-20 lg:py-24"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <div className="lg:sticky lg:top-24">
                <SectionHeader
                  id="v4-about-philosophy"
                  eyebrow="STUDIO CORE PHILOSOPHY"
                  title="Four pillars of"
                  highlight="digital craft."
                  description="From initial business understanding to long-term deployment, every engagement follows one clear progression."
                />
                <p className="mt-6 font-mono text-xs tracking-widest text-slate-400">
                  IDEAS → DESIGN → DEVELOP → GROW
                </p>
                <p className="mt-3 font-mono text-[11px] tracking-wider text-blue-300/90 uppercase">
                  {STUDIO_INFO.location} · {STUDIO_INFO.reach}
                </p>
              </div>
            </div>

            <div className="divide-y divide-lab-border border-y border-lab-border lg:col-span-7">
              {OFFICIAL_PHILOSOPHY.map((pillar, index) => (
                <Reveal
                  key={pillar.number}
                  as="article"
                  delay={index * 80}
                  className="flex flex-col gap-3 py-7 sm:flex-row sm:items-baseline sm:gap-8"
                >
                  <span className="shrink-0 font-mono text-xs tracking-widest text-blue-300">
                    {pillar.number}
                  </span>
                  <div>
                    <h3 className="font-display text-2xl font-semibold text-white">
                      {pillar.title}
                    </h3>
                    <p className="mt-2 text-base leading-relaxed text-lab-muted">
                      {pillar.description}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 3. How We Solve Business & Digital Product Challenges */}
      <section
        aria-labelledby="v4-about-approach"
        className="border-b border-lab-border bg-[#07090f] py-14 sm:py-20 lg:py-24"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            id="v4-about-approach"
            eyebrow="OUR APPROACH // FOUR PHASES"
            title="Structured execution"
            highlight="from strategy to launch."
          />

          <div className="mt-12 grid grid-cols-1 gap-8 sm:grid-cols-2">
            {APPROACH_PHASES.map((phase, index) => (
              <Reveal
                key={phase.number}
                as="article"
                delay={(index % 2) * 90}
                className="border-t border-slate-400/25 pt-5"
              >
                <span className="font-mono text-xs text-blue-300">
                  {phase.number}
                </span>
                <h3 className="mt-2 font-display text-xl font-semibold text-white">
                  {phase.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-lab-muted sm:text-base">
                  {phase.description}
                </p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Delivery Workflow Summary + CTA */}
      <section
        aria-labelledby="v4-about-workflow"
        className="bg-[#0a0d15] py-14 sm:py-20 lg:py-24"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            id="v4-about-workflow"
            eyebrow="DELIVERY PROCESS // 06 STEPS"
            title="Collaborative milestones,"
            highlight="zero guesswork."
          />

          <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {WORKFLOW_STEPS.map((item, index) => (
              <Reveal
                key={item.step}
                as="article"
                delay={(index % 3) * 80}
                className="rounded-xl border border-slate-400/15 bg-[#07090f]/75 p-5"
              >
                <span className="font-mono text-[11px] tracking-widest text-blue-300 uppercase">
                  {item.step}
                </span>
                <h3 className="mt-2 font-display text-lg font-semibold text-white">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-lab-muted">
                  {item.description}
                </p>
              </Reveal>
            ))}
          </div>

          <div className="mt-14 flex flex-wrap gap-4 border-t border-lab-border pt-10">
            <Button to="/services" variant="secondary">
              Explore Services &amp; Pricing
            </Button>
            <Button to="/contact" variant="primary">
              Start a Conversation
            </Button>
          </div>
        </div>
      </section>
    </>
  )
}
