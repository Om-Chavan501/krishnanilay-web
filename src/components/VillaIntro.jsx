import { Icon } from './icons'
import intro from '../data/villa-intro.json'

export default function VillaIntro() {
  return (
    <section id="intro" className="bg-white py-20 md:py-32">
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        <div className="grid grid-cols-1 gap-16 lg:grid-cols-12 lg:gap-20">
          <div className="lg:col-span-5">
            <div className="sticky top-28">
              <div className="mb-4 flex items-center gap-3">
                <span className="h-px w-8 bg-teal" />
                <span className="text-xs uppercase tracking-[0.3em] text-teal">
                  The Villa
                </span>
              </div>
              <h2 className="font-heading text-3xl leading-[1.15] text-ocean md:text-4xl lg:text-[40px]">
                {intro.quote}
              </h2>
              <div className="mt-8 h-px w-full bg-gradient-to-r from-sand to-transparent" />
              <div className="mt-8 grid grid-cols-2 gap-6">
                {intro.stats.map(s => (
                  <div key={s.label}>
                    <div className="font-heading text-3xl text-ocean md:text-4xl">
                      {s.value}
                    </div>
                    <div className="mt-1 text-xs uppercase tracking-wider text-dark/60">
                      {s.label} <span className="text-dark/40">· {s.sub}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="space-y-5 text-base leading-relaxed text-dark/75 md:text-[17px]">
              {intro.paragraphs.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>

            <div className="mt-14 grid grid-cols-1 gap-4 sm:grid-cols-2">
              {intro.usp_items.map(u => (
                <div
                  key={u.title}
                  className="group flex items-start gap-4 rounded-2xl border border-sand/60 bg-sand/20 p-5 transition-all hover:border-teal/40 hover:bg-white hover:shadow-lg"
                >
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-ocean/10 text-ocean transition-colors group-hover:bg-ocean group-hover:text-white">
                    <Icon name={u.icon} className="text-lg" />
                  </div>
                  <div>
                    <div className="font-medium text-dark">{u.title}</div>
                    <div className="mt-1 text-sm text-dark/60">{u.description}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
