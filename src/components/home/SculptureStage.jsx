import { lazy, Suspense } from 'react'
import SculptureErrorBoundary from './SculptureErrorBoundary'
import SculptureFallback from './SculptureFallback'

const HeroSculpture3D = lazy(() => import('./HeroSculpture3D'))

/**
 * Framed laboratory viewport for DEVINTCO's hero sculpture.
 * Keeps the outer frame, corner brackets, and telemetry bars intact while
 * lazy-loading the 3D Chrome Continuum scene inside a protected fallback boundary.
 */
function SculptureStage() {
  return (
    <div className="relative mx-auto w-full max-w-md lg:max-w-lg">
      {/* Outer laboratory viewport frame */}
      <div className="relative flex aspect-square w-full flex-col overflow-hidden rounded-2xl border border-lab-border bg-lab-navy/60 p-4 shadow-[0_24px_80px_rgba(5,7,13,0.85)] backdrop-blur-md sm:p-6">
        {/* Corner metallic brackets */}
        <span
          aria-hidden="true"
          className="absolute top-3 left-3 z-20 h-4 w-4 border-t-2 border-l-2 border-lab-cyan/70"
        />
        <span
          aria-hidden="true"
          className="absolute top-3 right-3 z-20 h-4 w-4 border-t-2 border-r-2 border-lab-silver/40"
        />
        <span
          aria-hidden="true"
          className="absolute bottom-3 left-3 z-20 h-4 w-4 border-b-2 border-l-2 border-lab-silver/40"
        />
        <span
          aria-hidden="true"
          className="absolute bottom-3 right-3 z-20 h-4 w-4 border-b-2 border-r-2 border-lab-violet-glow/70"
        />

        {/* Restrained top telemetry bar */}
        <div className="relative z-10 flex items-center justify-between font-mono text-[11px] tracking-widest text-lab-muted uppercase">
          <span className="flex items-center gap-2">
            <span className="h-1.5 w-1.5 rounded-full bg-lab-cyan-glow" />
            STAGE // 01
          </span>
          <span>SPECIMEN: CHROME CONTINUUM</span>
        </div>

        {/* Inner 3D slot protected by ErrorBoundary + Suspense fallback */}
        <div className="relative min-h-0 w-full flex-1">
          <SculptureErrorBoundary fallback={<SculptureFallback />}>
            <Suspense fallback={<SculptureFallback />}>
              <HeroSculpture3D />
            </Suspense>
          </SculptureErrorBoundary>
        </div>

        {/* Restrained bottom telemetry bar */}
        <div className="relative z-10 flex items-center justify-between font-mono text-[11px] tracking-wider text-lab-muted">
          <span>RENDER: WEBGL // R3F</span>
          <span className="text-lab-cyan/80">INTERACTIVE 3D</span>
        </div>
      </div>
    </div>
  )
}

export default SculptureStage
