/**
 * Reusable glass-panel card for displaying a DEVINTCO service or capability.
 */
function ServiceCard({ number, tag, title, description }) {
  return (
    <article className="group relative flex flex-col justify-between rounded-xl border border-lab-border bg-lab-surface/65 p-6 backdrop-blur-sm transition-colors duration-200 hover:border-lab-cyan/50 hover:bg-lab-navy/85 sm:p-7">
      <div>
        {/* Card metadata header */}
        <div className="mb-4 flex items-center justify-between gap-3">
          <span className="font-mono text-xs font-semibold tracking-widest text-lab-cyan-glow">
            {number}
          </span>
          {tag && (
            <span className="rounded-md border border-lab-border bg-lab-obsidian/60 px-2.5 py-0.5 font-mono text-[11px] tracking-wider text-lab-muted uppercase">
              {tag}
            </span>
          )}
        </div>

        {/* Service title */}
        <h3 className="font-display text-xl font-semibold text-white transition-colors duration-200 group-hover:text-lab-cyan-glow">
          {title}
        </h3>

        {/* Service description */}
        <p className="mt-3 text-sm leading-relaxed text-lab-muted sm:text-base">
          {description}
        </p>
      </div>

      {/* Subtle bottom accent line */}
      <div
        aria-hidden="true"
        className="mt-6 h-px w-full bg-gradient-to-r from-lab-violet-glow/40 via-lab-cyan/30 to-transparent opacity-60 transition-opacity duration-200 group-hover:opacity-100"
      />
    </article>
  )
}

export default ServiceCard
