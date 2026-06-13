import Logo from './Logo'
import contact from '../data/contact.json'

export default function Footer() {
  return (
    <footer className="relative overflow-hidden bg-gradient-to-br from-dark via-ocean-deep to-dark text-white/80">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -top-32 left-1/4 h-64 w-64 rounded-full bg-teal/15 blur-3xl" />
        <div className="absolute -bottom-32 right-1/4 h-64 w-64 rounded-full bg-rose/10 blur-3xl" />
      </div>

      <div className="relative mx-auto max-w-7xl px-6 py-16 md:px-10">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-3">
          <div>
            <Logo inverted />
            <p className="mt-5 text-sm leading-relaxed text-white/55 max-w-xs">
              A coastal villa in Malgund, Ganpatipule — where the hills meet the Arabian Sea.
            </p>
          </div>

          <div>
            <div className="text-[11px] uppercase tracking-[0.32em] text-rose">Explore</div>
            <ul className="mt-4 space-y-2 text-sm">
              {[
                ['#intro', 'The Villa'],
                ['#amenities', 'Spaces'],
                ['#gallery', 'Gallery'],
                ['#location', 'The Konkan'],
                ['#contact', 'Contact'],
              ].map(([href, label]) => (
                <li key={href}>
                  <a href={href} className="group inline-flex items-center gap-2 text-white/75 transition-colors hover:text-white">
                    <span className="h-px w-0 bg-rose transition-all duration-300 group-hover:w-4" />
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <div className="text-[11px] uppercase tracking-[0.32em] text-rose">Reach Us</div>
            <ul className="mt-4 space-y-2 text-sm text-white/75">
              <li>{contact.address}</li>
              <li><a href={`tel:${(contact.phone||'').replace(/\s/g,'')}`} className="hover:text-white">{contact.phone}</a></li>
              <li><a href={`mailto:${contact.email}`} className="hover:text-white">{contact.email}</a></li>
              <li>
                <a href={contact.airbnb_url} target="_blank" rel="noopener" className="inline-flex items-center gap-1 hover:text-white">
                  Book on Airbnb <span>↗</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-start justify-between gap-3 border-t border-white/10 pt-6 text-xs text-white/40 md:flex-row md:items-center">
          <div>© {new Date().getFullYear()} KrishnaNilay Villa. All rights reserved.</div>
          <div className="tracking-wider">Malgund · Ganpatipule · Ratnagiri · Maharashtra</div>
        </div>
      </div>
    </footer>
  )
}
