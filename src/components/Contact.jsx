import { useState } from 'react'
import { FaWhatsapp, FaPhone, FaEnvelope, FaAirbnb } from 'react-icons/fa'
import { Icon } from './icons'
import Reveal from './Reveal'
import contact from '../data/contact.json'

export default function Contact() {
  const [open, setOpen] = useState(null)

  return (
    <section id="contact" className="relative overflow-hidden bg-white py-24 md:py-32">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute top-0 left-1/2 h-px w-2/3 -translate-x-1/2 bg-gradient-to-r from-transparent via-sand-deep/40 to-transparent" />
      </div>

      <div className="relative mx-auto max-w-7xl px-6 md:px-10">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <Reveal>
              <div className="mb-5 flex items-center gap-3">
                <span className="h-px w-10 bg-teal" />
                <span className="text-[11px] uppercase tracking-[0.32em] text-teal">Stay With Us</span>
              </div>
            </Reveal>
            <Reveal delay={80}>
              <h2 className="font-heading text-3xl leading-[1.15] text-ocean md:text-4xl lg:text-5xl">
                Plan your <em className="not-italic bg-gradient-to-br from-teal to-rose-deep bg-clip-text text-transparent">Konkan</em> escape
              </h2>
            </Reveal>
            <Reveal delay={160}>
              <p className="mt-4 text-base text-dark/65 md:text-[17px]">
                Reach out directly for best rates, group bookings, or longer stays. Or book instantly on Airbnb.
              </p>
            </Reveal>

            <div className="mt-10 space-y-3">
              {[
                { href: `https://wa.me/${(contact.whatsapp || '').replace(/\D/g, '')}`,  label: 'WhatsApp', value: contact.whatsapp, IconC: FaWhatsapp, tone: 'sage', ext: true },
                { href: `tel:${(contact.phone || '').replace(/\s/g, '')}`,                label: 'Phone',    value: contact.phone,    IconC: FaPhone,    tone: 'teal' },
                { href: `mailto:${contact.email}`,                                        label: 'Email',    value: contact.email,    IconC: FaEnvelope, tone: 'rose' },
              ].map((it, i) => (
                <Reveal key={it.label} delay={i * 80}>
                  <a
                    href={it.href}
                    target={it.ext ? '_blank' : undefined}
                    rel={it.ext ? 'noopener' : undefined}
                    className="group flex items-center gap-4 rounded-2xl border border-sand-deep/30 bg-gradient-to-br from-white to-sand/20 p-5 transition-all duration-500 hover:-translate-y-0.5 hover:border-teal/30 hover:shadow-xl hover:shadow-ocean/5"
                  >
                    <div className={`flex h-12 w-12 items-center justify-center rounded-full transition-all duration-500 ${
                      it.tone === 'sage' ? 'bg-sage/20 text-sage group-hover:bg-sage group-hover:text-white' :
                      it.tone === 'teal' ? 'bg-teal/15 text-teal group-hover:bg-teal group-hover:text-white' :
                                            'bg-rose/30 text-ocean group-hover:bg-rose-deep group-hover:text-white'
                    }`}>
                      <it.IconC className="text-xl" />
                    </div>
                    <div className="flex-1">
                      <div className="text-[11px] uppercase tracking-[0.32em] text-dark/50">{it.label}</div>
                      <div className="font-medium text-dark">{it.value}</div>
                    </div>
                    <span className="text-dark/30 transition-all duration-300 group-hover:translate-x-1 group-hover:text-teal">→</span>
                  </a>
                </Reveal>
              ))}

              <Reveal delay={320}>
                <a
                  href={contact.airbnb_url}
                  target="_blank"
                  rel="noopener"
                  className="group relative flex items-center gap-4 overflow-hidden rounded-2xl bg-gradient-to-br from-ocean to-teal p-5 text-white shadow-lg shadow-ocean/15 transition-all duration-500 hover:shadow-2xl hover:shadow-ocean/30"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-white/15 backdrop-blur-md">
                    <FaAirbnb className="text-2xl" />
                  </div>
                  <div className="flex-1">
                    <div className="text-[11px] uppercase tracking-[0.32em] text-white/70">Or book instantly</div>
                    <div className="font-medium">View on Airbnb</div>
                  </div>
                  <span className="transition-transform duration-300 group-hover:translate-x-1">↗</span>
                  <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/15 to-transparent transition-transform duration-1000 group-hover:translate-x-full" />
                </a>
              </Reveal>
            </div>
          </div>

          <div className="lg:col-span-7">
            <Reveal>
              <div className="mb-5 flex items-center gap-3">
                <span className="h-px w-10 bg-teal" />
                <span className="text-[11px] uppercase tracking-[0.32em] text-teal">Frequently Asked</span>
              </div>
            </Reveal>

            <ul className="divide-y divide-sand-deep/30">
              {contact.faqs.map((f, i) => (
                <Reveal key={i} delay={i * 60}>
                  <li>
                    <button
                      onClick={() => setOpen(open === i ? null : i)}
                      className="flex w-full items-center gap-4 py-5 text-left transition-colors hover:text-ocean"
                      aria-expanded={open === i}
                    >
                      <div className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full transition-all duration-300 ${
                        open === i ? 'bg-gradient-to-br from-teal to-ocean text-white shadow-md' : 'bg-teal/10 text-teal'
                      }`}>
                        <Icon name={f.icon} className="text-sm" />
                      </div>
                      <span className="flex-1 font-medium text-dark">{f.question}</span>
                      <span className={`text-2xl text-teal transition-transform duration-300 ${open === i ? 'rotate-45' : ''}`}>+</span>
                    </button>
                    <div
                      className={`grid transition-all duration-500 ease-out ${
                        open === i ? 'grid-rows-[1fr] opacity-100 pb-5' : 'grid-rows-[0fr] opacity-0'
                      }`}
                    >
                      <div className="overflow-hidden">
                        <p className="pl-14 text-dark/70">{f.answer}</p>
                      </div>
                    </div>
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
