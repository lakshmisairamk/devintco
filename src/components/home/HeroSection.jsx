import Button from '../ui/Button'
import LabBackground from '../ui/LabBackground'
import SculptureStage from './SculptureStage'

/**
 * Homepage cinematic hero section for DEVINTCO — Experimental Future Lab.
 */
function HeroSection() {
  return (
    <section
      aria-labelledby="hero-heading"
      className="relative isolate flex min-h-[calc(100vh-4.5rem)] items-center overflow-hidden border-b border-lab-border bg-lab-obsidian py-16 sm:py-20 lg:py-24"
    >
      <LabBackground />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left content */}
          <div className="lg:col-span-7">
            {/* Technical status label */}
            <div className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-lab-border bg-lab-surface/75 px-3.5 py-1.5 backdrop-blur-sm">
              <span
                aria-hidden="true"
                className="h-2 w-2 rounded-full bg-lab-cyan-glow shadow-[0_0_8px_#22d3ee]"
              />
              <span className="font-mono text-xs font-medium tracking-widest text-lab-silver uppercase">
                DEVINTCO LAB // DIGITAL ENGINEERING
              </span>
            </div>

            {/* Main headline */}
            <h1
              id="hero-heading"
              className="font-display text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl xl:text-[4.25rem] xl:leading-[1.06]"
            >
              We build beyond{' '}
              <span className="bg-gradient-to-r from-lab-silver via-lab-cyan-glow to-lab-violet-glow bg-clip-text text-transparent">
                imagination.
              </span>
            </h1>

            {/* Supporting description */}
            <p className="mt-6 max-w-2xl text-base leading-relaxed text-lab-muted sm:text-lg">
              An experimental digital laboratory where modern web engineering,
              spatial design systems, and creative technology converge to craft
              high-precision digital products and interactive experiences.
            </p>

            {/* Calls to action */}
            <div className="mt-9 flex flex-col gap-4 sm:flex-row sm:items-center">
              <Button to="/portfolio" variant="primary">
                Explore Experiments
                <span aria-hidden="true" className="font-mono text-xs">
                  -&gt;
                </span>
              </Button>

              <Button to="/contact" variant="secondary">
                Initiate Project
              </Button>
            </div>
          </div>

          {/* Right visual: independent 3D sculpture placeholder */}
          <div className="lg:col-span-5">
            <SculptureStage />
          </div>
        </div>
      </div>
    </section>
  )
}

export default HeroSection
