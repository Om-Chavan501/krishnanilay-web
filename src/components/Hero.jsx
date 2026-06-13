import { useEffect, useState } from 'react'
import hero from '../data/hero.json'

export default function Hero() {
  const [i, setI] = useState(0)
  const slides = hero.slides

  useEffect(() => {
    const t = setInterval(() => setI(prev => (prev + 1) % slides.length), 6000)
    return () => clearInterval(t)
  }, [slides.length])

  return (
    <section id="top" className="relative h-screen w-full overflow-hidden">
      {slides.map((s, idx) => (
        <div
          key={idx}
          className={`absolute inset-0 transition-opacity duration-[1500ms] ease-out ${
            idx === i ? 'opacity-100' : 'opacity-0'
          }`}
        >
          <img
            src={s.image}
            alt={s.title}
            className={`h-full w-full object-cover transition-transform duration-[8000ms] ease-out ${
              idx === i ? 'scale-110' : 'scale-100'
            }`}
          />
          <div className="absolute inset-0 bg-gradient-to-b from-dark/30 via-dark/20 to-dark/70" />
        </div>
      ))}

      <div className="relative z-10 mx-auto flex h-full max-w-7xl flex-col justify-end px-6 pb-22 md:px-10 md:pb-28">
        <div className="max-w-3xl">
          <div className="mb-4 flex items-center gap-3">
            <span className="h-px w-12 bg-rose" />
            <span className="text-xs uppercase tracking-[0.3em] text-rose/90">
              Malgund · Ganpatipule
            </span>
          </div>
          {slides.map((s, idx) => (
            <div
              key={idx}
              className={`transition-all duration-1000 ${
                idx === i ? 'translate-y-0 opacity-100' : 'absolute translate-y-6 opacity-0'
              }`}
            >
              {idx === i && (
                <>
                  <h1 className="font-heading text-4xl leading-[1.1] text-white md:text-5xl lg:text-6xl">
                    {s.title}
                  </h1>
                  <p className="mt-4 max-w-xl text-base text-white/85 md:text-lg">
                    {s.subtitle}
                  </p>
                </>
              )}
            </div>
          ))}

          <div className="mt-10 flex flex-wrap items-center gap-4">
            <a
              href="#contact"
              className="rounded-full bg-white px-7 py-3 text-sm font-medium text-ocean transition-all hover:bg-sand hover:shadow-2xl"
            >
              Enquire Directly
            </a>
            <a
              href="https://www.airbnb.co.in/rooms/1323919523022165771"
              target="_blank"
              rel="noopener"
              className="rounded-full border border-white/40 bg-white/5 px-7 py-3 text-sm font-medium text-white backdrop-blur transition-all hover:bg-white/15"
            >
              View on Airbnb →
            </a>
          </div>
        </div>

        <div className="absolute bottom-8 right-6 flex gap-2 md:right-10">
          {slides.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setI(idx)}
              className={`h-1 transition-all duration-500 ${
                idx === i ? 'w-12 bg-white' : 'w-6 bg-white/40'
              }`}
              aria-label={`Slide ${idx + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
