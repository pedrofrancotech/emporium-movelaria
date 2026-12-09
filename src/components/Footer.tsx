import { useState } from 'react'
import { ArrowUp, Instagram, Mail, Phone } from 'lucide-react'
import { business } from '@/data/content'
import { PrivacyDialog } from '@/components/PrivacyDialog'

const footerLinks = [
  { label: 'Início', href: '#inicio' },
  { label: 'Coleção', href: '#colecao' },
  { label: 'Sobre', href: '#atelier' },
  { label: 'Como funciona', href: '#como-funciona' },
  { label: 'Avaliações', href: '#avaliacoes' },
  { label: 'Contato', href: '#contato' },
] as const

export function Footer() {
  const [privacyOpen, setPrivacyOpen] = useState(false)
  const currentYear = new Date().getFullYear()

  return (
    <footer className="relative overflow-hidden bg-luxury-black text-luxury-cream">
      <div className="shell pb-8 pt-16 md:pt-24">
        <div className="grid gap-14 border-b border-luxury-cream/10 pb-16 md:grid-cols-12">
          <div className="md:col-span-5">
            <a href="#inicio" aria-label={`${business.name} — início`} className="inline-block">
              <span className="block font-display text-2xl font-medium leading-none tracking-[0.3em]">
                EMPORIUM
              </span>
              <span className="mt-2 block text-[7px] font-medium uppercase tracking-[0.62em] opacity-45">
                Movelaria
              </span>
            </a>

            <p className="mt-8 max-w-xs text-balance font-display text-[1.8rem] font-light italic leading-snug text-luxury-cream/80">
              Móveis que atravessam gerações.
            </p>

            <a
              href={business.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Instagram da ${business.name}`}
              className="mt-8 inline-flex h-11 w-11 items-center justify-center rounded-full border border-luxury-cream/20 transition-all duration-300 hover:border-accent-gold hover:text-accent-gold"
            >
              <Instagram className="h-4 w-4" strokeWidth={1.25} aria-hidden="true" />
            </a>
          </div>

          <div className="grid grid-cols-2 gap-x-6 gap-y-10 md:col-span-6 md:col-start-7 lg:grid-cols-3">
            <nav aria-label="Navegação do rodapé">
              <p className="text-[10px] font-medium uppercase tracking-[0.24em] text-luxury-cream/35">
                Navegação
              </p>
              <ul className="mt-5 space-y-3">
                {footerLinks.map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      className="text-[11px] font-light text-luxury-cream/65 transition-colors duration-300 hover:text-luxury-cream"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>

            <div>
              <p className="text-[10px] font-medium uppercase tracking-[0.24em] text-luxury-cream/35">
                Ateliê
              </p>
              <p className="mt-5 max-w-[13rem] text-[11px] font-light leading-relaxed text-luxury-cream/65">
                {business.address}
              </p>
              <p className="mt-4 text-[10px] font-light leading-relaxed text-luxury-cream/40">
                {business.hours}
              </p>
            </div>

            <div className="col-span-2 lg:col-span-1">
              <p className="text-[10px] font-medium uppercase tracking-[0.24em] text-luxury-cream/35">
                Contato
              </p>
              <ul className="mt-5 space-y-3 text-[11px] font-light text-luxury-cream/65">
                <li>
                  <a
                    href={`tel:+${business.whatsappNumber}`}
                    className="flex items-center gap-2 transition-colors hover:text-luxury-cream"
                  >
                    <Phone className="h-3 w-3 shrink-0" strokeWidth={1.25} aria-hidden="true" />
                    {business.phoneDisplay}
                  </a>
                </li>
                <li>
                  <a
                    href={`mailto:${business.email}`}
                    className="flex items-center gap-2 transition-colors hover:text-luxury-cream"
                  >
                    <Mail className="h-3 w-3 shrink-0" strokeWidth={1.25} aria-hidden="true" />
                    E-mail
                  </a>
                </li>
                <li>
                  <a
                    href={business.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 transition-colors hover:text-luxury-cream"
                  >
                    <Instagram
                      className="h-3 w-3 shrink-0"
                      strokeWidth={1.25}
                      aria-hidden="true"
                    />
                    {business.instagramHandle}
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-6 py-8 md:flex-row md:items-center md:justify-between">
          <p className="text-[10px] uppercase leading-relaxed tracking-[0.18em] text-luxury-cream/30">
            © {currentYear} {business.name}. Todos os direitos reservados.
          </p>

          <div className="flex flex-wrap items-center gap-x-7 gap-y-3">
            <button
              type="button"
              onClick={() => setPrivacyOpen(true)}
              className="text-[10px] uppercase tracking-[0.18em] text-luxury-cream/45 transition-colors hover:text-luxury-cream"
            >
              Política de Privacidade
            </button>
            <a
              href="#inicio"
              className="group flex items-center gap-2 text-[10px] uppercase tracking-[0.18em] text-luxury-cream/45 transition-colors hover:text-luxury-cream"
            >
              Voltar ao topo
              <ArrowUp
                className="h-3 w-3 transition-transform duration-300 group-hover:-translate-y-0.5"
                strokeWidth={1.5}
                aria-hidden="true"
              />
            </a>
          </div>
        </div>
      </div>

      <div aria-hidden="true" className="pointer-events-none select-none overflow-hidden">
        <p className="translate-y-[20%] text-center font-display text-[clamp(4rem,15vw,13rem)] font-light leading-[0.75] tracking-[0.08em] text-luxury-cream/[0.045]">
          EMPORIUM
        </p>
      </div>

      <PrivacyDialog open={privacyOpen} onClose={() => setPrivacyOpen(false)} />
    </footer>
  )
}
