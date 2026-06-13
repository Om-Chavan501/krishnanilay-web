import { useState, useEffect, useCallback } from 'react'
import { Icon } from './icons'
import Reveal from './Reveal'
import data from '../data/amenities.json'

export default function Amenities() {
  const [active, setActive] = useState(0)
  const items = data.amenities
  const cur = items[active]
  const n = items.length

  const next = useCallback(() => setActive(a => (a + 1) % n), [n])
  const prev = useCallback(() => setActive(a => (a - 1 + n) % n), [n])

  useEffect(() => {
    const onKey = (e) => {
      if (document.activeElement?.closest('#amenities')) {
        if (e.key === 'ArrowDown' || e.key === 'ArrowRight') next()
        if (e.key === 'ArrowUp'   || e.key === 'ArrowLeft')  prev()
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [next, prev])

  return (
    <section id="amenities" className="relative overflow-hidden bg-gradient-to-br from-ocean via-ocean-deep to-ocean text-white py-24 md:py-32">
      {/* ambient lighting */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_18%_25%,rgba(218,185,177,0.18),transparent_55%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_85%_85%,rgba(143,159,131,0.12),transparent_55%)]" />
      <div className="absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-white/5 to-transparent" />

      <div className="relative mx-auto max-w-7xl px-6 md:px-10">
        <div className="mb-14 flex items-end justify-between gap-6">
          <div>
            <Reveal>
              <div className="mb-5 flex items-center gap-3">
                <span className="h-px w-10 bg-rose" />
                <span className="text-[11px] uppercase tracking-[0.32em] text-rose">The Spaces</span>
              </div>
            </Reveal>
            <Reveal delay={80}>
              <h2 className="font-heading text-3xl leading-[1.15] md:text-4xl lg:text-5xl">
                Made for <em className="not-italic font-heading bg-gradient-to-br from-rose to-sand bg-clip-text text-transparent">slow stays</em>
              </h2>
            </Reveal>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-7 lg:order-2">
            <Reveal>
              <div className="relative aspect-[4/3] overflow-hidden rounded-3xl shadow-2xl shadow-ocean-deep/40 ring-1 ring-white/10">
                {items.map((a, i) => (
                  <img
                    key={a.id}
                    src={a.image}
                    alt={a.title}
                    loading="lazy"
                    className={`absolute inset-0 h-full w-full object-cover transition-all duration-1000 ease-out ${
                      i === active ? 'opacity-100 scale-100' : 'opacity-0 scale-105'
                    }`}
                  />
                ))}
                <div className="absolute inset-0 bg-gradient-to-t from-dark/85 via-dark/20 to-transparent" />
                <div
                  key={`caption-${active}`}
                  className="absolute inset-x-0 bottom-0 p-7 md:p-9"
                  style={{ animation: 'kn-rise 700ms cubic-bezier(0.22, 1, 0.36, 1) both' }}
                >
                  <div className="text-[10px] uppercase tracking-[0.32em] text-rose/95">
                    {String(active + 1).padStart(2, '0')} / {String(n).padStart(2, '0')}
                  </div>
                  <h3 className="mt-2 font-heading text-2xl md:text-3xl">{cur.title}</h3>
                  <p className="mt-2 max-w-xl text-sm text-white/80 md:text-base">{cur.description}</p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {cur.highlights.map(h => (
                      <span key={h} className="rounded-full border border-white/25 bg-white/10 px-3 py-1 text-[11px] backdrop-blur-md">
                        {h}
                      </span>
                    ))}
                  </div>
                </div>

                {/* arrow controls */}
                <div className="absolute right-5 top-5 flex gap-1.5">
                  <button
                    onClick={prev}
                    aria-label="Previous space"
                    className="grid h-9 w-9 place-items-center rounded-full border border-white/25 bg-white/10 text-white backdrop-blur-md transition-all hover:bg-white hover:text-ocean"
                  >
                    ‹
                  </button>
                  <button
                    onClick={next}
                    aria-label="Next space"
                    className="grid h-9 w-9 place-items-center rounded-full border border-white/25 bg-white/10 text-white backdrop-blur-md transition-all hover:bg-white hover:text-ocean"
                  >
                    ›
                  </button>
                </div>
              </div>
            </Reveal>
          </div>

          <div className="lg:col-span-5 lg:order-1">
            <ul className="space-y-1">
              {items.map((a, i) => (
                <Reveal key={a.id} delay={i * 60}>
                  <li>
                    <button
                      onClick={() => setActive(i)}
                      className={`group flex w-full items-center gap-4 border-l-2 py-4 pl-5 pr-3 text-left transition-all duration-300 ${
                        i === active
                          ? 'border-rose bg-gradient-to-r from-white/8 to-transparent'
                          : 'border-white/10 hover:border-white/40 hover:bg-white/[0.03]'
                      }`}
                    >
                      <div
                        className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full transition-all duration-300 ${
                          i === active
                            ? 'bg-rose text-ocean shadow-lg shadow-rose/30 scale-105'
                            : 'bg-white/10 text-white/65 group-hover:bg-white/15 group-hover:text-white'
                        }`}
                      >
                        <Icon name={a.icon} className="text-sm" />
                      </div>
                      <div className="flex-1">
                        <div className={`font-medium transition-colors ${i === active ? 'text-white' : 'text-white/75'}`}>
                          {a.title}
                        </div>
                      </div>
                      <span className={`text-lg transition-all duration-300 ${i === active ? 'translate-x-1 text-rose' : 'text-white/25 group-hover:text-white/50'}`}>
                        →
                      </span>
                    </button>
                  </li>
                </Reveal>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
