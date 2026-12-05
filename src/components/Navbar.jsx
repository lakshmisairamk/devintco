import { Link, NavLink } from 'react-router-dom'

const navLinks = [
  { name: 'Home', path: '/' },
  { name: 'Services', path: '/services' },
  { name: 'About', path: '/about' },
  { name: 'Portfolio', path: '/portfolio' },
  { name: 'Contact', path: '/contact' },
]

function Navbar() {
  return (
    <header className="w-full border-b border-lab-border bg-lab-obsidian">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-lg focus:border focus:border-lab-cyan-glow focus:bg-lab-navy focus:px-4 focus:py-2 focus:font-mono focus:text-xs focus:tracking-wider focus:text-white focus:uppercase"
      >
        Skip to main content
      </a>

      <nav aria-label="Primary navigation" className="px-6 py-5">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-5">
          <Link
            to="/"
            className="font-display text-2xl font-bold tracking-widest text-white"
          >
            DEVINTCO<span className="text-lab-violet-glow">.</span>
          </Link>

          <div className="flex flex-wrap items-center gap-6">
            {navLinks.map((link) => (
              <NavLink
                key={link.path}
                to={link.path}
                className={({ isActive }) =>
                  `text-sm transition-colors ${
                    isActive
                      ? 'text-lab-violet-glow'
                      : 'text-lab-muted hover:text-white'
                  }`
                }
              >
                {link.name}
              </NavLink>
            ))}
          </div>
        </div>
      </nav>
    </header>
  )
}

export default Navbar
