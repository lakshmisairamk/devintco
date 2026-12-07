import { useEffect, useState } from 'react'
import LivingMarkHero from '../components/mark/LivingMarkHero'

/**
 * Isolated /hero-lab test page with a temporary 300vh scroll runway
 * so scroll-driven Phase 3 colour transitions can be inspected continuously.
 * Remove the runway wrapper when integrating into a full multi-section page.
 */
export default function HeroLab() {
  const [scrollPct, setScrollPct] = useState(0)

  useEffect(() => {
    function onScroll() {
      const maxScroll = Math.max(
        1,
        document.documentElement.scrollHeight - window.innerHeight,
      )
      setScrollPct(Math.round((window.scrollY / maxScroll) * 100))
    }

    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll, { passive: true })
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [])

  const stageLabel =
    scrollPct < 30
      ? 'STAGE 1 // SILVER & CYAN'
      : scrollPct < 65
        ? 'STAGE 2 // CYAN, BLUE & VIOLET'
        : 'STAGE 3 // VIOLET, INDIGO & MAGENTA'

  return (
    <div className="relative h-[300vh] bg-[#03040a]">
      {/* Sticky hero keeps the Living Mark visible throughout the 0–100% scroll test */}
      <div className="sticky top-0 h-screen overflow-hidden">
        <LivingMarkHero />
      </div>

      {/* Temporary test-only scroll telemetry indicator */}
      <div className="pointer-events-none fixed right-6 bottom-6 z-40 rounded-lg border border-lab-border bg-lab-obsidian/80 px-3.5 py-2 font-mono text-[11px] tracking-wider text-lab-silver backdrop-blur-md">
        <span className="text-lab-cyan-glow">{scrollPct}%</span>
        <span className="mx-2 text-lab-muted">|</span>
        <span>{stageLabel}</span>
      </div>
    </div>
  )
}
