import { ArrowUpRight } from 'lucide-react'
import { WhatsAppIcon } from '@/components/ui/Icons'
import { Reveal } from '@/components/ui/Reveal'
import { business } from '@/data/content'
import { buildWhatsAppUrl, whatsappMessages } from '@/lib/utils'

interface Step {
  number: string
  title: string
  description: string
  note: string
}

const steps: Step[] = [
  {
    number: '01',
    title: 'Você chama no WhatsApp',
    description:
      'Conte o que imagina, envie referências e as medidas do seu espaço. Quem responde é gente do ateliê — não um robô.',
    note: 'Resposta em até 24h úteis',
  },
  {
    number: '02',
    title: 'Medição gratuita',
    description:
      'Um consultor visita o seu espaço para conferir medidas, luz e circulação. O projeto nasce junto com você, sem compromisso.',
    note: `Visita sem custo na ${business.deliveryRegion}`,
  },
  {
    number: '03',
    title: 'Entrega e instalação',
    description:
      'Nossa equipe entrega, monta e ajusta cada peça no lugar certo. Você só precisa escolher onde vai sentar primeiro.',
    note: 'Equipe própria e data combinada',
  },
]

export function HowItWorks() {
  return (
    <section
      id="como-funciona"
      aria-labelledby="processo-title"
      className="border-b border-luxury-black/10 bg-luxury-cream py-24 md:py-32"
    >
      <div className="shell">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
          <Reveal className="lg:col-span-7">
            <div className="flex items-center gap-4">
              <span aria-hidden="true" className="h-px w-10 bg-accent-gold" />
              <p className="eyebrow">O processo</p>
            </div>
            <h2
              id="processo-title"
              className="mt-6 text-balance font-display text-[clamp(2.6rem,5.2vw,4.8rem)] font-light leading-[1.02] tracking-[-0.01em]"
            >
              Um caminho simples,
              <br />
              <em className="font-light italic">do início ao fim.</em>
            </h2>
          </Reveal>

          <Reveal delay={0.12} className="lg:col-span-4 lg:col-start-9">
            <p className="max-w-sm text-pretty text-sm font-light leading-relaxed text-neutral-gray">
              Sem burocracia e sem surpresas. Você conversa com quem desenha,
              mede e entrega — do primeiro oi à última almofada.
            </p>
          </Reveal>
        </div>

        <div className="mt-16 grid gap-14 md:mt-20 md:grid-cols-3 md:gap-10">
          {steps.map((step, index) => (
            <Reveal
              key={step.number}
              delay={index * 0.1}
              className="relative border-t border-luxury-black/15 pt-8"
            >
              <span
                aria-hidden="true"
                className="absolute -top-[3px] left-0 h-[5px] w-[5px] bg-accent-gold"
              />
              <p className="font-display text-[clamp(3.6rem,5vw,5rem)] font-light leading-none text-outline-gold">
                {step.number}
              </p>
              <h3 className="mt-8 max-w-[15rem] font-display text-[1.75rem] leading-[1.15]">
                {step.title}
              </h3>
              <p className="mt-4 max-w-xs text-pretty text-[13px] font-light leading-[1.85] text-neutral-gray">
                {step.description}
              </p>
              <p className="mt-6 border-t border-luxury-black/10 pt-4 text-[10px] font-medium uppercase tracking-[0.18em] text-neutral-gray/80">
                {step.note}
              </p>
            </Reveal>
          ))}
        </div>

        <Reveal
          delay={0.1}
          className="mt-16 flex flex-col items-start justify-between gap-6 border-t border-luxury-black/10 pt-8 sm:flex-row sm:items-center md:mt-20"
        >
          <p className="max-w-md font-display text-xl italic text-neutral-gray">
            O primeiro passo é uma conversa. O resto, a gente desenha junto.
          </p>
          <a
            href={buildWhatsAppUrl(whatsappMessages.visit)}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-dark"
          >
            <WhatsAppIcon className="h-4 w-4" />
            Começar agora
            <ArrowUpRight aria-hidden="true" />
          </a>
        </Reveal>
      </div>
    </section>
  )
}
