import { Component, Suspense, lazy, useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import LivingMarkFallback from './LivingMarkFallback'
import { markMotion } from './markLayout'
import './livingMark.css'

const LivingMarkScene = lazy(() => import('./LivingMarkScene'))

function hasWebGL() {
  try {
    const canvas = document.createElement('canvas')
    const gl = canvas.getContext('webgl2') || canvas.getContext('webgl')
    // Release the probe context immediately; browsers cap live WebGL contexts (~16).
    gl?.getExtension('WEBGL_lose_context')?.loseContext()
    return Boolean(gl)
  } catch {
    return false
  }
}

class SceneBoundary extends Component {
  state = { failed: false }
  static getDerivedStateFromError() {
    return { failed: true }
  }
  componentDidCatch(error) {
    console.error('LivingMark scene failed, showing static fallback.', error)
  }
  render() {
    return this.state.failed ? this.props.fallback : this.props.children
  }
}

const gradientText = {
  background: 'linear-gradient(90deg, #dff6ff 0%, #7fe3f5 38%, #7c8cff 75%, #8b5cff 100%)',
  WebkitBackgroundClip: 'text',
  backgroundClip: 'text',
  color: 'transparent',
}

function DefaultCopy() {
  const delay = (seconds, duration) => ({ '--lm-delay': `${seconds}s`, '--lm-dur': `${duration}s` })
  return (
    <div className="max-w-2xl" style={{ fontFamily: "'Space Grotesk', 'Inter', system-ui, sans-serif" }}>
      <h1 className="text-5xl font-bold leading-[1.05] text-white md:text-6xl lg:text-7xl">
        <span className="lm-line lm-reveal lm-reveal-x" style={delay(0.35, 1.25)}>
          We build beyond
        </span>
        <span className="lm-line lm-reveal lm-reveal-x" style={delay(0.7, 1.25)}>
          <span style={gradientText}>imagination.</span>
        </span>
      </h1>
      <p
        className="lm-reveal lm-reveal-x mt-6 max-w-xl text-base leading-relaxed text-slate-300 md:text-lg"
        style={{ fontFamily: "'Inter', system-ui, sans-serif", ...delay(1.45, 0.9) }}
      >
        An experimental digital design and engineering laboratory crafting modern web architecture,
        spatial interfaces, and high-precision digital products.
      </p>
      <div className="mt-8 flex flex-wrap gap-4">
        <Link
          to="/portfolio"
          className="lm-reveal lm-reveal-up rounded-md px-7 py-3.5 text-base font-semibold text-white"
          style={{ background: '#7c3aed', boxShadow: '0 0 32px rgba(124,58,237,0.45)', ...delay(1.9, 0.6) }}
        >
          Explore experiments
        </Link>
        <Link
          to="/contact"
          className="lm-reveal lm-reveal-up rounded-md px-7 py-3.5 text-base font-semibold text-white"
          style={{ background: 'rgba(8,12,24,0.85)', border: '1px solid rgba(148,163,184,0.25)', ...delay(2.02, 0.6) }}
        >
          Start a project
        </Link>
      </div>
    </div>
  )
}

function usePrefersReducedMotion() {
  const [reduced, setReduced] = useState(
    () => typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches,
  )
  useEffect(() => {
    const query = window.matchMedia?.('(prefers-reduced-motion: reduce)')
    if (!query) return undefined
    const onChange = () => setReduced(query.matches)
    query.addEventListener('change', onChange)
    return () => query.removeEventListener('change', onChange)
  }, [])
  return reduced
}

/**
 * Full-viewport hero: 3D mark on the canvas layer, readability scrim, then HTML copy on top.
 * Pass `children` to supply your existing headline, description and buttons.
 */
export default function LivingMarkHero({ children }) {
  const [webgl, setWebgl] = useState(() => typeof document !== 'undefined' && hasWebGL())
  const reduced = usePrefersReducedMotion()
  const [started, setStarted] = useState(false) // flips once: starts the HTML reveal in sync with the 3D entrance
  const [active, setActive] = useState(true) // false while the hero is scrolled out of view
  const root = useRef(null)
  const fallback = <LivingMarkFallback />

  // Start the text sequence when the 3D scene has rendered its first frames (or after a safety timeout).
  useEffect(() => {
    if (reduced || !webgl) {
      setStarted(true)
      return undefined
    }
    const timer = setTimeout(() => setStarted(true), 2500)
    return () => clearTimeout(timer)
  }, [reduced, webgl])

  // Pause 3D and CSS animation while off-screen.
  useEffect(() => {
    const node = root.current
    if (!node || typeof IntersectionObserver === 'undefined') return undefined
    const observer = new IntersectionObserver(([entry]) => setActive(entry.isIntersecting), { threshold: 0 })
    observer.observe(node)
    return () => observer.disconnect()
  }, [])

  // Track normalized page scroll progress without triggering React re-renders.
  useEffect(() => {
    const node = root.current
    if (reduced) {
      markMotion.scrollTarget = 0
      markMotion.scrollSmooth = 0
      node?.style.setProperty('--lm-scroll', '0')
      return undefined
    }

    function updateScroll() {
      const maxScroll = Math.max(
        1,
        document.documentElement.scrollHeight - window.innerHeight,
      )
      const progress = Math.min(1, Math.max(0, window.scrollY / maxScroll))
      markMotion.scrollTarget = progress
      node?.style.setProperty('--lm-scroll', progress.toFixed(4))
    }

    updateScroll()
    window.addEventListener('scroll', updateScroll, { passive: true })
    window.addEventListener('resize', updateScroll, { passive: true })
    return () => {
      window.removeEventListener('scroll', updateScroll)
      window.removeEventListener('resize', updateScroll)
    }
  }, [reduced])

  const classes = ['lm-hero', 'relative isolate min-h-screen w-full overflow-hidden', started ? 'lm-go' : '', active ? '' : 'lm-paused']
    .filter(Boolean)
    .join(' ')

  return (
    <section
      ref={root}
      className={classes}
      style={{
        background:
          'radial-gradient(ellipse 60% 70% at 68% 50%, rgba(56,214,255,0.07) 0%, rgba(124,58,237,0.06) 38%, rgba(3,4,10,0) 70%), #03040a',
      }}
    >
      {/* Slow coloured atmosphere behind the 3D layer */}
      <div className="lm-ambient" aria-hidden="true">
        <div className="lm-blob b1" />
        <div className="lm-blob b2" />
        <div className="lm-blob b3" />
      </div>

      <div className="pointer-events-none absolute inset-0 z-0">
        {webgl ? (
          <SceneBoundary fallback={fallback}>
            <Suspense fallback={null}>
              <LivingMarkScene
                motion={!reduced}
                active={active}
                onReady={() => setStarted(true)}
                onContextLost={() => setWebgl(false)}
              />
            </Suspense>
          </SceneBoundary>
        ) : (
          fallback
        )}
      </div>

      {/* Readability zones: left-to-right on desktop, bottom-up on mobile */}
      <div
        className="pointer-events-none absolute inset-0 z-10 hidden md:block"
        style={{ background: 'linear-gradient(90deg, rgba(3,4,10,0.9) 0%, rgba(3,4,10,0.72) 30%, rgba(3,4,10,0) 62%)' }}
      />
      <div
        className="pointer-events-none absolute inset-0 z-10 md:hidden"
        style={{ background: 'linear-gradient(180deg, rgba(3,4,10,0.15) 0%, rgba(3,4,10,0.55) 45%, rgba(3,4,10,0.92) 100%)' }}
      />

      {/* Top and bottom edge lights (silver-cyan layer + blue-violet-magenta scroll layer) */}
      <div className="lm-edge lm-edge-top" aria-hidden="true">
        <div className="lm-edge-glow"><div className="lm-flow lm-flow-cool" /><div className="lm-flow lm-flow-deep" /></div>
        <div className="lm-edge-line"><div className="lm-flow lm-flow-cool" /><div className="lm-flow lm-flow-deep" /></div>
      </div>
      <div className="lm-edge lm-edge-bottom" aria-hidden="true">
        <div className="lm-edge-glow"><div className="lm-flow lm-flow-cool" /><div className="lm-flow lm-flow-deep" /></div>
        <div className="lm-edge-line"><div className="lm-flow lm-flow-cool" /><div className="lm-flow lm-flow-deep" /></div>
      </div>

      <div className="relative z-20 flex min-h-screen items-end px-6 pb-16 pt-28 md:items-center md:px-24 md:pb-0">
        {children ?? <DefaultCopy />}
      </div>
    </section>
  )
}
