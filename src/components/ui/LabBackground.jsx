/**
 * Decorative futuristic laboratory background with a faint coordinate grid
 * and restrained radial violet/cyan lighting. Marked aria-hidden for accessibility.
 */
function LabBackground() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      {/* Subtle deep-navy base gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-lab-navy/55 via-lab-obsidian to-lab-obsidian" />

      {/* Faint coordinate grid that fades smoothly toward the edges */}
      <div
        className="absolute inset-0 opacity-35"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(148, 163, 184, 0.08) 1px, transparent 1px), linear-gradient(to bottom, rgba(148, 163, 184, 0.08) 1px, transparent 1px)',
          backgroundSize: '48px 48px',
          maskImage:
            'radial-gradient(ellipse 75% 65% at 50% 45%, #000 35%, transparent 100%)',
          WebkitMaskImage:
            'radial-gradient(ellipse 75% 65% at 50% 45%, #000 35%, transparent 100%)',
        }}
      />

      {/* Restrained violet radial glow (upper-left / center-right balance) */}
      <div
        className="absolute -top-32 left-1/4 h-[28rem] w-[28rem] -translate-x-1/2 rounded-full opacity-25 blur-3xl"
        style={{
          background:
            'radial-gradient(circle, rgba(124, 58, 237, 0.55) 0%, transparent 70%)',
        }}
      />

      {/* Restrained cyan radial glow behind the sculpture stage */}
      <div
        className="absolute top-1/3 right-0 h-[26rem] w-[26rem] rounded-full opacity-20 blur-3xl"
        style={{
          background:
            'radial-gradient(circle, rgba(6, 182, 212, 0.5) 0%, transparent 70%)',
        }}
      />
    </div>
  )
}

export default LabBackground
