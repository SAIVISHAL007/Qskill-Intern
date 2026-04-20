import { useState, useEffect } from 'react'
import Button from './Button'

const NAV_LINKS = [
  { label: 'Courses', href: '#courses' },
  { label: 'Practice', href: '#' },
  { label: 'Why Us', href: '#why-us' },
  { label: 'Testimonials', href: '#testimonials' },
  { label: 'Community', href: '#' },
]

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      id="navbar"
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'bg-ninja-darker/90 backdrop-blur-xl border-b border-white/10 shadow-xl shadow-black/20'
          : 'bg-transparent'
      }`}
    >
      <nav className="max-w-7xl mx-auto px-6 md:px-10 h-16 flex items-center justify-between">
        {/* Logo */}
        <a href="/" id="navbar-logo" className="flex items-center gap-2 group">
          <div className="w-8 h-8 bg-gradient-to-br from-ninja-orange to-yellow-400 rounded-lg flex items-center justify-center shadow-lg shadow-orange-500/30 group-hover:scale-110 transition-transform duration-300">
            <span className="text-white font-black text-sm">CN</span>
          </div>
          <span className="text-white font-extrabold text-xl tracking-tight">
            Coding<span className="gradient-text">Ninjas</span>
          </span>
        </a>

        {/* Desktop Links */}
        <ul className="hidden md:flex items-center gap-1">
          {NAV_LINKS.map((link) => (
            <li key={link.label}>
              <a
                href={link.href}
                id={`nav-link-${link.label.toLowerCase()}`}
                className="px-4 py-2 text-ninja-subtle font-medium hover:text-white hover:bg-white/10 rounded-lg transition-all duration-200 text-sm"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        {/* CTA Buttons */}
        <div className="hidden md:flex items-center gap-3">
          <Button id="navbar-login-btn" variant="ghost" size="sm" href="#">
            Log In
          </Button>
          <Button id="navbar-signup-btn" variant="primary" size="sm" href="#">
            Sign Up Free
          </Button>
        </div>

        {/* Hamburger */}
        <button
          id="navbar-hamburger"
          className="md:hidden text-ninja-subtle hover:text-white transition-colors p-2 rounded-lg hover:bg-white/10"
          onClick={() => setMenuOpen((o) => !o)}
          aria-label="Toggle mobile menu"
        >
          {menuOpen ? (
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          ) : (
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          )}
        </button>
      </nav>

      {/* Mobile Menu */}
      <div
        id="mobile-menu"
        className={`md:hidden transition-all duration-300 overflow-hidden ${
          menuOpen ? 'max-h-screen opacity-100' : 'max-h-0 opacity-0'
        }`}
      >
        <div className="bg-ninja-darker/95 backdrop-blur-xl border-b border-white/10 px-6 py-6 flex flex-col gap-3">
          {NAV_LINKS.map((link) => (
            <a
              key={link.label}
              href={link.href}
              id={`mobile-nav-${link.label.toLowerCase()}`}
              className="text-ninja-subtle hover:text-white py-2 px-3 rounded-lg hover:bg-white/10 transition-all font-medium"
              onClick={() => setMenuOpen(false)}
            >
              {link.label}
            </a>
          ))}
          <div className="flex flex-col gap-3 pt-3 border-t border-white/10">
            <Button id="mobile-login-btn" variant="outline" href="#" className="w-full justify-center">Log In</Button>
            <Button id="mobile-signup-btn" variant="primary" href="#" className="w-full justify-center">Sign Up Free</Button>
          </div>
        </div>
      </div>
    </header>
  )
}
