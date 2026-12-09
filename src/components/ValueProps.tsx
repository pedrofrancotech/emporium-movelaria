import { Ruler, ShieldCheck, Truck, type LucideIcon } from 'lucide-react'
import { Reveal } from '@/components/ui/Reveal'

interface ValueProp {
  icon: LucideIcon
  title: string
  description: string
}

const valueProps: ValueProp[] = [
  {
    icon: Truck,
    title: 'Entrega local',
    description:
      'Entregamos e instalamos em toda a Grande São Paulo com equipe própria e data combinada.',
  },
  {
    icon: ShieldCheck,
    title: 'Garantia estendida',
    description:
      'Estruturas em madeira maciça e acabamentos cobertos por cinco anos de tranquilidade.',
  },
  {
    icon: Ruler,
    title: 'Sob medida',
    description:
      'Medição gratuita e desenho personalizado para o seu espaço — do sofá à estante.',
  },
]

export function ValueProps() {
  return (
    <section
      aria-labelledby="diferenciais-title"
      className="border-b border-luxury-black/10 bg-luxury-cream"
    >
      <div className="shell">
        <h2 id="diferenciais-title" className="sr-only">
          Diferenciais da Emporium Movelaria
        </h2>
        <div className="grid md:grid-cols-3">
          {valueProps.map((prop, index) => {
            const Icon = prop.icon

            return (
              <Reveal
                key={prop.title}
                delay={index * 0.1}
                className={`flex flex-col gap-7 py-10 md:px-10 md:py-14 ${
                  index > 0 ? 'border-t border-luxury-black/10 md:border-l md:border-t-0' : ''
                } ${index === 0 ? 'md:pl-0' : ''} ${index === 2 ? 'md:pr-0' : ''}`}
              >
                <div className="flex items-center justify-between">
                  <Icon
                    className="h-[22px] w-[22px] text-clay"
                    strokeWidth={1.15}
                    aria-hidden="true"
                  />
                  <span className="font-display text-xs italic text-neutral-gray/60">
                    0{index + 1}
                  </span>
                </div>

                <div>
                  <h3 className="font-display text-[1.7rem] leading-none">{prop.title}</h3>
                  <p className="mt-4 max-w-[19rem] text-pretty text-[13px] font-light leading-relaxed text-neutral-gray">
                    {prop.description}
                  </p>
                </div>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
