import AnimatedRibbonRig from '../components/home/AnimatedRibbonRig'
import ChromeRibbon from '../components/home/ChromeRibbon'
import CurrentRibbon from '../components/home/CurrentRibbon'
import PulseRibbon from '../components/home/PulseRibbon'
import Sculpture3DScene from '../components/home/Sculpture3DScene'
import Button from '../components/ui/Button'
import LabBackground from '../components/ui/LabBackground'

/**
 * Temporary development-only preview page for inspecting the three-ribbon artifact.
 * Not linked in production builds.
 */
function Preview3D() {
  return (
    <section
      aria-labelledby="preview-3d-heading"
      className="relative isolate flex min-h-[calc(100vh-8rem)] items-center overflow-hidden bg-lab-obsidian py-12"
    >
      <LabBackground />

      <div className="relative z-10 mx-auto flex w-full max-w-4xl flex-col items-center px-6">
        <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-lab-border bg-lab-surface/75 px-3.5 py-1 font-mono text-xs tracking-widest text-lab-cyan-glow uppercase">
          DEV PREVIEW // STAGE B.2C
        </div>

        <h1
          id="preview-3d-heading"
          className="mb-6 text-center font-display text-2xl font-bold tracking-wide text-white uppercase sm:text-3xl"
        >
          THREE-RIBBON ARTIFACT
        </h1>

        <div className="relative aspect-square w-full max-w-lg overflow-hidden rounded-2xl border border-lab-border bg-lab-navy/60 p-4 shadow-[0_24px_80px_rgba(5,7,13,0.85)] backdrop-blur-md">
          <Sculpture3DScene>
            <AnimatedRibbonRig>
              <ChromeRibbon />
              <CurrentRibbon />
              <PulseRibbon />
            </AnimatedRibbonRig>
          </Sculpture3DScene>
        </div>

        <div className="mt-6">
          <Button to="/" variant="secondary">
            Back to Home
          </Button>
        </div>
      </div>
    </section>
  )
}

export default Preview3D
