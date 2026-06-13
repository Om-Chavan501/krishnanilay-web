import { useState } from 'react'
import { Icon } from './icons'
import Reveal from './Reveal'
import loc from '../data/location.json'

export default function Location() {
  const [cat, setCat] = useState(0)

  return (
    <section id="location" className="relative overflow-hidden bg-gradient-to-b from-white via-teal-50/40 to-sand/30 py-24 md:py-32">
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute top-1/4 -left-32 h-96 w-96 rounded-full bg-teal/10 blur-3xl" />
        <div className="absolute bottom-0 -right-32 h-96 w-96 rounded-full bg-rose/15 blur-3xl" />
      </div>

      <div className="relative mx-auto max-w-7xl px-6 md:px-10">
        <div className="mb-14 max-w-3xl">
          <Reveal>
            <div className="mb-5 flex items-center gap-3">
              <span className="h-px w-10 bg-teal" />
              <span className="text-[11px] uppercase tracking-[0.32em] text-teal">The Konkan</span>
            </div>
          </Reveal>
          <Reveal delay={80}>
            <h2 className="font-heading text-3xl leading-[1.15] text-ocean md:text-4xl lg:text-5xl">
              The coast at your <em className="not-italic bg-gradient-to-br from-teal to-rose-deep bg-clip-text text-transparent">doorstep</em>
            </h2>
          </Reveal>
          <Reveal delay={160}>
            <p className="mt-4 text-base text-dark/65 md:text-[17px]">{loc.address}</p>
          </Reveal>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:gap-8">
          <Reveal className="lg:col-span-7">
            <div className="relative h-[420px] overflow-hidden rounded-3xl shadow-2xl shadow-ocean/10 ring-1 ring-sand-deep/30 md:h-[540px]">
              <iframe
                title="Map"
                src={loc.google_map.embed}
                className="absolute inset-0 h-full w-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
              {/* corner label */}
              <a
                href={loc.google_map.url}
                target="_blank"
                rel="noopener"
                className="group absolute bottom-5 right-5 inline-flex items-center gap-2 rounded-full bg-white/95 px-4 py-2 text-xs font-medium text-ocean shadow-lg backdrop-blur-md transition-all hover:bg-ocean hover:text-white"
              >
                Open in Maps
                <span className="transition-transform group-hover:translate-x-0.5">↗</span>
              </a>
            </div>
          </Reveal>

          <Reveal delay={120} className="lg:col-span-5">
            <div className="rounded-3xl bg-white p-7 shadow-xl shadow-ocean/5 ring-1 ring-sand-deep/20 md:p-8">
              <div className="mb-4 text-[11px] uppercase tracking-[0.32em] text-teal">
                Distances
              </div>
              <ul className="divide-y divide-sand/70">
                {loc.distances.map((d) => (
                  <li key={d.place} className="group flex items-center gap-4 py-3.5 transition-colors hover:bg-sand/10 rounded-lg -mx-2 px-2">
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-teal/15 to-teal/5 text-teal transition-all group-hover:scale-110 group-hover:from-teal group-hover:to-ocean group-hover:text-white">
                      <Icon name={d.icon} className="text-base" />
                    </div>
                    <div className="flex-1">
                      <div className="text-sm font-medium text-dark">{d.place}</div>
                      <div className="text-xs text-dark/50">{d.time}</div>
                    </div>
                    <div className="font-heading text-lg text-ocean">{d.distance}</div>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>

        <div className="mt-20">
          <Reveal>
            <div className="mb-6 flex flex-wrap gap-2">
              {loc.nearby_attractions.map((c, i) => (
                <button
                  key={c.category}
                  onClick={() => setCat(i)}
                  className={`rounded-full px-4 py-2 text-sm transition-all duration-300 ${
                    cat === i
                      ? 'bg-gradient-to-br from-ocean to-teal text-white shadow-md shadow-ocean/20'
                      : 'border border-dark/15 bg-white text-dark/70 hover:border-ocean/40 hover:text-ocean'
                  }`}
                >
                  {c.category}
                </button>
              ))}
            </div>
          </Reveal>

          <div key={cat} className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
            {loc.nearby_attractions[cat].items.map((a, i) => (
              <Reveal key={a.name} delay={i * 80}>
                <div className="group h-full rounded-2xl border border-sand-deep/30 bg-white p-5 transition-all duration-500 hover:-translate-y-1 hover:border-teal/40 hover:shadow-xl hover:shadow-ocean/10">
                  <div className="flex items-start justify-between">
                    <div className="flex h-11 w-11 items-center justify-center rounded-full bg-gradient-to-br from-rose/40 to-rose/15 text-ocean transition-all duration-500 group-hover:from-rose group-hover:to-rose-deep group-hover:text-white">
                      <Icon name={a.icon} className="text-lg" />
                    </div>
                    <span className="rounded-full bg-teal-50 px-2.5 py-1 text-[11px] font-medium text-teal">{a.distance}</span>
                  </div>
                  <h4 className="mt-4 font-heading text-xl text-ocean">{a.name}</h4>
                  <p className="mt-1 text-sm text-dark/65">{a.description}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>

        <div className="mt-20">
          <Reveal>
            <div className="mb-6 text-[11px] uppercase tracking-[0.32em] text-teal">
              Getting Here
            </div>
          </Reveal>
          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            {loc.travel_options.map((t, i) => (
              <Reveal key={t.type} delay={i * 80}>
                <div className="group h-full rounded-2xl bg-white p-6 shadow-sm ring-1 ring-sand-deep/20 transition-all duration-500 hover:shadow-xl hover:shadow-ocean/10 hover:ring-teal/30">
                  <div className="flex items-center gap-3 text-ocean transition-colors group-hover:text-teal">
                    <div className="grid h-11 w-11 place-items-center rounded-xl bg-gradient-to-br from-ocean/10 to-teal/5 transition-all group-hover:from-ocean group-hover:to-teal group-hover:text-white">
                      <Icon name={t.icon} className="text-xl" />
                    </div>
                    <span className="font-heading text-xl">{t.type}</span>
                  </div>
                  <div className="mt-3 text-sm font-medium text-dark/80">{t.time}</div>
                  <div className="text-xs text-dark/50">{t.note}</div>
                  <p className="mt-3 text-sm text-dark/65">{t.details}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
