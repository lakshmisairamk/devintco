import OfficialProjectCard from '../../components/cards/OfficialProjectCard'
import ServiceCard from '../../components/cards/ServiceCard'
import LivingMarkHero from '../../components/mark/LivingMarkHero'
import Button from '../../components/ui/Button'
import Reveal from '../../components/ui/Reveal'
import SectionHeader from '../../components/ui/SectionHeader'
import usePageMeta from '../../utils/usePageMeta'
import {
  OFFICIAL_CAPABILITIES,
  OFFICIAL_PHILOSOPHY,
  OFFICIAL_PROJECTS,
  STUDIO_INFO,
} from '../../data/officialContent'

/**
 * Phase 6 / Identity 1: HOME — THE LIVING MARK
 * Retains the approved Phase 3 LivingMarkHero untouched, followed by
 * DEVINTCO's official studio introduction, IDEAS -> DESIGN -> DEVELOP -> GROW
 * philosophy, featured Scalez Icecream project, and services overview.
 */
export default function PreviewHomeV4() {
  usePageMeta({
    title: 'DEVINTCO — Digital Design & Engineering Studio',
    description:
      'DEVINTCO is an experimental digital design and engineering studio building modern websites, e-commerce experiences, UI/UX systems, and custom web applications.',
  })

  const featuredProject = OFFICIAL_PROJECTS[0]

  return (
    <>
      <LivingMarkHero />

      {/* 1. Studio Introduction & Philosophy */}
      <section
        aria-labelledby="v4-home-studio"
        className="relative isolate overflow-hidden border-b border-lab-border bg-lab-obsidian py-16 sm:py-20 lg:py-28"
      >
        <div aria-hidden="true" className="pointer-events-none absolute inset-0">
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

        <div className="relative z-10 mx-auto max-w-7xl space-y-16 px-4 sm:px-6 lg:space-y-20 lg:px-8">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-8">
              <SectionHeader
                id="v4-home-studio"
                eyebrow={STUDIO_INFO.positioning}
                title="An experimental digital design &"
                highlight="engineering laboratory."
                description={STUDIO_INFO.overview}
              />
            </div>

            <Reveal delay={120} className="rounded-xl border border-lab-border bg-lab-surface/65 p-5 backdrop-blur-sm lg:col-span-4">
              <p className="font-mono text-[11px] tracking-widest text-lab-cyan-glow uppercase">
                OUR CONVICTION
              </p>
              <blockquote className="mt-2.5 text-sm leading-relaxed text-lab-silver">
                {STUDIO_INFO.conviction}
              </blockquote>
            </Reveal>
          </div>

          {/* IDEAS -> DESIGN -> DEVELOP -> GROW */}
          <div>
            <div className="mb-6 flex flex-col gap-2 border-b border-lab-border pb-3 sm:flex-row sm:items-center sm:justify-between">
              <span className="font-mono text-xs tracking-widest text-lab-muted uppercase">
                THE DEVINTCO PHILOSOPHY
              </span>
              <span className="font-mono text-xs tracking-wider text-lab-cyan/80">
                IDEAS → DESIGN → DEVELOP → GROW
              </span>
            </div>

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {OFFICIAL_PHILOSOPHY.map((pillar, index) => {
                const isCyan = pillar.accent === 'cyan'
                return (
                  <Reveal
                    key={pillar.number}
                    as="article"
                    delay={index * 80}
                    className="relative overflow-hidden rounded-xl border border-lab-border bg-lab-surface/65 p-6 backdrop-blur-sm"
                  >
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
        </div>
      </section>

      {/* 2. Featured Project: Scalez Icecream */}
      {featuredProject && (
        <section
          aria-labelledby="v4-home-featured"
          className="relative border-b border-lab-border bg-[#070a14] py-16 sm:py-20 lg:py-24"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col gap-6 border-b border-lab-border pb-8 sm:flex-row sm:items-end sm:justify-between">
              <SectionHeader
                id="v4-home-featured"
                eyebrow="FEATURED WORK // COMPLETED"
                title="Built for"
                highlight="real businesses."
                description="A documented client engagement bringing products, brand story, and structured web navigation together."
              />
              <div className="shrink-0">
                <Button to="/portfolio" variant="secondary">
                  View Portfolio
                </Button>
              </div>
            </div>

            <Reveal className="mt-10 max-w-2xl">
              <OfficialProjectCard project={featuredProject} />
            </Reveal>
          </div>
        </section>
      )}

      {/* 3. Services Overview */}
      <section
        aria-labelledby="v4-home-services"
        className="bg-lab-obsidian py-16 sm:py-20 lg:py-24"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-6 border-b border-lab-border pb-8 sm:flex-row sm:items-end sm:justify-between">
            <SectionHeader
              id="v4-home-services"
              eyebrow="CAPABILITIES // 08"
              title="Design and engineering"
              highlight="services."
              description="Eight focused capabilities covering brand websites, e-commerce, UI/UX design, custom applications, and ongoing support."
            />
            <div className="flex shrink-0 flex-wrap gap-3">
              <Button to="/services" variant="secondary">
                Services &amp; Pricing
              </Button>
              <Button to="/contact" variant="primary">
                Start a Project
              </Button>
            </div>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {OFFICIAL_CAPABILITIES.map((cap, index) => (
              <Reveal key={cap.number} delay={(index % 4) * 75} className="grid">
                <ServiceCard
                  number={cap.number}
                  tag={cap.tag}
                  title={cap.title}
                  description={cap.description}
                />
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
