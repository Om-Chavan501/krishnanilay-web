import { useEffect, useState, useCallback } from 'react'
import hero from '../data/hero.json'

export default function Hero() {
  const [i, setI] = useState(0)
  const [paused, setPaused] = useState(false)
  const slides = hero.slides
  const n = slides.length

  const next = useCallback(() => setI(p => (p + 1) % n), [n])
  const prev = useCallback(() => setI(p => (p - 1 + n) % n), [n])

  useEffect(() => {
    if (paused) return
    const t = setInterval(next, 6500)
    return () => clearInterval(t)
  }, [next, paused])

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'ArrowRight') next()
      if (e.key === 'ArrowLeft')  prev()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [next, prev])

  return (
    <section
      id="top"
      className="relative h-screen w-full overflow-hidden"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      {slides.map((s, idx) => (
        <div
          key={idx}
          className={`absolute inset-0 transition-opacity duration-[1600ms] ease-out ${
            idx === i ? 'opacity-100' : 'opacity-0'
          }`}
        >
          <img
            src={s.image}
            alt={s.title}
            className={`h-full w-full object-cover transition-transform duration-[9000ms] ease-out ${
              idx === i ? 'scale-110' : 'scale-100'
            }`}
          />
          {/* dramatic gradient: dark bottom for legibility, soft top scrim for navbar */}
          <div className="absolute inset-0 bg-gradient-to-b from-dark/40 via-dark/15 to-dark/85" />
          <div className="absolute inset-0 bg-gradient-to-tr from-ocean/30 via-transparent to-transparent" />
        </div>
      ))}

      <div className="relative z-10 mx-auto flex h-full max-w-7xl flex-col justify-end px-6 pb-24 md:px-10 md:pb-32">
        <div className="max-w-3xl">
          <div
            key={`eyebrow-${i}`}
            className="mb-5 flex items-center gap-3 animate-in"
            style={{ animation: 'kn-rise 800ms cubic-bezier(0.22, 1, 0.36, 1) both' }}
          >
            <span className="h-px w-14 bg-rose" />
            <span className="text-[11px] uppercase tracking-[0.32em] text-rose/95">
              Malgund · Ganpatipule
            </span>
          </div>

          <div className="relative min-h-[120px] md:min-h-[180px]">
            {slides.map((s, idx) => (
              <div
                key={idx}
                className="absolute inset-0 transition-all duration-700"
                style={{
                  opacity: idx === i ? 1 : 0,
                  transform: idx === i ? 'translateY(0)' : 'translateY(20px)',
                  pointerEvents: idx === i ? 'auto' : 'none',
                }}
              >
                <h1 className="font-heading text-4xl leading-[1.05] text-white md:text-5xl lg:text-6xl">
                  {s.title}
                </h1>
                <p className="mt-4 max-w-xl text-base text-white/85 md:text-lg">
                  {s.subtitle}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-10 flex flex-wrap items-center gap-4">
            <a
              href="https://www.airbnb.co.in/rooms/1323919523022165771"
              target="_blank"
              rel="noopener"
              className="group relative overflow-hidden rounded-full bg-white px-7 py-3 text-sm font-medium text-ocean shadow-lg transition-all hover:shadow-2xl hover:shadow-white/20"
            >
              <span className="relative z-10 flex items-center gap-2">
                View on Airbnb
                <span className="transition-transform duration-300 group-hover:translate-x-1">↗</span>
              </span>
              <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-sand via-rose to-sand transition-transform duration-700 group-hover:translate-x-0" />
            </a>
            <a
              href="#contact"
              className="rounded-full border border-white/40 bg-white/5 px-7 py-3 text-sm font-medium text-white backdrop-blur transition-all hover:border-white/70 hover:bg-white/15"
            >
              Enquire Directly →
            </a>
          </div>
        </div>

        {/* Arrow controls + indicator dots */}
        <div className="absolute bottom-8 right-6 flex items-center gap-4 md:right-10">
          <div className="flex gap-2">
            {slides.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setI(idx)}
                className={`h-[2px] transition-all duration-500 ${
                  idx === i ? 'w-10 bg-white' : 'w-5 bg-white/35 hover:bg-white/60'
                }`}
                aria-label={`Slide ${idx + 1}`}
              />
            ))}
          </div>
          <div className="ml-4 flex gap-1.5">
            <button
              onClick={prev}
              aria-label="Previous slide"
              className="grid h-10 w-10 place-items-center rounded-full border border-white/30 text-white transition-all hover:border-white hover:bg-white hover:text-ocean"
            >
              ‹
            </button>
            <button
              onClick={next}
              aria-label="Next slide"
              className="grid h-10 w-10 place-items-center rounded-full border border-white/30 text-white transition-all hover:border-white hover:bg-white hover:text-ocean"
            >
              ›
            </button>
          </div>
        </div>

        {/* Scroll cue */}
        <div className="absolute bottom-8 left-6 hidden items-center gap-3 text-white/60 md:left-10 md:flex">
          <span className="text-[10px] uppercase tracking-[0.3em]">Scroll</span>
          <span className="relative h-10 w-px bg-white/30 overflow-hidden">
            <span
              className="absolute inset-x-0 top-0 h-4 bg-white/80"
              style={{ animation: 'kn-scroll 2.2s ease-in-out infinite' }}
            />
          </span>
        </div>
      </div>
    </section>
  )
}
