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
        <nav className="w-full border-b border-white/10 bg-[#080A12] px-6 py-5">
            <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-5">

                <Link to="/" className="text-2xl font-bold tracking-widest text-white">
                    DEVINTCO<span className="text-violet-400">.</span>
                </Link>

                <div className="flex flex-wrap items-center gap-6">
                    {navLinks.map((link) => (
                        <NavLink
                            key={link.path}
                            to={link.path}
                            className={({ isActive }) =>
                                `text-sm transition-colors ${isActive
                                    ? 'text-violet-400'
                                    : 'text-gray-400 hover:text-white'
                                }`
                            }
                        >
                            {link.name}
                        </NavLink>
                    ))}
                </div>

            </div>
        </nav>
    )
}

export default Navbar