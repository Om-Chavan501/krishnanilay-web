import contact from '../data/contact.json'

export default function Footer() {
  return (
    <footer className="bg-dark text-white/80">
      <div className="mx-auto max-w-7xl px-6 py-14 md:px-10">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-3">
          <div>
            <div className="flex items-baseline gap-2">
              <span className="font-heading text-3xl text-white">KrishnaNilay</span>
              <span className="text-[10px] uppercase tracking-[0.3em] text-rose">villa</span>
            </div>
            <p className="mt-3 text-sm leading-relaxed text-white/60">
              A coastal villa in Malgund, Ganpatipule — where the hills meet the Arabian Sea.
            </p>
          </div>

          <div>
            <div className="text-xs uppercase tracking-widest text-rose">Explore</div>
            <ul className="mt-4 space-y-2 text-sm">
              <li><a href="#intro"     className="hover:text-white">The Villa</a></li>
              <li><a href="#amenities" className="hover:text-white">Spaces</a></li>
              <li><a href="#gallery"   className="hover:text-white">Gallery</a></li>
              <li><a href="#location"  className="hover:text-white">The Konkan</a></li>
              <li><a href="#contact"   className="hover:text-white">Contact</a></li>
            </ul>
          </div>

          <div>
            <div className="text-xs uppercase tracking-widest text-rose">Reach Us</div>
            <ul className="mt-4 space-y-2 text-sm">
              <li>{contact.address}</li>
              <li><a href={`tel:${(contact.phone||'').replace(/\s/g,'')}`} className="hover:text-white">{contact.phone}</a></li>
              <li><a href={`mailto:${contact.email}`} className="hover:text-white">{contact.email}</a></li>
              <li>
                <a href={contact.airbnb_url} target="_blank" rel="noopener" className="hover:text-white">
                  Book on Airbnb →
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-3 border-t border-white/10 pt-6 text-xs text-white/40 md:flex-row md:items-center">
          <div>© {new Date().getFullYear()} KrishnaNilay Villa. All rights reserved.</div>
          <div>Malgund · Ganpatipule · Ratnagiri · Maharashtra</div>
        </div>
      </div>
    </footer>
  )
}
