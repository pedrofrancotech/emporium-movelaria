import { useState, type ChangeEvent, type FormEvent } from 'react'
import {
  ArrowUpRight,
  Check,
  Clock,
  Instagram,
  Mail,
  MapPin,
  Phone,
} from 'lucide-react'
import { WhatsAppIcon } from '@/components/ui/Icons'
import { Reveal } from '@/components/ui/Reveal'
import { business } from '@/data/content'
import { buildWhatsAppUrl, whatsappMessages } from '@/lib/utils'

interface ContactFormState {
  name: string
  phone: string
  message: string
}

const emptyForm: ContactFormState = {
  name: '',
  phone: '',
  message: '',
}

export function Contact() {
  const [form, setForm] = useState<ContactFormState>(emptyForm)
  const [emailOpened, setEmailOpened] = useState(false)

  const handleChange = (
    event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    const { name, value } = event.target
    setForm((current) => ({ ...current, [name]: value }))
    if (emailOpened) setEmailOpened(false)
  }

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()

    const subject = `Novo contato pelo site — ${form.name}`
    const body = [
      `Nome: ${form.name}`,
      `Telefone: ${form.phone}`,
      '',
      form.message,
    ].join('\n')

    window.location.href = `mailto:${business.email}?subject=${encodeURIComponent(
      subject,
    )}&body=${encodeURIComponent(body)}`
    setEmailOpened(true)
  }

  return (
    <section id="contato" className="bg-luxury-cream py-24 md:py-32">
      <div className="shell">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
          <Reveal className="lg:col-span-7">
            <div className="flex items-center gap-4">
              <span aria-hidden="true" className="h-px w-10 bg-accent-gold" />
              <p className="eyebrow">Visite ou fale conosco</p>
            </div>
            <h2 className="mt-6 max-w-2xl text-balance font-display text-[clamp(2.6rem,5.2vw,4.8rem)] font-light leading-[1.02] tracking-[-0.01em]">
              Vamos desenhar o seu{' '}
              <em className="font-light italic">próximo ambiente.</em>
            </h2>
          </Reveal>

          <Reveal delay={0.12} className="lg:col-span-4 lg:col-start-9">
            <p className="max-w-sm text-pretty text-sm font-light leading-relaxed text-neutral-gray">
              Conte sua ideia, envie uma referência ou marque uma visita ao
              ateliê. A primeira conversa é sempre sem compromisso.
            </p>
            <p className="mt-5 flex items-center gap-2 text-[10px] uppercase tracking-[0.18em] text-neutral-gray/80">
              <span aria-hidden="true" className="h-1 w-1 rounded-full bg-accent-gold" />
              Resposta em até 1 dia útil
            </p>
          </Reveal>
        </div>

        <Reveal
          delay={0.1}
          className="mt-14 grid overflow-hidden border border-luxury-black/10 md:mt-16 lg:grid-cols-2"
        >
          <div className="flex flex-col">
            <div className="relative min-h-[360px] flex-1 bg-sand sm:min-h-[420px]">
              <iframe
                title={`Mapa com a localização do ateliê ${business.name}`}
                src={business.mapsEmbedUrl}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
                className="absolute inset-0 h-full w-full grayscale-[20%] transition-[filter] duration-700 hover:grayscale-0"
              />
            </div>

            <div className="bg-espresso px-7 py-8 text-luxury-cream md:px-9 md:py-10">
              <div className="grid gap-8 sm:grid-cols-2">
                <div className="flex gap-3">
                  <MapPin
                    className="mt-0.5 h-4 w-4 shrink-0 text-accent-gold"
                    strokeWidth={1.25}
                    aria-hidden="true"
                  />
                  <div>
                    <p className="text-[10px] font-medium uppercase tracking-[0.22em] text-luxury-cream/45">
                      O ateliê
                    </p>
                    <p className="mt-3 text-xs font-light leading-relaxed text-luxury-cream/70">
                      {business.address}
                    </p>
                    <a
                      href={business.mapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-3 inline-flex items-center gap-1.5 text-[10px] uppercase tracking-[0.16em] text-luxury-cream/80 underline decoration-luxury-cream/30 underline-offset-4 transition-colors hover:text-accent-gold"
                    >
                      Como chegar
                      <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                    </a>
                  </div>
                </div>

                <div className="flex gap-3">
                  <Clock
                    className="mt-0.5 h-4 w-4 shrink-0 text-accent-gold"
                    strokeWidth={1.25}
                    aria-hidden="true"
                  />
                  <div>
                    <p className="text-[10px] font-medium uppercase tracking-[0.22em] text-luxury-cream/45">
                      Horários
                    </p>
                    <p className="mt-3 text-xs font-light leading-relaxed text-luxury-cream/70">
                      {business.hours}
                    </p>
                    <p className="mt-3 text-[10px] uppercase tracking-[0.16em] text-luxury-cream/40">
                      Visitas com agendamento
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-3 border-t border-luxury-cream/10 pt-6">
                <a
                  href={`tel:+${business.whatsappNumber}`}
                  className="flex items-center gap-2 text-[10px] uppercase tracking-[0.16em] text-luxury-cream/65 transition-colors hover:text-luxury-cream"
                >
                  <Phone className="h-3.5 w-3.5" strokeWidth={1.25} aria-hidden="true" />
                  {business.phoneDisplay}
                </a>
                <a
                  href={business.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-[10px] uppercase tracking-[0.16em] text-luxury-cream/65 transition-colors hover:text-luxury-cream"
                >
                  <Instagram className="h-3.5 w-3.5" strokeWidth={1.25} aria-hidden="true" />
                  {business.instagramHandle}
                </a>
                <a
                  href={`mailto:${business.email}`}
                  className="flex items-center gap-2 text-[10px] uppercase tracking-[0.16em] text-luxury-cream/65 transition-colors hover:text-luxury-cream"
                >
                  <Mail className="h-3.5 w-3.5" strokeWidth={1.25} aria-hidden="true" />
                  E-mail
                </a>
              </div>
            </div>
          </div>

          <div className="bg-white p-7 sm:p-10 lg:p-12 xl:p-14">
            <p className="eyebrow">Formulário de contato</p>
            <h3 className="mt-4 font-display text-[1.9rem] leading-tight md:text-4xl">
              Conte-nos sobre o seu projeto.
            </h3>
            <p className="mt-3 text-[11px] font-light leading-relaxed text-neutral-gray">
              Preencha os campos abaixo e retornaremos com os próximos passos.
            </p>

            <form onSubmit={handleSubmit} className="mt-8 space-y-6">
              <div>
                <label htmlFor="contact-name" className="field-label">
                  Nome *
                </label>
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  required
                  autoComplete="name"
                  value={form.name}
                  onChange={handleChange}
                  placeholder="Como podemos chamar você?"
                  className="field"
                />
              </div>

              <div>
                <label htmlFor="contact-phone" className="field-label">
                  Telefone *
                </label>
                <input
                  id="contact-phone"
                  name="phone"
                  type="tel"
                  required
                  inputMode="tel"
                  autoComplete="tel"
                  value={form.phone}
                  onChange={handleChange}
                  placeholder="(11) 99999-9999"
                  className="field"
                />
              </div>

              <div>
                <label htmlFor="contact-message" className="field-label">
                  Mensagem *
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  required
                  minLength={10}
                  rows={4}
                  value={form.message}
                  onChange={handleChange}
                  placeholder="Conte sobre o ambiente, as medidas e o que você imagina."
                  className="field resize-none"
                />
              </div>

              <button type="submit" className="btn btn-dark w-full">
                Enviar mensagem
                <ArrowUpRight aria-hidden="true" />
              </button>

              {emailOpened && (
                <div
                  role="status"
                  aria-live="polite"
                  className="flex gap-3 border-l-2 border-accent-gold bg-ivory/70 p-4"
                >
                  <Check
                    className="mt-0.5 h-4 w-4 shrink-0 text-clay"
                    strokeWidth={1.5}
                    aria-hidden="true"
                  />
                  <p className="text-[11px] font-light leading-relaxed text-neutral-gray">
                    Abrimos seu aplicativo de e-mail com a mensagem pronta. Se
                    não abrir,{' '}
                    <a
                      href={buildWhatsAppUrl(whatsappMessages.general)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="underline decoration-clay/40 underline-offset-2 hover:text-clay"
                    >
                      fale com a gente pelo WhatsApp
                    </a>
                    .
                  </p>
                </div>
              )}
            </form>

            <div className="my-7 flex items-center gap-4" aria-hidden="true">
              <span className="h-px flex-1 bg-luxury-black/10" />
              <span className="text-[10px] uppercase tracking-[0.2em] text-neutral-gray/60">
                ou, se preferir
              </span>
              <span className="h-px flex-1 bg-luxury-black/10" />
            </div>

            <a
              href={buildWhatsAppUrl(whatsappMessages.general)}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex w-full items-center justify-between gap-4 bg-whatsapp px-6 py-5 text-white transition-colors duration-300 hover:bg-[#1fb959]"
            >
              <span className="flex items-center gap-3">
                <WhatsAppIcon className="h-5 w-5" />
                <span className="text-[10px] font-medium uppercase tracking-[0.22em]">
                  WhatsApp Direto
                </span>
              </span>
              <span className="hidden text-[10px] tracking-wide text-white/80 sm:block">
                {business.phoneDisplay}
              </span>
              <ArrowUpRight
                className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 sm:hidden"
                aria-hidden="true"
              />
            </a>

            <p className="mt-4 text-center text-[10px] uppercase tracking-[0.18em] text-neutral-gray/60">
              Atendimento de segunda a sábado · Resposta em até 1 dia útil
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
