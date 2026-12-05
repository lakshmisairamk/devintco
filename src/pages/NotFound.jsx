import Button from '../components/ui/Button'
import LabBackground from '../components/ui/LabBackground'

function NotFound() {
  return (
    <section
      aria-labelledby="not-found-heading"
      className="relative isolate flex min-h-[calc(100vh-12rem)] items-center overflow-hidden bg-lab-obsidian py-20 sm:py-24"
    >
      <LabBackground />

      <div className="relative z-10 mx-auto max-w-3xl px-6 text-center lg:px-8">
        <div className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-lab-border bg-lab-surface/75 px-3.5 py-1.5 backdrop-blur-sm">
          <span
            aria-hidden="true"
            className="h-2 w-2 rounded-full bg-lab-violet-glow shadow-[0_0_8px_#8b5cf6]"
          />
          <span className="font-mono text-xs font-medium tracking-widest text-lab-silver uppercase">
            SIGNAL LOST // ERROR 404
          </span>
        </div>

        <h1
          id="not-found-heading"
          className="font-display text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl"
        >
          404 —{' '}
          <span className="bg-gradient-to-r from-lab-silver via-lab-cyan-glow to-lab-violet-glow bg-clip-text text-transparent">
            Route not found.
          </span>
        </h1>

        <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-lab-muted sm:text-lg">
          The coordinates you requested do not match an active page in the
          DEVINTCO laboratory. Return to the main console to continue exploring.
        </p>

        <div className="mt-9 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <Button to="/" variant="primary">
            Return to Home
            <span aria-hidden="true" className="font-mono text-xs">
              -&gt;
            </span>
          </Button>
          <Button to="/portfolio" variant="secondary">
            Explore Experiments
          </Button>
        </div>
      </div>
    </section>
  )
}

export default NotFound
