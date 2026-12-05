import { Link } from 'react-router-dom'

const footerLinks = [
  { name: 'Home', path: '/' },
  { name: 'Services', path: '/services' },
  { name: 'About', path: '/about' },
  { name: 'Portfolio', path: '/portfolio' },
  { name: 'Contact', path: '/contact' },
]

function Footer() {
  return (
    <footer className="border-t border-lab-border bg-lab-obsidian px-6 py-10 text-center">
      <div className="mx-auto max-w-7xl">
        <Link
          to="/"
          className="font-display text-xl font-bold tracking-widest text-white"
        >
          DEVINTCO<span className="text-lab-violet-glow">.</span>
        </Link>

        <p className="mt-3 text-sm text-lab-muted">
          Exploring the boundaries of technology and creativity.
        </p>

        <nav
          aria-label="Footer navigation"
          className="mt-6 flex flex-wrap items-center justify-center gap-6"
        >
          {footerLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              className="text-sm text-lab-muted transition-colors hover:text-lab-cyan-glow"
            >
              {link.name}
            </Link>
          ))}
        </nav>

        <p className="mt-6 font-mono text-xs text-lab-muted/75">
          © 2026 DEVINTCO. All rights reserved.
        </p>
      </div>
    </footer>
  )
}

export default Footer
