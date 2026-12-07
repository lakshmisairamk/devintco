import ConvergenceSculpture from '../components/home/ConvergenceSculpture'
import Sculpture3DScene from '../components/home/Sculpture3DScene'
import Button from '../components/ui/Button'
import LabBackground from '../components/ui/LabBackground'

/**
 * Isolated development-only static preview for Stage B.3 — THE CONVERGENCE.
 * Separate from /preview-3d so the approved three-ribbon preview stays untouched.
 */
function PreviewConvergence() {
  return (
    <section
      aria-labelledby="preview-convergence-heading"
      className="relative isolate flex min-h-[calc(100vh-8rem)] items-center overflow-hidden bg-lab-obsidian py-12"
    >
      <LabBackground />

      <div className="relative z-10 mx-auto flex w-full max-w-4xl flex-col items-center px-6">
        <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-lab-border bg-lab-surface/75 px-3.5 py-1 font-mono text-xs tracking-widest text-lab-cyan-glow uppercase">
          DEV PREVIEW // STAGE B.3 (STATIC)
        </div>

        <h1
          id="preview-convergence-heading"
          className="mb-6 text-center font-display text-2xl font-bold tracking-wide text-white uppercase sm:text-3xl"
        >
          THE CONVERGENCE
        </h1>

        <div className="relative aspect-square w-full max-w-lg overflow-hidden rounded-2xl border border-lab-border bg-lab-navy/60 p-4 shadow-[0_24px_80px_rgba(5,7,13,0.85)] backdrop-blur-md">
          <Sculpture3DScene>
            <ConvergenceSculpture />
          </Sculpture3DScene>
        </div>

        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <Button to="/preview-3d" variant="secondary">
            View Stage B.2 Preview
          </Button>
          <Button to="/" variant="secondary">
            Back to Home
          </Button>
        </div>
      </div>
    </section>
  )
}

export default PreviewConvergence
