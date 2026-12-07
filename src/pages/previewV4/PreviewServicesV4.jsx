import ServiceCard from '../../components/cards/ServiceCard'
import Button from '../../components/ui/Button'
import Reveal from '../../components/ui/Reveal'
import SectionHeader from '../../components/ui/SectionHeader'
import usePageMeta from '../../utils/usePageMeta'
import {
  OFFICIAL_CAPABILITIES,
  PRICING_DISCLAIMER,
  PRICING_PACKAGES,
  WORKFLOW_STEPS,
} from '../../data/officialContent'

/**
 * Phase 6 / Identity 2: SERVICES — THE ENGINEERING LAB
 * Cool steel & graphite surfaces with electric cyan & blue technical accents.
 * Integrates the 8 official capabilities, 4 transparent starting-price packages,
 * and 6-phase delivery workflow from the DEVINTCO brochure.
 */
export default function PreviewServicesV4() {
  usePageMeta({
    title: 'Services & Pricing — DEVINTCO',
    description:
      'Explore DEVINTCO’s eight digital design and engineering capabilities, transparent starting investment tiers from ₹9,999, and our six-phase delivery workflow.',
  })

  return (
    <>
      {/* 1. Engineering Lab Hero */}
      <section
        aria-labelledby="v4-services-heading"
        className="relative isolate overflow-hidden border-b border-lab-border bg-[#070a12] py-14 sm:py-20 lg:py-24"
      >
        <div aria-hidden="true" className="pointer-events-none absolute inset-0">
          <div
            className="absolute inset-0"
            style={{
              background:
                'radial-gradient(ellipse 70% 60% at 78% 28%, rgba(34, 211, 238, 0.1) 0%, rgba(37, 99, 235, 0.08) 45%, transparent 78%)',
            }}
          />
          <div
            className="absolute inset-0 opacity-30"
            style={{
              backgroundImage:
                'linear-gradient(to right, rgba(148, 163, 184, 0.09) 1px, transparent 1px), linear-gradient(to bottom, rgba(148, 163, 184, 0.09) 1px, transparent 1px)',
              backgroundSize: '40px 40px',
              maskImage:
                'radial-gradient(ellipse 80% 70% at 65% 40%, #000 20%, transparent 100%)',
              WebkitMaskImage:
                'radial-gradient(ellipse 80% 70% at 65% 40%, #000 20%, transparent 100%)',
            }}
          />
        </div>

        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-end gap-8 lg:grid-cols-12 lg:gap-10">
            <div className="lg:col-span-8">
              <div className="mb-5 inline-flex items-center gap-2.5 rounded-full border border-cyan-400/30 bg-[#0d1424]/80 px-3.5 py-1.5 backdrop-blur-sm">
                <span
                  aria-hidden="true"
                  className="h-2 w-2 shrink-0 rounded-full bg-lab-cyan-glow shadow-[0_0_8px_#22d3ee]"
                />
                <span className="font-mono text-[11px] font-medium tracking-widest text-lab-silver uppercase sm:text-xs">
                  THE ENGINEERING LAB // SERVICES
                </span>
              </div>

              <h1
                id="v4-services-heading"
                className="font-display text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl"
              >
                Everything your digital{' '}
                <span className="bg-gradient-to-r from-slate-200 via-cyan-300 to-blue-400 bg-clip-text text-transparent">
                  presence needs.
                </span>
              </h1>

              <p className="mt-5 max-w-2xl text-base leading-relaxed text-lab-muted sm:text-lg">
                Eight core design and engineering capabilities structured around
                tailored architecture, refined aesthetics, and practical
                business outcomes.
              </p>
            </div>

            {/* Technical spec readout panel */}
            <div className="rounded-xl border border-slate-400/20 bg-[#0c1220]/85 p-5 font-mono text-xs backdrop-blur-sm lg:col-span-4">
              <div className="flex items-center justify-between border-b border-lab-border pb-2.5 text-lab-muted">
                <span>BROCHURE SPEC</span>
                <span className="text-lab-cyan-glow">EDITION 2026–2027</span>
              </div>
              <dl className="mt-3 space-y-2.5 text-lab-silver">
                <div className="flex items-baseline justify-between gap-4">
                  <dt className="text-lab-muted">CAPABILITIES</dt>
                  <dd className="text-right">08 SERVICES</dd>
                </div>
                <div className="flex items-baseline justify-between gap-4">
                  <dt className="text-lab-muted">INVESTMENT TIERS</dt>
                  <dd className="text-right text-cyan-300">04 PACKAGES</dd>
                </div>
                <div className="flex items-baseline justify-between gap-4">
                  <dt className="text-lab-muted">WORKFLOW</dt>
                  <dd className="text-right">06 PHASES</dd>
                </div>
              </dl>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Eight Official Capabilities */}
      <section
        aria-labelledby="v4-services-matrix"
        className="border-b border-lab-border bg-[#060911] py-14 sm:py-20 lg:py-24"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="border-b border-lab-border pb-8">
            <SectionHeader
              id="v4-services-matrix"
              eyebrow="CORE CAPABILITIES // 08"
              title="Official studio"
              highlight="services."
              description="End-to-end website design, custom web engineering, integrations, and ongoing support."
            />
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2">
            {OFFICIAL_CAPABILITIES.map((cap, index) => (
              <Reveal key={cap.number} delay={(index % 2) * 90} className="grid">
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

      {/* 3. Transparent Starting Packages */}
      <section
        aria-labelledby="v4-services-pricing"
        className="border-b border-lab-border bg-[#080d18] py-14 sm:py-20 lg:py-24"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="border-b border-lab-border pb-8">
            <SectionHeader
              id="v4-services-pricing"
              eyebrow="INVESTMENT TIERS // STARTING PRICES"
              title="A starting point for"
              highlight="your next project."
              description="Transparent starting investment tiers. Final pricing is confirmed after reviewing project scope and requirements."
            />
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {PRICING_PACKAGES.map((pkg, index) => (
              <Reveal
                key={pkg.id}
                as="article"
                delay={index * 80}
                className={`relative flex flex-col justify-between rounded-2xl border p-6 backdrop-blur-sm transition-colors duration-200 ${
                  pkg.featured
                    ? 'border-cyan-400/60 bg-[#0d172c]/90 shadow-[0_0_32px_rgba(34,211,238,0.12)]'
                    : 'border-slate-400/20 bg-[#0b1222]/80 hover:border-cyan-400/40'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="font-mono text-xs font-semibold tracking-widest text-lab-silver uppercase">
                      {pkg.name}
                    </h3>
                    {pkg.badge && (
                      <span className="rounded-full border border-cyan-400/45 bg-cyan-400/10 px-2.5 py-0.5 font-mono text-[10px] tracking-wider text-cyan-300 uppercase">
                        {pkg.badge}
                      </span>
                    )}
                  </div>

                  <p className="mt-5 font-mono text-[11px] tracking-widest text-lab-muted uppercase">
                    Starting at
                  </p>
                  <p className="mt-1 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
                    {pkg.startingPrice}
                  </p>
                  <p className="mt-1 font-mono text-[11px] text-cyan-300/90">
                    Subject to project scope
                  </p>

                  <p className="mt-4 border-t border-lab-border pt-4 text-sm leading-relaxed text-lab-muted">
                    {pkg.description}
                  </p>
                </div>

                <div className="mt-6 pt-2">
                  <Button
                    to="/contact"
                    variant={pkg.featured ? 'primary' : 'secondary'}
                    className="w-full"
                  >
                    Enquire About {pkg.name}
                  </Button>
                </div>
              </Reveal>
            ))}
          </div>

          <p className="mt-8 rounded-xl border border-lab-border bg-[#0b1222]/65 px-5 py-4 font-mono text-xs leading-relaxed text-lab-muted">
            {PRICING_DISCLAIMER}
          </p>
        </div>
      </section>

      {/* 4. Six-Phase Delivery Workflow */}
      <section
        aria-labelledby="v4-services-process"
        className="border-b border-lab-border bg-[#0a101d] py-14 sm:py-20 lg:py-24"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            id="v4-services-process"
            eyebrow="METHODOLOGY & WORKFLOW // 06"
            title="A clear process."
            highlight="A better outcome."
          />

          <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {WORKFLOW_STEPS.map((stage, index) => (
              <Reveal
                key={stage.step}
                as="article"
                delay={(index % 3) * 80}
                className="flex flex-col justify-between rounded-xl border border-slate-400/20 border-t-2 border-t-cyan-400/70 bg-[#0d1424]/80 p-5 transition-colors duration-200 hover:border-cyan-400/45 sm:p-6"
              >
                <div>
                  <span className="font-mono text-xs tracking-widest text-cyan-300 uppercase">
                    {stage.step}
                  </span>
                  <h3 className="mt-2 font-display text-xl font-bold text-white">
                    {stage.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-lab-muted">
                    {stage.description}
                  </p>
                </div>
                <p className="mt-5 border-t border-lab-border pt-3 font-mono text-[11px] text-lab-silver/90">
                  {stage.deliverable}
                </p>
              </Reveal>
            ))}
          </div>

          <div className="mt-12 flex flex-wrap gap-4">
            <Button to="/contact" variant="primary">
              Start a Project
            </Button>
            <Button to="/portfolio" variant="secondary">
              View Portfolio
            </Button>
          </div>
        </div>
      </section>
    </>
  )
}
