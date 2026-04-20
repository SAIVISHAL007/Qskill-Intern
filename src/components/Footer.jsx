const FOOTER_LINKS = {
  Company: [
    { label: 'About Us', href: '#' },
    { label: 'Careers', href: '#' },
    { label: 'Press Release', href: '#' },
    { label: 'Privacy Policy', href: '#' },
    { label: 'Terms & Conditions', href: '#' },
    { label: 'Bug Bounty', href: '#' },
  ],
  Products: [
    { label: 'Job Bootcamp', href: '#' },
    { label: 'Code 360', href: '#' },
    { label: 'Professional Certifications', href: '#' },
    { label: 'Student Certifications', href: '#' },
    { label: 'GenAI Courses', href: '#' },
  ],
  Community: [
    { label: '10X Club', href: '#' },
    { label: 'Student Chapters', href: '#' },
    { label: 'Hire from Us', href: '#' },
    { label: 'Reviews', href: '#' },
  ],
  Support: [
    { label: 'Help Center', href: '#' },
    { label: 'Contact Us', href: '#' },
    { label: '1800-123-3598', href: 'tel:18001233598' },
    { label: 'contact@codingninjas.com', href: 'mailto:contact@codingninjas.com' },
  ],
}

const SOCIALS = [
  {
    label: 'Twitter / X',
    href: '#',
    icon: (
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.746l7.73-8.835L1.254 2.25H8.08l4.253 5.622zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    ),
  },
  {
    label: 'LinkedIn',
    href: '#',
    icon: (
      <path d="M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-2-2 2 2 0 00-2 2v7h-4v-7a6 6 0 016-6zM2 9h4v12H2z M4 6a2 2 0 100-4 2 2 0 000 4z" />
    ),
  },
  {
    label: 'YouTube',
    href: '#',
    icon: (
      <path d="M22.54 6.42a2.78 2.78 0 00-1.95-1.96C18.88 4 12 4 12 4s-6.88 0-8.59.46A2.78 2.78 0 001.46 6.42 29 29 0 001 12a29 29 0 00.46 5.58 2.78 2.78 0 001.95 1.95C5.12 20 12 20 12 20s6.88 0 8.59-.47a2.78 2.78 0 001.95-1.95A29 29 0 0023 12a29 29 0 00-.46-5.58zM9.75 15.02V8.98L15.5 12l-5.75 3.02z" />
    ),
  },
  {
    label: 'Instagram',
    href: '#',
    icon: (
      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
    ),
  },
]

export default function Footer() {
  return (
    <footer id="footer" className="bg-ninja-darker border-t border-white/10">
      {/* Main footer grid */}
      <div className="max-w-7xl mx-auto px-6 md:px-10 py-14 grid grid-cols-2 md:grid-cols-4 gap-10">
        {Object.entries(FOOTER_LINKS).map(([category, links]) => (
          <div key={category}>
            <h4 className="text-white font-bold mb-5 text-sm uppercase tracking-widest">
              {category}
            </h4>
            <ul className="space-y-3">
              {links.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    id={`footer-${link.label.replace(/\s+/g, '-').toLowerCase().slice(0, 20)}`}
                    className="text-ninja-muted hover:text-ninja-orange transition-colors duration-200 text-sm"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/10 max-w-7xl mx-auto px-6 md:px-10 py-6 flex flex-col md:flex-row items-center justify-between gap-4">
        {/* Logo */}
        <a href="/" id="footer-logo" className="flex items-center gap-2">
          <div className="w-7 h-7 bg-gradient-to-br from-ninja-orange to-yellow-400 rounded-lg flex items-center justify-center">
            <span className="text-white font-black text-xs">CN</span>
          </div>
          <span className="text-white font-extrabold text-lg">
            Coding<span className="gradient-text">Ninjas</span>
          </span>
        </a>

        <p className="text-ninja-muted text-sm">
          © {new Date().getFullYear()} Coding Ninjas. All rights reserved.
        </p>

        {/* Social Icons */}
        <div className="flex items-center gap-4">
          {SOCIALS.map((s) => (
            <a
              key={s.label}
              href={s.href}
              id={`social-${s.label.toLowerCase().split(' ')[0]}`}
              aria-label={s.label}
              className="text-ninja-muted hover:text-ninja-orange transition-colors duration-200 hover:scale-125 transform"
            >
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                {s.icon}
              </svg>
            </a>
          ))}
        </div>
      </div>
    </footer>
  )
}
