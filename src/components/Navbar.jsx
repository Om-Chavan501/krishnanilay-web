import { useEffect, useState } from 'react'

const LINKS = [
  { href: '#intro',     label: 'The Villa' },
  { href: '#amenities', label: 'Spaces' },
  { href: '#gallery',   label: 'Gallery' },
  { href: '#location',  label: 'Konkan' },
  { href: '#contact',   label: 'Contact' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'bg-white/85 backdrop-blur-md shadow-[0_1px_0_rgba(45,72,116,0.08)]'
          : 'bg-transparent'
      }`}
    >
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 md:px-10">
        <a href="#top" className="flex items-baseline gap-1.5">
          <span
            className={`font-heading text-2xl md:text-[26px] tracking-tight transition-colors ${
              scrolled ? 'text-ocean' : 'text-white'
            }`}
          >
            KrishnaNilay
          </span>
          <span
            className={`text-[10px] uppercase tracking-[0.25em] transition-colors ${
              scrolled ? 'text-teal' : 'text-white/70'
            }`}
          >
            villa
          </span>
        </a>

        <ul className="hidden items-center gap-8 md:flex">
          {LINKS.map(l => (
            <li key={l.href}>
              <a
                href={l.href}
                className={`text-sm font-medium transition-colors ${
                  scrolled ? 'text-dark/80 hover:text-ocean' : 'text-white/90 hover:text-white'
                }`}
              >
                {l.label}
              </a>
            </li>
          ))}
          <li>
            <a
              href="#contact"
              className="rounded-full bg-ocean px-5 py-2 text-sm font-medium text-white transition-all hover:bg-teal hover:shadow-lg"
            >
              Enquire
            </a>
          </li>
        </ul>

        <button
          className="md:hidden"
          onClick={() => setOpen(o => !o)}
          aria-label="Menu"
        >
          <div className="flex flex-col gap-1.5">
            <span className={`block h-px w-6 transition-all ${scrolled ? 'bg-dark' : 'bg-white'} ${open ? 'translate-y-2 rotate-45' : ''}`} />
            <span className={`block h-px w-6 transition-all ${scrolled ? 'bg-dark' : 'bg-white'} ${open ? 'opacity-0' : ''}`} />
            <span className={`block h-px w-6 transition-all ${scrolled ? 'bg-dark' : 'bg-white'} ${open ? '-translate-y-2 -rotate-45' : ''}`} />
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
                className="block py-2 text-base text-dark/80"
              >
                {l.label}
              </a>
            </li>
          ))}
          <li>
            <a
              href="#contact"
              onClick={() => setOpen(false)}
              className="mt-2 inline-block rounded-full bg-ocean px-5 py-2 text-sm text-white"
            >
              Enquire
            </a>
          </li>
        </ul>
      </div>
    </header>
  )
}
