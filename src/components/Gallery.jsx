import { useState, useEffect } from 'react'
import Reveal from './Reveal'
import data from '../data/gallery.json'

const TABS = [
  { key: 'outdoor', label: 'Outdoor & Views' },
  { key: 'indoor',  label: 'Inside the Villa' },
]

const LAYOUTS = [
  'col-span-12 md:col-span-7 row-span-2',
  'col-span-12 md:col-span-5 row-span-1',
  'col-span-6  md:col-span-5 row-span-1',
  'col-span-6  md:col-span-4 row-span-1',
  'col-span-12 md:col-span-8 row-span-2',
  'col-span-6  md:col-span-4 row-span-1',
  'col-span-6  md:col-span-4 row-span-1',
  'col-span-12 md:col-span-4 row-span-1',
]

export default function Gallery() {
  const [tab, setTab] = useState('outdoor')
  const [lightbox, setLightbox] = useState(null)
  const items = data[tab]

  useEffect(() => {
    if (lightbox === null) return
    document.body.style.overflow = 'hidden'
    const onKey = (e) => {
      if (e.key === 'Escape')     setLightbox(null)
      if (e.key === 'ArrowRight') setLightbox(i => (i + 1) % items.length)
      if (e.key === 'ArrowLeft')  setLightbox(i => (i - 1 + items.length) % items.length)
    }
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKey)
    }
  }, [lightbox, items.length])

  return (
    <section id="gallery" className="relative bg-gradient-to-b from-white via-sand/20 to-white py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        <div className="mb-12 flex flex-col items-start gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <Reveal>
              <div className="mb-5 flex items-center gap-3">
                <span className="h-px w-10 bg-teal" />
                <span className="text-[11px] uppercase tracking-[0.32em] text-teal">Gallery</span>
              </div>
            </Reveal>
            <Reveal delay={80}>
              <h2 className="font-heading text-3xl leading-[1.15] text-ocean md:text-4xl lg:text-5xl">
                A look around
              </h2>
            </Reveal>
          </div>

          <Reveal delay={120}>
            <div className="flex gap-1 rounded-full bg-white p-1 shadow-sm ring-1 ring-sand-deep/20">
              {TABS.map(t => (
                <button
                  key={t.key}
                  onClick={() => setTab(t.key)}
                  className={`relative rounded-full px-5 py-2 text-sm font-medium transition-all duration-300 ${
                    tab === t.key
                      ? 'bg-gradient-to-br from-ocean to-teal text-white shadow-md'
                      : 'text-dark/70 hover:text-ocean'
                  }`}
                >
                  {t.label}
                </button>
              ))}
            </div>
          </Reveal>
        </div>

        <div key={tab} className="grid grid-cols-12 auto-rows-[180px] gap-3 md:auto-rows-[220px] md:gap-4">
          {items.map((it, i) => (
            <Reveal key={`${tab}-${i}`} delay={i * 50} className={`${LAYOUTS[i % LAYOUTS.length]}`}>
              <button
                onClick={() => setLightbox(i)}
                className="group relative h-full w-full overflow-hidden rounded-2xl ring-1 ring-sand-deep/20 transition-all duration-500 hover:ring-teal/40 hover:shadow-xl hover:shadow-ocean/10"
              >
                <img
                  src={it.image}
                  alt={it.title}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-dark/85 via-dark/0 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                <div className="absolute inset-x-0 bottom-0 translate-y-3 p-4 text-left opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
                  <div className="font-medium text-white">{it.title}</div>
                  <div className="text-xs text-white/80">{it.description}</div>
                </div>
                <span className="absolute right-3 top-3 grid h-7 w-7 place-items-center rounded-full bg-white/80 text-ocean opacity-0 backdrop-blur-md transition-opacity duration-300 group-hover:opacity-100">
                  ↗
                </span>
              </button>
            </Reveal>
          ))}
        </div>
      </div>

      {lightbox !== null && (
        <div
          className="fixed inset-0 z-[60] flex items-center justify-center bg-dark/95 p-4 backdrop-blur-sm"
          onClick={() => setLightbox(null)}
          style={{ animation: 'kn-rise 250ms ease-out' }}
        >
          <button
            onClick={(e) => { e.stopPropagation(); setLightbox(null) }}
            className="absolute right-6 top-6 grid h-10 w-10 place-items-center rounded-full border border-white/20 text-2xl text-white/70 transition hover:bg-white hover:text-ocean"
            aria-label="Close"
          >
            ×
          </button>
          <button
            onClick={(e) => { e.stopPropagation(); setLightbox(i => (i - 1 + items.length) % items.length) }}
            className="absolute left-4 grid h-12 w-12 place-items-center rounded-full border border-white/20 text-3xl text-white/70 transition hover:bg-white hover:text-ocean md:left-10"
          >
            ‹
          </button>
          <button
            onClick={(e) => { e.stopPropagation(); setLightbox(i => (i + 1) % items.length) }}
            className="absolute right-4 grid h-12 w-12 place-items-center rounded-full border border-white/20 text-3xl text-white/70 transition hover:bg-white hover:text-ocean md:right-10"
          >
            ›
          </button>
          <div
            className="flex max-h-[90vh] max-w-6xl flex-col items-center"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={items[lightbox].image}
              alt={items[lightbox].title}
              className="max-h-[78vh] w-auto rounded-xl object-contain shadow-2xl"
            />
            <div className="mt-5 text-center">
              <div className="font-heading text-2xl text-white">{items[lightbox].title}</div>
              <div className="text-sm text-white/60">{items[lightbox].description}</div>
              <div className="mt-2 text-[10px] uppercase tracking-[0.32em] text-rose/70">
                {String(lightbox + 1).padStart(2, '0')} / {String(items.length).padStart(2, '0')}
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  )
}
