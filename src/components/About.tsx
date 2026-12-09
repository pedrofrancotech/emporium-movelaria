import { ArrowUpRight } from 'lucide-react'
import { atelierImages, business } from '@/data/content'
import { Reveal } from '@/components/ui/Reveal'

const stats = [
  { value: '1998', label: 'Ano de fundação' },
  { value: '1.200+', label: 'Lares transformados' },
  { value: '100%', label: 'Madeira certificada' },
] as const

const paragraphs = [
  'Desde 1998, a Emporium nasce do encontro entre madeira, couro e tempo. Cada peça é desenhada no nosso ateliê e construída por artesãos que assinam o que fazem.',
  'Não seguimos tendências. Criamos objetos que atravessam gerações — com a medida certa, o conforto certo e o silêncio de um acabamento bem feito.',
] as const

export function About() {
  return (
    <section
      id="atelier"
      className="relative overflow-hidden bg-espresso py-24 text-luxury-cream md:py-32 xl:py-36"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-40 top-10 h-[30rem] w-[30rem] rounded-full bg-accent-gold/[0.045] blur-3xl"
      />

      <div className="shell relative grid items-center gap-20 lg:grid-cols-12 lg:gap-12">
        <div className="relative lg:col-span-6">
          <Reveal>
            <div className="relative aspect-[4/5] overflow-hidden bg-luxury-black">
              <img
                src={atelierImages.main}
                alt={atelierImages.mainAlt}
                loading="lazy"
                decoding="async"
                className="h-full w-full object-cover"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-espresso/50 via-transparent to-transparent"
              />
            </div>
          </Reveal>

          <Reveal
            delay={0.18}
            className="absolute -bottom-8 right-0 w-32 border-[10px] border-espresso sm:w-44 lg:-right-10 lg:w-48"
          >
            <div className="aspect-square overflow-hidden bg-luxury-black">
              <img
                src={atelierImages.detail}
                alt={atelierImages.detailAlt}
                loading="lazy"
                decoding="async"
                className="h-full w-full object-cover"
              />
            </div>
          </Reveal>

          <p
            aria-hidden="true"
            className="absolute -left-12 top-0 hidden text-[10px] uppercase tracking-[0.5em] text-luxury-cream/30 [writing-mode:vertical-rl] xl:block"
          >
            Emporium · Ateliê de mobiliário · Londrina, PR
          </p>
        </div>

        <div className="mt-4 lg:col-span-5 lg:col-start-8 lg:mt-0">
          <Reveal>
            <div className="flex items-center gap-4">
              <span aria-hidden="true" className="h-px w-10 bg-accent-gold" />
              <p className="eyebrow-light">O ateliê</p>
            </div>
            <h2 className="mt-6 text-balance font-display text-[clamp(2.5rem,4.6vw,4.2rem)] font-light leading-[1.04] tracking-[-0.01em]">
              Feito à mão.
              <br />
              <em className="font-light italic">Pensado para permanecer.</em>
            </h2>
          </Reveal>

          <Reveal delay={0.12} className="mt-8 space-y-5">
            {paragraphs.map((paragraph) => (
              <p
                key={paragraph}
                className="text-pretty text-[13.5px] font-light leading-[1.9] text-luxury-cream/60"
              >
                {paragraph}
              </p>
            ))}
          </Reveal>

          <Reveal delay={0.2} className="mt-10 grid grid-cols-3 gap-4 border-t border-luxury-cream/15 pt-8">
            {stats.map((stat) => (
              <div key={stat.label}>
                <p className="font-display text-3xl font-light leading-none text-luxury-cream md:text-4xl">
                  {stat.value}
                </p>
                <p className="mt-3 text-[10px] uppercase leading-relaxed tracking-[0.16em] text-luxury-cream/40">
                  {stat.label}
                </p>
              </div>
            ))}
          </Reveal>

          <Reveal delay={0.26} className="mt-10 flex flex-wrap items-center justify-between gap-6 lg:pr-16">
            <p className="font-display text-xl italic text-accent-gold">
              {business.name} <span className="text-luxury-cream/40">— ateliê</span>
            </p>
            <a
              href="#como-funciona"
              className="link-underline text-luxury-cream/80 hover:text-luxury-cream"
            >
              Nosso processo
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
