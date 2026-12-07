import HorizonNexusSculpture from '../components/home/HorizonNexusSculpture'
import Sculpture3DScene from '../components/home/Sculpture3DScene'
import Button from '../components/ui/Button'
import LabBackground from '../components/ui/LabBackground'

/**
 * Isolated development-only static preview for Stage B.4F — Horizontal Nexus Silhouette.
 */
function PreviewHorizonNexus() {
  return (
    <section
      aria-labelledby="preview-horizon-heading"
      className="relative isolate flex min-h-[calc(100vh-8rem)] items-center overflow-hidden bg-lab-obsidian py-12"
    >
      <LabBackground />

      <div className="relative z-10 mx-auto flex w-full max-w-4xl flex-col items-center px-6">
        <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-lab-border bg-lab-surface/75 px-3.5 py-1 font-mono text-xs tracking-widest text-lab-cyan-glow uppercase">
          DEV PREVIEW // STAGE B.4G (STATIC)
        </div>

        <h1
          id="preview-horizon-heading"
          className="mb-6 text-center font-display text-2xl font-bold tracking-wide text-white uppercase sm:text-3xl"
        >
          HORIZON NEXUS SCULPTURE
        </h1>

        <div className="relative aspect-square w-full max-w-lg overflow-hidden rounded-2xl border border-lab-border bg-lab-navy/60 p-4 shadow-[0_24px_80px_rgba(5,7,13,0.85)] backdrop-blur-md">
          <Sculpture3DScene>
            <hemisphereLight args={['#e2e8f0', '#475569', 0.65]} />
            <directionalLight
              position={[-3.5, -2.5, 4]}
              intensity={0.85}
              color="#e2e8f0"
            />
            <pointLight
              position={[0, -3.2, 3.5]}
              intensity={10}
              distance={12}
              color="#cbd5e1"
            />
            <HorizonNexusSculpture />
          </Sculpture3DScene>
        </div>

        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <Button to="/preview-nexus-core" variant="secondary">
            View Stage B.4E Preview
          </Button>
          <Button to="/" variant="secondary">
            Back to Home
          </Button>
        </div>
      </div>
    </section>
  )
}

export default PreviewHorizonNexus
