import { useEffect, useState } from 'react'
import Logo from './Logo'
import { useActiveSection } from '../hooks/useReveal'

const LINKS = [
  { href: '#intro',     id: 'intro',     label: 'The Villa' },
  { href: '#amenities', id: 'amenities', label: 'Spaces' },
  { href: '#gallery',   id: 'gallery',   label: 'Gallery' },
  { href: '#location',  id: 'location',  label: 'Konkan' },
  { href: '#contact',   id: 'contact',   label: 'Contact' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const active = useActiveSection(['top', ...LINKS.map(l => l.id)])

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <>
      {/* Top scrim — ensures navbar text is readable over any hero image */}
      {!scrolled && (
        <div className="pointer-events-none fixed inset-x-0 top-0 z-40 h-32 bg-gradient-to-b from-black/60 via-black/20 to-transparent" />
      )}

      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
          scrolled
            ? 'bg-white/90 backdrop-blur-md shadow-[0_1px_0_rgba(45,72,116,0.08)]'
            : 'bg-transparent'
        }`}
      >
        <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-3.5 md:px-10 md:py-4">
          <a href="#top" className="group">
            <Logo inverted={!scrolled} />
          </a>

          <ul className="hidden items-center gap-1 md:flex">
            {LINKS.map(l => {
              const isActive = active === l.id
              return (
                <li key={l.href}>
                  <a
                    href={l.href}
                    className={`relative inline-flex items-center rounded-full px-4 py-2 text-sm font-medium transition-all duration-300 ${
                      scrolled
                        ? isActive ? 'text-ocean' : 'text-dark/70 hover:text-ocean'
                        : isActive
                          ? 'text-white [text-shadow:0_1px_6px_rgba(0,0,0,0.55)]'
                          : 'text-white/90 hover:text-white [text-shadow:0_1px_6px_rgba(0,0,0,0.55)]'
                    }`}
                  >
                    <span className="relative z-10">{l.label}</span>
                    <span
                      className={`absolute inset-0 rounded-full transition-all duration-300 ${
                        isActive
                          ? scrolled ? 'bg-sand/80' : 'bg-white/15 backdrop-blur'
                          : 'bg-transparent'
                      }`}
                    />
                  </a>
                </li>
              )
            })}
            <li>
              <a
                href="#contact"
                className="group relative ml-3 inline-flex items-center gap-1.5 overflow-hidden rounded-full bg-gradient-to-br from-ocean to-teal px-5 py-2 text-sm font-medium text-white shadow-md transition-all hover:shadow-xl hover:shadow-ocean/20"
              >
                <span>Enquire</span>
                <span className="transition-transform duration-300 group-hover:translate-x-0.5">→</span>
                <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/20 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
              </a>
            </li>
          </ul>

          <button
            className="md:hidden"
            onClick={() => setOpen(o => !o)}
            aria-label="Menu"
            aria-expanded={open}
          >
            <div className="flex flex-col gap-1.5">
              <span className={`block h-0.5 w-6 rounded-full transition-all ${scrolled ? 'bg-dark' : 'bg-white'} ${open ? 'translate-y-2 rotate-45' : ''}`} />
              <span className={`block h-0.5 w-6 rounded-full transition-all ${scrolled ? 'bg-dark' : 'bg-white'} ${open ? 'opacity-0' : ''}`} />
              <span className={`block h-0.5 w-6 rounded-full transition-all ${scrolled ? 'bg-dark' : 'bg-white'} ${open ? '-translate-y-2 -rotate-45' : ''}`} />
            </div>
          </button>
        </nav>

        <div
          className={`overflow-hidden bg-white/95 backdrop-blur-md md:hidden ${
            open ? 'max-h-96' : 'max-h-0'
          } transition-all duration-300`}
        >
          <ul className="flex flex-col gap-1 px-6 py-4">
            {LINKS.map(l => (
              <li key={l.href}>
                <a
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className={`block rounded-lg px-3 py-2.5 text-base transition-colors ${
                    active === l.id ? 'bg-sand/60 text-ocean' : 'text-dark/80 hover:bg-sand/40'
                  }`}
                >
                  {l.label}
                </a>
              </li>
            ))}
            <li>
              <a
                href="#contact"
                onClick={() => setOpen(false)}
                className="mt-2 inline-flex items-center gap-1.5 rounded-full bg-gradient-to-br from-ocean to-teal px-5 py-2.5 text-sm font-medium text-white"
              >
                Enquire →
              </a>
            </li>
          </ul>
        </div>
      </header>
    </>
  )
}
