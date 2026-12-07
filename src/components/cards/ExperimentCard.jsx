import { useId } from 'react'

/**
 * Renders a distinct, lightweight SVG/CSS laboratory visualization
 * for each experimental concept so every card has its own visual identity.
 */
function ExperimentVisual({ visualType }) {
  const spatialGlowId = useId()

  switch (visualType) {
    case 'spatial-lab':
      return (
        <svg
          viewBox="0 0 320 160"
          className="h-full w-full"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <radialGradient id={spatialGlowId} cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#22d3ee" stopOpacity="0.35" />
              <stop offset="65%" stopColor="#7c3aed" stopOpacity="0.15" />
              <stop offset="100%" stopColor="#05070d" stopOpacity="0" />
            </radialGradient>
          </defs>
          <circle cx="160" cy="80" r="64" fill={`url(#${spatialGlowId})`} />
          <ellipse
            cx="160"
            cy="80"
            rx="86"
            ry="28"
            transform="rotate(-18 160 80)"
            stroke="#22d3ee"
            strokeOpacity="0.5"
            strokeWidth="1.2"
          />
          <ellipse
            cx="160"
            cy="80"
            rx="78"
            ry="24"
            transform="rotate(24 160 80)"
            stroke="#8b5cf6"
            strokeOpacity="0.55"
            strokeWidth="1.2"
          />
          <polygon
            points="160,26 206,62 192,118 128,118 114,62"
            fill="rgba(17, 24, 43, 0.72)"
            stroke="#e2e8f0"
            strokeOpacity="0.5"
            strokeWidth="1.2"
          />
          <polygon
            points="160,26 206,62 160,84 114,62"
            fill="rgba(34, 211, 238, 0.16)"
            stroke="#22d3ee"
            strokeOpacity="0.6"
            strokeWidth="1"
          />
          <circle cx="160" cy="84" r="4.5" fill="#22d3ee" />
        </svg>
      )

    case 'interface-systems':
      return (
        <svg
          viewBox="0 0 320 160"
          className="h-full w-full"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* Precision layout guides */}
          <line x1="36" y1="22" x2="36" y2="138" stroke="rgba(148,163,184,0.22)" strokeDasharray="3 3" />
          <line x1="284" y1="22" x2="284" y2="138" stroke="rgba(148,163,184,0.22)" strokeDasharray="3 3" />
          <line x1="24" y1="42" x2="296" y2="42" stroke="rgba(148,163,184,0.18)" />

          {/* Modular UI token blocks */}
          <rect
            x="48"
            y="30"
            width="104"
            height="46"
            rx="8"
            fill="rgba(139, 92, 246, 0.16)"
            stroke="#8b5cf6"
            strokeOpacity="0.6"
            strokeWidth="1.2"
          />
          <rect x="60" y="42" width="44" height="6" rx="3" fill="#e2e8f0" fillOpacity="0.7" />
          <rect x="60" y="54" width="76" height="4" rx="2" fill="#94a3b8" fillOpacity="0.45" />

          <rect
            x="164"
            y="30"
            width="108"
            height="98"
            rx="8"
            fill="rgba(17, 24, 43, 0.78)"
            stroke="rgba(226, 232, 240, 0.3)"
            strokeWidth="1.2"
          />
          <rect x="178" y="46" width="80" height="10" rx="4" fill="#22d3ee" fillOpacity="0.28" />
          <rect x="178" y="66" width="60" height="6" rx="3" fill="#e2e8f0" fillOpacity="0.5" />
          <rect x="178" y="80" width="80" height="6" rx="3" fill="#94a3b8" fillOpacity="0.35" />
          <rect x="178" y="100" width="46" height="14" rx="4" fill="#7c3aed" fillOpacity="0.75" />

          <rect
            x="48"
            y="86"
            width="104"
            height="42"
            rx="8"
            fill="rgba(6, 182, 212, 0.12)"
            stroke="#22d3ee"
            strokeOpacity="0.45"
            strokeWidth="1.2"
          />
          <circle cx="66" cy="107" r="7" fill="#22d3ee" fillOpacity="0.8" />
          <rect x="82" y="102" width="54" height="4" rx="2" fill="#e2e8f0" fillOpacity="0.6" />
          <rect x="82" y="110" width="38" height="4" rx="2" fill="#94a3b8" fillOpacity="0.4" />
        </svg>
      )

    case 'web-architecture':
      return (
        <svg
          viewBox="0 0 320 160"
          className="h-full w-full"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* Network conduits */}
          <path
            d="M72 80 L160 40 L248 80 L160 120 Z"
            stroke="rgba(34, 211, 238, 0.45)"
            strokeWidth="1.2"
          />
          <line x1="72" y1="80" x2="248" y2="80" stroke="rgba(148, 163, 184, 0.3)" strokeDasharray="4 4" />
          <line x1="160" y1="40" x2="160" y2="120" stroke="rgba(139, 92, 246, 0.4)" />

          {/* Architecture nodes */}
          <rect x="52" y="66" width="40" height="28" rx="6" fill="#0b1020" stroke="#94a3b8" strokeOpacity="0.55" />
          <circle cx="72" cy="80" r="4" fill="#e2e8f0" />

          <rect x="136" y="24" width="48" height="30" rx="6" fill="#11182b" stroke="#22d3ee" strokeOpacity="0.75" />
          <circle cx="160" cy="39" r="4.5" fill="#22d3ee" />

          <rect x="136" y="106" width="48" height="30" rx="6" fill="#11182b" stroke="#8b5cf6" strokeOpacity="0.75" />
          <circle cx="160" cy="121" r="4.5" fill="#8b5cf6" />

          <rect x="228" y="66" width="40" height="28" rx="6" fill="#0b1020" stroke="#22d3ee" strokeOpacity="0.6" />
          <circle cx="248" cy="80" r="4" fill="#22d3ee" />
        </svg>
      )

    case 'intelligent-workflows':
    default:
      return (
        <svg
          viewBox="0 0 320 160"
          className="h-full w-full"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* Curved workflow paths */}
          <path
            d="M52 80 C100 80, 108 42, 160 42 C212 42, 220 80, 268 80"
            stroke="#8b5cf6"
            strokeOpacity="0.65"
            strokeWidth="1.5"
          />
          <path
            d="M52 80 C100 80, 108 118, 160 118 C212 118, 220 80, 268 80"
            stroke="#22d3ee"
            strokeOpacity="0.55"
            strokeWidth="1.5"
          />
          <line x1="52" y1="80" x2="268" y2="80" stroke="rgba(226, 232, 240, 0.25)" strokeDasharray="3 4" />

          {/* Input trigger node */}
          <circle cx="52" cy="80" r="14" fill="#11182b" stroke="#e2e8f0" strokeOpacity="0.55" />
          <circle cx="52" cy="80" r="4.5" fill="#e2e8f0" />

          {/* Branching logic nodes */}
          <rect x="134" y="28" width="52" height="28" rx="14" fill="#0b1020" stroke="#8b5cf6" strokeOpacity="0.8" />
          <circle cx="160" cy="42" r="4" fill="#8b5cf6" />

          <rect x="134" y="104" width="52" height="28" rx="14" fill="#0b1020" stroke="#22d3ee" strokeOpacity="0.8" />
          <circle cx="160" cy="118" r="4" fill="#22d3ee" />

          {/* Output execution node */}
          <circle cx="268" cy="80" r="16" fill="#11182b" stroke="#22d3ee" strokeOpacity="0.85" />
          <circle cx="268" cy="80" r="5" fill="#22d3ee" />
        </svg>
      )
  }
}

/**
 * Reusable laboratory experiment card used on both the Homepage and Portfolio page.
 */
function ExperimentCard({ experiment }) {
  const { code, title, category, status, accent, visualType, summary, stack } =
    experiment

  const isCyan = accent === 'cyan'

  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-lab-border bg-lab-surface/65 backdrop-blur-sm transition-colors duration-200 hover:border-lab-cyan/50 hover:bg-lab-navy/85">
      {/* Top Specimen Viewport */}
      <div className="relative h-44 w-full overflow-hidden border-b border-lab-border bg-lab-obsidian/80 p-3 sm:h-48 lg:h-52">
        {/* Subtle coordinate grid inside viewport */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-30"
          style={{
            backgroundImage:
              'linear-gradient(to right, rgba(148, 163, 184, 0.08) 1px, transparent 1px), linear-gradient(to bottom, rgba(148, 163, 184, 0.08) 1px, transparent 1px)',
            backgroundSize: '24px 24px',
          }}
        />

        {/* Corner reticles */}
        <span
          aria-hidden="true"
          className="absolute top-2.5 left-2.5 h-3 w-3 border-t border-l border-lab-silver/35"
        />
        <span
          aria-hidden="true"
          className="absolute right-2.5 bottom-2.5 h-3 w-3 border-r border-b border-lab-silver/35"
        />

        {/* Telemetry bar */}
        <div className="relative z-10 flex items-center justify-between gap-2 font-mono text-[11px] tracking-widest uppercase">
          <span className={isCyan ? 'text-lab-cyan-glow' : 'text-lab-violet-glow'}>
            {code}
          </span>
          <span className="rounded border border-lab-border bg-lab-navy/85 px-2 py-0.5 text-[10px] text-lab-silver">
            {status}
          </span>
        </div>

        {/* Distinct SVG visualization */}
        <div
          aria-hidden="true"
          className="relative z-10 flex h-[calc(100%-1.5rem)] w-full items-center justify-center transition-transform duration-300 group-hover:scale-[1.03]"
        >
          <ExperimentVisual visualType={visualType} />
        </div>
      </div>

      {/* Card Body */}
      <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
        <div>
          <span className="font-mono text-[11px] tracking-widest text-lab-muted uppercase">
            {category}
          </span>

          <h3 className="mt-2 font-display text-lg font-bold text-white transition-colors duration-200 group-hover:text-lab-cyan-glow sm:text-xl lg:text-2xl">
            {title}
          </h3>

          <p className="mt-2.5 text-sm leading-relaxed text-lab-muted sm:mt-3 sm:text-base">
            {summary}
          </p>
        </div>

        {/* Technology tags */}
        <ul
          aria-label={`${title} technologies`}
          className="mt-5 flex flex-wrap gap-1.5 border-t border-lab-border pt-4 sm:mt-6 sm:gap-2"
        >
          {stack.map((tech) => (
            <li
              key={tech}
              className="rounded-md border border-lab-border bg-lab-obsidian/65 px-2.5 py-1 font-mono text-[11px] text-lab-silver/90"
            >
              {tech}
            </li>
          ))}
        </ul>
      </div>
    </article>
  )
}

export default ExperimentCard
