import { useState } from 'react'
import { Icon } from './icons'
import data from '../data/amenities.json'

export default function Amenities() {
  const [active, setActive] = useState(0)
  const items = data.amenities
  const cur = items[active]

  return (
    <section id="amenities" className="relative bg-ocean text-white py-20 md:py-32 overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(218,185,177,0.12),transparent_50%)]" />
      <div className="relative mx-auto max-w-7xl px-6 md:px-10">
        <div className="mb-12 flex items-end justify-between gap-6 md:mb-16">
          <div>
            <div className="mb-4 flex items-center gap-3">
              <span className="h-px w-8 bg-rose" />
              <span className="text-xs uppercase tracking-[0.3em] text-rose">
                The Spaces
              </span>
            </div>
            <h2 className="font-heading text-3xl leading-[1.15] md:text-4xl lg:text-5xl">
              Made for slow stays
            </h2>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-7 lg:order-2">
            <div className="relative aspect-[4/3] overflow-hidden rounded-3xl">
              {items.map((a, i) => (
                <img
                  key={a.id}
                  src={a.image}
                  alt={a.title}
                  className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-700 ${
                    i === active ? 'opacity-100' : 'opacity-0'
                  }`}
                />
              ))}
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-dark/80 to-transparent p-8">
                <div className="text-xs uppercase tracking-widest text-rose/90">
                  {String(active + 1).padStart(2, '0')} / {String(items.length).padStart(2, '0')}
                </div>
                <h3 className="mt-2 font-heading text-2xl md:text-3xl">{cur.title}</h3>
                <p className="mt-2 max-w-xl text-white/80">{cur.description}</p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {cur.highlights.map(h => (
                    <span key={h} className="rounded-full border border-white/25 bg-white/10 px-3 py-1 text-xs backdrop-blur">
                      {h}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 lg:order-1">
            <ul className="space-y-1">
              {items.map((a, i) => (
                <li key={a.id}>
                  <button
                    onClick={() => setActive(i)}
                    className={`group flex w-full items-center gap-4 border-l-2 py-4 pl-5 pr-3 text-left transition-all ${
                      i === active
                        ? 'border-rose bg-white/5'
                        : 'border-white/10 hover:border-white/30 hover:bg-white/[0.03]'
                    }`}
                  >
                    <div
                      className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full transition-colors ${
                        i === active ? 'bg-rose text-ocean' : 'bg-white/10 text-white/70'
                      }`}
                    >
                      <Icon name={a.icon} className="text-sm" />
                    </div>
                    <div className="flex-1">
                      <div className={`font-medium ${i === active ? 'text-white' : 'text-white/80'}`}>
                        {a.title}
                      </div>
                    </div>
                    <span className={`text-lg transition-transform ${i === active ? 'translate-x-1 text-rose' : 'text-white/30 group-hover:text-white/50'}`}>
                      →
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
