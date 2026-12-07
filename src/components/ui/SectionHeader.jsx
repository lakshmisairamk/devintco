import Reveal from './Reveal'

/**
 * Reusable section header for consistent rhythm across DEVINTCO pages.
 */
function SectionHeader({
  id,
  eyebrow,
  title,
  highlight,
  description,
  align = 'left',
}) {
  const alignment = align === 'center' ? 'mx-auto text-center' : 'text-left'

  return (
    <Reveal className={`max-w-3xl ${alignment}`}>
      {eyebrow && (
        <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-lab-border bg-lab-surface/75 px-3 py-1 backdrop-blur-sm">
          <span
            aria-hidden="true"
            className="h-1.5 w-1.5 rounded-full bg-lab-cyan-glow"
          />
          <span className="font-mono text-[11px] font-medium tracking-widest text-lab-silver uppercase">
            {eyebrow}
          </span>
        </div>
      )}

      <h2
        id={id}
        className="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-[2.65rem] lg:leading-[1.12]"
      >
        {title}{' '}
        {highlight && (
          <span className="bg-gradient-to-r from-lab-silver via-lab-cyan-glow to-lab-violet-glow bg-clip-text text-transparent">
            {highlight}
          </span>
        )}
      </h2>

      {description && (
        <p className="mt-4 text-base leading-relaxed text-lab-muted sm:text-lg">
          {description}
        </p>
      )}
    </Reveal>
  )
}

export default SectionHeader
