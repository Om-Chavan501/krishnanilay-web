import { useState } from 'react'
import { FaWhatsapp, FaPhone, FaEnvelope, FaAirbnb } from 'react-icons/fa'
import { Icon } from './icons'
import contact from '../data/contact.json'

export default function Contact() {
  const [open, setOpen] = useState(null)

  return (
    <section id="contact" className="bg-white py-20 md:py-32">
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <div className="mb-4 flex items-center gap-3">
              <span className="h-px w-8 bg-teal" />
              <span className="text-xs uppercase tracking-[0.3em] text-teal">Stay With Us</span>
            </div>
            <h2 className="font-heading text-3xl leading-[1.15] text-ocean md:text-4xl lg:text-5xl">
              Plan your Konkan escape
            </h2>
            <p className="mt-4 text-base text-dark/65 md:text-[17px]">
              Reach out directly for best rates, group bookings, or longer stays.
              Or book instantly on Airbnb.
            </p>

            <div className="mt-10 space-y-4">
              <a
                href={`https://wa.me/${(contact.whatsapp || '').replace(/\D/g, '')}`}
                target="_blank"
                rel="noopener"
                className="group flex items-center gap-4 rounded-2xl border border-sand/80 bg-sand/20 p-5 transition-all hover:border-teal/40 hover:bg-white hover:shadow-lg"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-sage/20 text-sage transition-colors group-hover:bg-sage group-hover:text-white">
                  <FaWhatsapp className="text-xl" />
                </div>
                <div className="flex-1">
                  <div className="text-xs uppercase tracking-widest text-dark/50">WhatsApp</div>
                  <div className="font-medium text-dark">{contact.whatsapp}</div>
                </div>
                <span className="text-dark/30 transition-transform group-hover:translate-x-1 group-hover:text-teal">→</span>
              </a>

              <a
                href={`tel:${(contact.phone || '').replace(/\s/g, '')}`}
                className="group flex items-center gap-4 rounded-2xl border border-sand/80 bg-sand/20 p-5 transition-all hover:border-teal/40 hover:bg-white hover:shadow-lg"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-teal/15 text-teal transition-colors group-hover:bg-teal group-hover:text-white">
                  <FaPhone className="text-lg" />
                </div>
                <div className="flex-1">
                  <div className="text-xs uppercase tracking-widest text-dark/50">Phone</div>
                  <div className="font-medium text-dark">{contact.phone}</div>
                </div>
                <span className="text-dark/30 transition-transform group-hover:translate-x-1 group-hover:text-teal">→</span>
              </a>

              <a
                href={`mailto:${contact.email}`}
                className="group flex items-center gap-4 rounded-2xl border border-sand/80 bg-sand/20 p-5 transition-all hover:border-teal/40 hover:bg-white hover:shadow-lg"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-rose/30 text-ocean transition-colors group-hover:bg-rose group-hover:text-ocean">
                  <FaEnvelope className="text-lg" />
                </div>
                <div className="flex-1">
                  <div className="text-xs uppercase tracking-widest text-dark/50">Email</div>
                  <div className="font-medium text-dark">{contact.email}</div>
                </div>
                <span className="text-dark/30 transition-transform group-hover:translate-x-1 group-hover:text-teal">→</span>
              </a>

              <a
                href={contact.airbnb_url}
                target="_blank"
                rel="noopener"
                className="group flex items-center gap-4 rounded-2xl border-2 border-ocean bg-ocean p-5 text-white transition-all hover:bg-teal hover:border-teal hover:shadow-xl"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-white/15">
                  <FaAirbnb className="text-2xl" />
                </div>
                <div className="flex-1">
                  <div className="text-xs uppercase tracking-widest text-white/70">Or book instantly</div>
                  <div className="font-medium">View on Airbnb</div>
                </div>
                <span className="transition-transform group-hover:translate-x-1">→</span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="mb-4 text-xs uppercase tracking-widest text-teal">
              Frequently Asked
            </div>
            <ul className="divide-y divide-sand">
              {contact.faqs.map((f, i) => (
                <li key={i}>
                  <button
                    onClick={() => setOpen(open === i ? null : i)}
                    className="flex w-full items-center gap-4 py-5 text-left"
                  >
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-teal/10 text-teal">
                      <Icon name={f.icon} className="text-sm" />
                    </div>
                    <span className="flex-1 font-medium text-dark">{f.question}</span>
                    <span className={`text-2xl text-teal transition-transform ${open === i ? 'rotate-45' : ''}`}>+</span>
                  </button>
                  <div
                    className={`grid transition-all duration-300 ${
                      open === i ? 'grid-rows-[1fr] opacity-100 pb-5' : 'grid-rows-[0fr] opacity-0'
                    }`}
                  >
                    <div className="overflow-hidden">
                      <p className="pl-14 text-dark/70">{f.answer}</p>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
