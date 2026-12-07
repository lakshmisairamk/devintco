import Button from '../components/ui/Button'
import LabBackground from '../components/ui/LabBackground'
import Reveal from '../components/ui/Reveal'
import SectionHeader from '../components/ui/SectionHeader'
import { PHILOSOPHY_PILLARS, STUDIO_INTRO } from '../data/labOverview'

const STUDIO_PRINCIPLES = [
  {
    code: 'PRINCIPLE // 01',
    title: 'Clarity',
    accent: 'cyan',
    description:
      'Every interface, message, and user flow is structured so visitors immediately understand what a product offers and where to go next—without visual noise.',
  },
  {
    code: 'PRINCIPLE // 02',
    title: 'Accessibility',
    accent: 'violet',
    description:
      'Semantic HTML landmarks, readable contrast on dark surfaces, visible keyboard focus states, and reduced-motion support are treated as core engineering standards.',
  },
  {
    code: 'PRINCIPLE // 03',
    title: 'Maintainable engineering',
    accent: 'cyan',
    description:
      'Modular React components, clean data separation, and consistent design tokens ensure every codebase remains easy to read, test, and evolve over time.',
  },
  {
    code: 'PRINCIPLE // 04',
    title: 'Creative experimentation',
    accent: 'violet',
    description:
      'We explore spatial geometry, refined motion, and modern web architecture purposefully—elevating brand identity while keeping performance fast.',
  },
]

function About() {
  return (
    <>
      {/* 1. Studio Introduction */}
      <section
        aria-labelledby="about-heading"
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
                STUDIO // EXPERIMENTAL FUTURE LAB
              </span>
            </div>

            <h1
              id="about-heading"
              className="font-display text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl"
            >
              A digital design and{' '}
              <span className="bg-gradient-to-r from-lab-silver via-lab-cyan-glow to-lab-violet-glow bg-clip-text text-transparent">
                engineering lab.
              </span>
            </h1>

            <p className="mt-5 text-base leading-relaxed text-lab-silver/90 sm:text-lg">
              {STUDIO_INTRO.description}
            </p>

            <p className="mt-4 text-base leading-relaxed text-lab-muted">
              Operating as an Experimental Future Lab, DEVINTCO bridges
              creative exploration with disciplined frontend and application
              engineering—turning ambitious ideas into clear, resilient web
              experiences.
            </p>
          </Reveal>
        </div>
      </section>

      {/* 2. Our Philosophy (Editorial Split-Rail Sequence) */}
      <section
        aria-labelledby="about-philosophy-heading"
        className="border-b border-lab-border bg-lab-navy/35 py-16 sm:py-20 lg:py-24"
      >
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-10">
            {/* Left anchored header */}
            <div className="lg:col-span-5">
              <div className="lg:sticky lg:top-24">
                <SectionHeader
                  id="about-philosophy-heading"
                  eyebrow="OUR PHILOSOPHY // 04"
                  title="From raw ideas to"
                  highlight="enduring growth."
                  description="Four connected stages define how DEVINTCO approaches every digital product—balancing creative direction with engineering rigor."
                />

                <div className="mt-6 inline-flex items-center gap-2 rounded-lg border border-lab-border bg-lab-obsidian/70 px-3.5 py-2 font-mono text-xs tracking-wider text-lab-cyan-glow">
                  IDEAS -&gt; DESIGN -&gt; DEVELOP -&gt; GROW
                </div>
              </div>
            </div>

            {/* Right sequential manifest rows */}
            <div className="space-y-4 lg:col-span-7">
              {PHILOSOPHY_PILLARS.map((pillar, index) => {
                const isCyan = pillar.accent === 'cyan'
                return (
                  <Reveal
                    key={pillar.number}
                    as="article"
                    delay={index * 80}
                    className={`flex flex-col gap-3 rounded-xl border border-lab-border border-l-2 bg-lab-surface/65 p-6 backdrop-blur-sm sm:flex-row sm:items-start sm:gap-6 ${
                      isCyan
                        ? 'border-l-lab-cyan-glow'
                        : 'border-l-lab-violet-glow'
                    }`}
                  >
                    <span
                      className={`shrink-0 font-mono text-sm font-semibold tracking-widest ${
                        isCyan ? 'text-lab-cyan-glow' : 'text-lab-violet-glow'
                      }`}
                    >
                      {pillar.number}
                    </span>

                    <div>
                      <h3 className="font-display text-2xl font-bold tracking-tight text-white">
                        {pillar.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-lab-muted sm:text-base">
                        {pillar.description}
                      </p>
                    </div>
                  </Reveal>
                )
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 3. Studio Principles */}
      <section
        aria-labelledby="about-principles-heading"
        className="border-b border-lab-border bg-lab-obsidian py-16 sm:py-20 lg:py-24"
      >
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="border-b border-lab-border pb-8">
            <SectionHeader
              id="about-principles-heading"
              eyebrow="STUDIO PRINCIPLES // 04"
              title="Standards that guide"
              highlight="every build."
              description="Our engineering and design decisions are anchored by four practical commitments."
            />
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2">
            {STUDIO_PRINCIPLES.map((principle, index) => {
              const isCyan = principle.accent === 'cyan'
              return (
                <Reveal
                  key={principle.code}
                  as="article"
                  delay={(index % 2) * 90}
                  className="rounded-xl border border-lab-border bg-lab-surface/65 p-6 backdrop-blur-sm sm:p-7"
                >
                  <span
                    className={`font-mono text-xs font-medium tracking-widest uppercase ${
                      isCyan ? 'text-lab-cyan-glow' : 'text-lab-violet-glow'
                    }`}
                  >
                    {principle.code}
                  </span>

                  <h3 className="mt-3 font-display text-xl font-bold text-white sm:text-2xl">
                    {principle.title}
                  </h3>

                  <p className="mt-3 text-sm leading-relaxed text-lab-muted sm:text-base">
                    {principle.description}
                  </p>
                </Reveal>
              )
            })}
          </div>
        </div>
      </section>

      {/* 4. Final Call to Action */}
      <section
        aria-labelledby="about-cta-heading"
        className="bg-lab-obsidian py-16 sm:py-20 lg:py-24"
      >
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <Reveal className="flex flex-col items-start justify-between gap-8 rounded-2xl border border-lab-border bg-lab-navy/65 p-8 backdrop-blur-md lg:flex-row lg:items-center lg:p-10">
            <SectionHeader
              id="about-cta-heading"
              eyebrow="NEXT STEP // EXPLORE OR CONNECT"
              title="See how the lab can"
              highlight="support your team."
              description="Review our full list of studio capabilities or reach out directly to start a conversation."
            />

            <div className="flex shrink-0 flex-col gap-3 sm:flex-row">
              <Button to="/services" variant="secondary">
                Explore Services
              </Button>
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

export default About
