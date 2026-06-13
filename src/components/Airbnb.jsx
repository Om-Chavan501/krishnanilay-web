import { FaAirbnb } from 'react-icons/fa'
import { Icon } from './icons'
import Reveal from './Reveal'
import data from '../data/airbnb.json'

export default function Airbnb() {
  return (
    <section id="airbnb" className="relative overflow-hidden bg-gradient-to-br from-sand/40 via-white to-rose/15 py-20 md:py-24">
      {/* ambient accents */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -top-32 right-1/4 h-80 w-80 rounded-full bg-rose/20 blur-3xl" />
        <div className="absolute -bottom-32 left-1/4 h-80 w-80 rounded-full bg-teal/10 blur-3xl" />
      </div>

      <div className="relative mx-auto max-w-7xl px-6 md:px-10">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">

          {/* Left: text + CTA */}
          <div className="lg:col-span-7">
            <Reveal>
              <div className="mb-5 flex items-center gap-3">
                <FaAirbnb className="text-[#FF385C] text-xl" />
                <span className="text-[11px] uppercase tracking-[0.32em] text-[#FF385C]">
                  {data.eyebrow}
                </span>
              </div>
            </Reveal>

            <Reveal delay={80}>
              <h2 className="font-heading text-3xl leading-[1.15] text-ocean md:text-4xl lg:text-5xl">
                {data.headline.split(' ').slice(0, -1).join(' ')}{' '}
                <em className="not-italic bg-gradient-to-br from-[#FF385C] to-rose-deep bg-clip-text text-transparent">
                  {data.headline.split(' ').slice(-1)}
                </em>
              </h2>
            </Reveal>

            <Reveal delay={160}>
              <p className="mt-4 max-w-xl text-base text-dark/65 md:text-[17px]">
                {data.subheadline}
              </p>
            </Reveal>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Reveal delay={240}>
                <a
                  href={data.url}
                  target="_blank"
                  rel="noopener"
                  className="group relative inline-flex items-center gap-2 overflow-hidden rounded-full bg-[#FF385C] px-7 py-3.5 text-sm font-medium text-white shadow-lg shadow-[#FF385C]/25 transition-all hover:shadow-2xl hover:shadow-[#FF385C]/40"
                >
                  <FaAirbnb className="text-xl" />
                  <span className="relative z-10">View Listing on Airbnb</span>
                  <span className="relative z-10 transition-transform duration-300 group-hover:translate-x-0.5">↗</span>
                  <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/20 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
                </a>
              </Reveal>
              <Reveal delay={300}>
                <a
                  href="#contact"
                  className="inline-flex items-center gap-2 rounded-full border border-ocean/25 px-6 py-3 text-sm font-medium text-ocean transition-all hover:bg-ocean hover:text-white"
                >
                  Or book direct
                  <span>→</span>
                </a>
              </Reveal>
            </div>
          </div>

          {/* Right: trust grid */}
          <div className="lg:col-span-5">
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              {data.trust_points.map((p, i) => (
                <Reveal key={p.label} delay={120 + i * 80}>
                  <div className="group flex items-start gap-3 rounded-2xl bg-white/80 p-4 ring-1 ring-sand-deep/30 backdrop-blur-sm transition-all duration-500 hover:-translate-y-0.5 hover:bg-white hover:ring-[#FF385C]/30 hover:shadow-xl hover:shadow-rose/20">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-rose/30 to-rose/10 text-ocean transition-all duration-500 group-hover:from-[#FF385C] group-hover:to-rose-deep group-hover:text-white">
                      <Icon name={p.icon} className="text-base" />
                    </div>
                    <div className="min-w-0">
                      <div className="text-[10px] uppercase tracking-[0.22em] text-dark/45">
                        {p.label}
                      </div>
                      <div className="mt-0.5 text-sm font-medium text-dark truncate">
                        {p.value}
                      </div>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  )
}
