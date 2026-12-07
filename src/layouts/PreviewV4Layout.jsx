import { NavLink, Outlet } from 'react-router-dom'

const previewLinks = [
  { label: '01 Home', to: '/preview-v4/home' },
  { label: '02 Services', to: '/preview-v4/services' },
  { label: '03 About', to: '/preview-v4/about' },
  { label: '04 Portfolio', to: '/preview-v4/portfolio' },
  { label: '05 Contact', to: '/preview-v4/contact' },
]

/**
 * Isolated Phase 4 preview switcher bar rendered above the previewed page.
 */
export default function PreviewV4Layout() {
  return (
    <>
      <div className="border-b border-lab-border bg-lab-navy/90 px-4 py-2.5 backdrop-blur-md sm:px-6">
        <div className="mx-auto flex max-w-7xl flex-col gap-2.5 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between sm:gap-3">
          <span className="font-mono text-[11px] tracking-widest text-lab-cyan-glow uppercase">
            PHASE 4 PREVIEW // ISOLATED IDENTITIES
          </span>
          <nav
            aria-label="Phase 4 preview switcher"
            className="flex flex-wrap items-center gap-1.5 sm:gap-2"
          >
            {previewLinks.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) =>
                  `rounded-md border px-2.5 py-1.5 font-mono text-[11px] tracking-wider whitespace-nowrap uppercase transition-colors sm:py-1 ${
                    isActive
                      ? 'border-lab-cyan-glow/75 bg-lab-obsidian text-lab-cyan-glow'
                      : 'border-lab-border bg-lab-surface/50 text-lab-muted hover:text-white'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>
        </div>
      </div>

      <Outlet />
    </>
  )
}
