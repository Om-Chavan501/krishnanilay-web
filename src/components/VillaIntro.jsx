import { Icon } from './icons'
import Reveal from './Reveal'
import intro from '../data/villa-intro.json'

export default function VillaIntro() {
  return (
    <section id="intro" className="relative bg-white py-24 md:py-32">
      {/* soft top fade from white to white (separator) + ambient blob */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -top-32 left-1/3 h-96 w-96 rounded-full bg-rose/15 blur-3xl" />
        <div className="absolute bottom-0 right-0 h-80 w-80 rounded-full bg-teal/10 blur-3xl" />
      </div>

      <div className="relative mx-auto max-w-7xl px-6 md:px-10">
        <div className="grid grid-cols-1 gap-16 lg:grid-cols-12 lg:gap-20">
          <div className="lg:col-span-5">
            <div className="sticky top-28">
              <Reveal>
                <div className="mb-5 flex items-center gap-3">
                  <span className="h-px w-10 bg-teal" />
                  <span className="text-[11px] uppercase tracking-[0.32em] text-teal">
                    The Villa
                  </span>
                </div>
              </Reveal>
              <Reveal delay={80}>
                <h2 className="font-heading text-3xl leading-[1.15] text-ocean md:text-4xl lg:text-[42px]">
                  <span className="bg-gradient-to-br from-ocean to-teal bg-clip-text text-transparent">
                    {intro.quote}
                  </span>
                </h2>
              </Reveal>

              <Reveal delay={160}>
                <div className="mt-8 h-px w-full bg-gradient-to-r from-sand via-rose/60 to-transparent" />
              </Reveal>

              <div className="mt-8 grid grid-cols-2 gap-6">
                {intro.stats.map((s, i) => (
                  <Reveal key={s.label} delay={200 + i * 80}>
                    <div className="group">
                      <div className="font-heading text-3xl text-ocean transition-colors group-hover:text-teal md:text-4xl">
                        {s.value}
                      </div>
                      <div className="mt-1 text-[11px] uppercase tracking-widest text-dark/55">
                        {s.label} <span className="text-dark/35">· {s.sub}</span>
                      </div>
                    </div>
                  </Reveal>
                ))}
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="space-y-5 text-base leading-relaxed text-dark/75 md:text-[17px]">
              {intro.paragraphs.map((p, i) => (
                <Reveal key={i} delay={i * 90}>
                  <p>{p}</p>
                </Reveal>
              ))}
            </div>

            <div className="mt-14 grid grid-cols-1 gap-4 sm:grid-cols-2">
              {intro.usp_items.map((u, i) => (
                <Reveal key={u.title} delay={100 + i * 70}>
                  <div className="group relative flex items-start gap-4 overflow-hidden rounded-2xl border border-sand/70 bg-gradient-to-br from-white to-sand/30 p-5 transition-all duration-500 hover:-translate-y-0.5 hover:border-teal/30 hover:shadow-xl hover:shadow-ocean/5">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-ocean/8 text-ocean transition-all duration-500 group-hover:bg-gradient-to-br group-hover:from-ocean group-hover:to-teal group-hover:text-white group-hover:shadow-md">
                      <Icon name={u.icon} className="text-lg" />
                    </div>
                    <div className="relative">
                      <div className="font-medium text-dark">{u.title}</div>
                      <div className="mt-1 text-sm text-dark/60">{u.description}</div>
                    </div>
                    <span className="pointer-events-none absolute right-4 top-4 text-teal/0 transition-all duration-500 group-hover:text-teal group-hover:translate-x-0.5">→</span>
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
