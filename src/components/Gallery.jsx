import { useState, useEffect } from 'react'
import data from '../data/gallery.json'

const TABS = [
  { key: 'outdoor', label: 'Outdoor & Views' },
  { key: 'indoor',  label: 'Inside the Villa' },
]

export default function Gallery() {
  const [tab, setTab] = useState('outdoor')
  const [lightbox, setLightbox] = useState(null)
  const items = data[tab]

  useEffect(() => {
    if (lightbox === null) return
    const onKey = (e) => {
      if (e.key === 'Escape') setLightbox(null)
      if (e.key === 'ArrowRight') setLightbox(i => (i + 1) % items.length)
      if (e.key === 'ArrowLeft')  setLightbox(i => (i - 1 + items.length) % items.length)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [lightbox, items.length])

  return (
    <section id="gallery" className="bg-white py-20 md:py-32">
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        <div className="mb-10 flex flex-col items-start gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <div className="mb-4 flex items-center gap-3">
              <span className="h-px w-8 bg-teal" />
              <span className="text-xs uppercase tracking-[0.3em] text-teal">Gallery</span>
            </div>
            <h2 className="font-heading text-3xl leading-[1.15] text-ocean md:text-4xl lg:text-5xl">
              A look around
            </h2>
          </div>

          <div className="flex gap-1 rounded-full bg-sand/40 p-1">
            {TABS.map(t => (
              <button
                key={t.key}
                onClick={() => setTab(t.key)}
                className={`rounded-full px-5 py-2 text-sm font-medium transition-all ${
                  tab === t.key ? 'bg-ocean text-white shadow-md' : 'text-dark/70 hover:text-ocean'
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-12 auto-rows-[180px] md:auto-rows-[220px] gap-3 md:gap-4">
          {items.map((it, i) => {
            const layouts = [
              'col-span-12 md:col-span-7 row-span-2',
              'col-span-12 md:col-span-5 row-span-1',
              'col-span-6  md:col-span-5 row-span-1',
              'col-span-6  md:col-span-4 row-span-1',
              'col-span-12 md:col-span-8 row-span-2',
              'col-span-6  md:col-span-4 row-span-1',
              'col-span-6  md:col-span-4 row-span-1',
              'col-span-12 md:col-span-4 row-span-1',
            ]
            return (
              <button
                key={i}
                onClick={() => setLightbox(i)}
                className={`group relative overflow-hidden rounded-2xl ${layouts[i % layouts.length]}`}
              >
                <img
                  src={it.image}
                  alt={it.title}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-dark/70 via-dark/0 to-transparent opacity-0 transition-opacity group-hover:opacity-100" />
                <div className="absolute inset-x-0 bottom-0 translate-y-2 p-4 text-left opacity-0 transition-all group-hover:translate-y-0 group-hover:opacity-100">
                  <div className="font-medium text-white">{it.title}</div>
                  <div className="text-xs text-white/80">{it.description}</div>
                </div>
              </button>
            )
          })}
        </div>
      </div>

      {lightbox !== null && (
        <div
          className="fixed inset-0 z-[60] flex items-center justify-center bg-dark/95 p-4"
          onClick={() => setLightbox(null)}
        >
          <button
            onClick={(e) => { e.stopPropagation(); setLightbox(null) }}
            className="absolute right-6 top-6 text-3xl text-white/70 hover:text-white"
            aria-label="Close"
          >
            ×
          </button>
          <button
            onClick={(e) => { e.stopPropagation(); setLightbox(i => (i - 1 + items.length) % items.length) }}
            className="absolute left-4 text-4xl text-white/50 hover:text-white md:left-10"
          >
            ‹
          </button>
          <button
            onClick={(e) => { e.stopPropagation(); setLightbox(i => (i + 1) % items.length) }}
            className="absolute right-4 text-4xl text-white/50 hover:text-white md:right-10"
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
              className="max-h-[78vh] w-auto rounded-lg object-contain"
            />
            <div className="mt-4 text-center">
              <div className="font-heading text-2xl text-white">{items[lightbox].title}</div>
              <div className="text-sm text-white/60">{items[lightbox].description}</div>
            </div>
          </div>
        </div>
      )}
    </section>
  )
}
