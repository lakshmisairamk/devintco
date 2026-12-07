import ServiceCard from '../components/cards/ServiceCard'
import Button from '../components/ui/Button'
import LabBackground from '../components/ui/LabBackground'
import Reveal from '../components/ui/Reveal'
import SectionHeader from '../components/ui/SectionHeader'
import { CAPABILITIES, PROCESS_STAGES } from '../data/labOverview'

function Services() {
  return (
    <>
      {/* 1. Introductory Hero Section */}
      <section
        aria-labelledby="services-heading"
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
                CAPABILITIES // SERVICES
              </span>
            </div>

            <h1
              id="services-heading"
              className="font-display text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl"
            >
              Design &amp; engineering{' '}
              <span className="bg-gradient-to-r from-lab-silver via-lab-cyan-glow to-lab-violet-glow bg-clip-text text-transparent">
                built for clarity.
              </span>
            </h1>

            <p className="mt-5 text-base leading-relaxed text-lab-muted sm:text-lg">
              DEVINTCO helps businesses move from initial concept to dependable
              digital products through thoughtful UI/UX design, modern web
              engineering, integrations, and ongoing support.
            </p>

            <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center">
              <Button to="/contact" variant="primary">
                Initiate Project
                <span aria-hidden="true" className="font-mono text-xs">
                  -&gt;
                </span>
              </Button>
              <Button to="/portfolio" variant="secondary">
                Explore Experiments
              </Button>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 2. All 8 Core Capabilities */}
      <section
        aria-labelledby="services-grid-heading"
        className="border-b border-lab-border bg-lab-obsidian py-16 sm:py-20 lg:py-24"
      >
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="border-b border-lab-border pb-8">
            <SectionHeader
              id="services-grid-heading"
              eyebrow="SERVICE MATRIX // 08"
              title="Core studio"
              highlight="capabilities."
              description="Eight focused disciplines covering design, frontend and application development, integrations, and long-term maintenance."
            />
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2">
            {CAPABILITIES.map((capability, index) => (
              <Reveal
                key={capability.number}
                delay={(index % 2) * 90}
                className="grid"
              >
                <ServiceCard
                  number={capability.number}
                  tag={capability.tag}
                  title={capability.title}
                  description={capability.description}
                />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Four-Stage Delivery Approach */}
      <section
        aria-labelledby="delivery-approach-heading"
        className="border-b border-lab-border bg-lab-navy/35 py-16 sm:py-20 lg:py-24"
      >
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="border-b border-lab-border pb-8">
            <SectionHeader
              id="delivery-approach-heading"
              eyebrow="DELIVERY APPROACH // 04"
              title="How every project moves"
              highlight="forward."
              description="A structured four-stage workflow designed to keep scope clear, code maintainable, and launches dependable."
            />
          </div>

          <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {PROCESS_STAGES.map((stage, index) => (
              <Reveal
                key={stage.id}
                as="article"
                delay={index * 80}
                className="flex flex-col justify-between rounded-xl border border-lab-border bg-lab-surface/65 p-6 backdrop-blur-sm"
              >
                <div>
                  <span className="font-mono text-xs font-semibold tracking-widest text-lab-cyan-glow uppercase">
                    {stage.step}
                  </span>
                  <h3 className="mt-2 font-display text-xl font-bold text-white">
                    {stage.title}
                  </h3>
                  <p className="mt-1 font-mono text-[11px] tracking-wider text-lab-violet-glow uppercase">
                    {stage.subtitle}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-lab-muted">
                    {stage.description}
                  </p>
                </div>

                <div className="mt-5 border-t border-lab-border pt-4">
                  <span className="block font-mono text-[10px] tracking-widest text-lab-muted uppercase">
                    OUTPUT
                  </span>
                  <p className="mt-1 text-xs leading-relaxed text-lab-silver">
                    {stage.outcome}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Final Call to Action */}
      <section
        aria-labelledby="services-cta-heading"
        className="bg-lab-obsidian py-16 sm:py-20 lg:py-24"
      >
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <Reveal className="flex flex-col items-start justify-between gap-8 rounded-2xl border border-lab-border bg-lab-navy/65 p-8 backdrop-blur-md lg:flex-row lg:items-center lg:p-10">
            <SectionHeader
              id="services-cta-heading"
              eyebrow="NEXT STEP // COLLABORATE"
              title="Ready to discuss your"
              highlight="project scope?"
              description="Tell us what you are building, or explore our experimental lab archive to see how we approach design and engineering."
            />

            <div className="flex shrink-0 flex-col gap-3 sm:flex-row">
              <Button to="/contact" variant="primary">
                Initiate Project
                <span aria-hidden="true" className="font-mono text-xs">
                  -&gt;
                </span>
              </Button>
              <Button to="/portfolio" variant="secondary">
                Explore Experiments
              </Button>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  )
}

export default Services
