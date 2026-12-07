/**
 * Reusable case-study card for documented DEVINTCO client projects.
 * Uses a tasteful architectural specimen placeholder when no image asset
 * is available in the repository, avoiding fabricated screenshots or links.
 */
export default function OfficialProjectCard({ project, layout = 'stacked' }) {
  const { code, title, category, status, summary, highlights } = project
  const isHorizontal = layout === 'horizontal'

  return (
    <article
      className={`group overflow-hidden rounded-2xl border border-violet-400/25 bg-[#0a0d1a]/80 backdrop-blur-sm transition-colors duration-200 hover:border-lab-cyan/50 hover:bg-[#0d1224]/90 ${
        isHorizontal ? 'grid grid-cols-1 lg:grid-cols-12' : 'flex flex-col'
      }`}
    >
      {/* Polished Architectural Specimen Placeholder */}
      <div
        className={`relative flex w-full flex-col justify-between overflow-hidden border-lab-border bg-[#060914] p-5 sm:p-6 ${
          isHorizontal
            ? 'min-h-56 border-b sm:min-h-64 lg:col-span-5 lg:min-h-[340px] lg:border-r lg:border-b-0 lg:p-8'
            : 'h-52 border-b sm:h-56'
        }`}
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-35"
          style={{
            backgroundImage:
              'linear-gradient(to right, rgba(148, 163, 184, 0.08) 1px, transparent 1px), linear-gradient(to bottom, rgba(148, 163, 184, 0.08) 1px, transparent 1px)',
            backgroundSize: '28px 28px',
          }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse 75% 70% at 75% 30%, rgba(124, 58, 237, 0.2) 0%, rgba(34, 211, 238, 0.09) 48%, transparent 80%)',
          }}
        />

        {/* Corner reticles */}
        <span
          aria-hidden="true"
          className="absolute top-3 left-3 h-3 w-3 border-t border-l border-lab-silver/35"
        />
        <span
          aria-hidden="true"
          className="absolute right-3 bottom-3 h-3 w-3 border-r border-b border-lab-silver/35"
        />

        {/* Top status row */}
        <div className="relative z-10 flex items-center justify-between gap-2 font-mono text-[11px] tracking-widest uppercase">
          <span className="text-violet-300">{code}</span>
          <span className="rounded-full border border-emerald-400/40 bg-emerald-500/10 px-2.5 py-0.5 text-[10px] text-emerald-300">
            {status}
          </span>
        </div>

        {/* Center typographic specimen */}
        <div className="relative z-10 my-auto py-2">
          <p className="font-mono text-[10px] tracking-[0.22em] text-lab-muted uppercase">
            DOCUMENTED CLIENT CASE STUDY
          </p>
          <p className="mt-1.5 font-display text-2xl font-bold tracking-tight text-white sm:text-3xl">
            {title}
          </p>
        </div>

        {/* Bottom discipline tag */}
        <div className="relative z-10 flex items-center justify-between gap-2 border-t border-white/10 pt-3 font-mono text-[11px] text-lab-silver/80">
          <span>{category}</span>
          <span className="text-lab-cyan-glow">DEVINTCO STUDIO</span>
        </div>
      </div>

      {/* Card Body */}
      <div
        className={`flex flex-1 flex-col justify-between p-5 sm:p-6 ${
          isHorizontal ? 'lg:col-span-7 lg:p-8' : ''
        }`}
      >
        <div>
          <span className="font-mono text-[11px] tracking-widest text-lab-muted uppercase">
            {category}
          </span>

          <h3 className="mt-2 font-display text-xl font-bold text-white transition-colors duration-200 group-hover:text-lab-cyan-glow sm:text-2xl">
            {title}
          </h3>

          <p className="mt-3 text-sm leading-relaxed text-lab-muted sm:text-base">
            {summary}
          </p>
        </div>

        {/* Documented deliverables */}
        <ul
          aria-label={`${title} deliverables`}
          className="mt-5 flex flex-wrap gap-1.5 border-t border-lab-border pt-4 sm:mt-6 sm:gap-2"
        >
          {highlights.map((item) => (
            <li
              key={item}
              className="rounded-md border border-lab-border bg-lab-obsidian/70 px-2.5 py-1 font-mono text-[11px] text-lab-silver/90"
            >
              {item}
            </li>
          ))}
        </ul>
      </div>
    </article>
  )
}
