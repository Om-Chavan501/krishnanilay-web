import { useState } from 'react'
import { Icon } from './icons'
import loc from '../data/location.json'

export default function Location() {
  const [cat, setCat] = useState(0)

  return (
    <section id="location" className="bg-sand/30 py-20 md:py-32">
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        <div className="mb-12 max-w-3xl">
          <div className="mb-4 flex items-center gap-3">
            <span className="h-px w-8 bg-teal" />
            <span className="text-xs uppercase tracking-[0.3em] text-teal">The Konkan</span>
          </div>
          <h2 className="font-heading text-3xl leading-[1.15] text-ocean md:text-4xl lg:text-5xl">
            The coast at your doorstep
          </h2>
          <p className="mt-4 text-base text-dark/65 md:text-[17px]">{loc.address}</p>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-7">
            <div className="relative h-[420px] overflow-hidden rounded-3xl shadow-xl md:h-[520px]">
              <iframe
                title="Map"
                src={loc.google_map.embed}
                className="absolute inset-0 h-full w-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-3xl bg-white p-6 shadow-md md:p-8">
              <div className="mb-4 text-xs uppercase tracking-widest text-teal">
                Distances
              </div>
              <ul className="divide-y divide-sand/60">
                {loc.distances.map((d) => (
                  <li key={d.place} className="flex items-center gap-4 py-3.5">
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-teal/10 text-teal">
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
          </div>
        </div>

        <div className="mt-16">
          <div className="mb-6 flex flex-wrap gap-2">
            {loc.nearby_attractions.map((c, i) => (
              <button
                key={c.category}
                onClick={() => setCat(i)}
                className={`rounded-full px-4 py-2 text-sm transition-all ${
                  cat === i
                    ? 'bg-ocean text-white shadow-md'
                    : 'border border-dark/15 bg-white text-dark/70 hover:border-ocean/40 hover:text-ocean'
                }`}
              >
                {c.category}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
            {loc.nearby_attractions[cat].items.map(a => (
              <div
                key={a.name}
                className="group rounded-2xl border border-sand/80 bg-white p-5 transition-all hover:-translate-y-1 hover:border-teal/40 hover:shadow-xl"
              >
                <div className="flex items-start justify-between">
                  <div className="flex h-11 w-11 items-center justify-center rounded-full bg-rose/30 text-ocean">
                    <Icon name={a.icon} className="text-lg" />
                  </div>
                  <span className="text-xs font-medium text-teal">{a.distance}</span>
                </div>
                <h4 className="mt-4 font-heading text-xl text-ocean">{a.name}</h4>
                <p className="mt-1 text-sm text-dark/65">{a.description}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-16">
          <div className="mb-6 text-xs uppercase tracking-widest text-teal">
            Getting Here
          </div>
          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            {loc.travel_options.map(t => (
              <div key={t.type} className="rounded-2xl bg-white p-6 shadow-sm">
                <div className="flex items-center gap-3 text-ocean">
                  <Icon name={t.icon} className="text-2xl" />
                  <span className="font-heading text-xl">{t.type}</span>
                </div>
                <div className="mt-3 text-sm font-medium text-dark/80">{t.time}</div>
                <div className="text-xs text-dark/50">{t.note}</div>
                <p className="mt-3 text-sm text-dark/65">{t.details}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
