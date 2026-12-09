import { ArrowUpRight } from 'lucide-react'
import { products } from '@/data/content'
import { buildWhatsAppUrl, whatsappMessages } from '@/lib/utils'
import { ProductCard } from '@/components/ProductCard'
import { Reveal } from '@/components/ui/Reveal'

export function ProductCarousel() {
  return (
    <section id="colecao" className="bg-luxury-cream py-24 md:py-32 xl:py-36">
      <div className="shell">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
          <Reveal className="lg:col-span-7">
            <div className="flex items-center gap-4">
              <span aria-hidden="true" className="h-px w-10 bg-accent-gold" />
              <p className="eyebrow">A coleção</p>
            </div>
            <h2 className="mt-6 text-balance font-display text-[clamp(2.6rem,5.2vw,4.8rem)] font-light leading-[1.02] tracking-[-0.01em]">
              O essencial,
              <br />
              <em className="font-light italic">feito para durar.</em>
            </h2>
          </Reveal>

          <Reveal delay={0.12} className="lg:col-span-4 lg:col-start-9">
            <p className="max-w-sm text-pretty text-sm font-light leading-relaxed text-neutral-gray">
              Quatro favoritas do ateliê que traduzem o nosso fazer: madeira
              maciça, curvas generosas e um acabamento que se sente na ponta dos
              dedos.
            </p>
            <a
              href={buildWhatsAppUrl(whatsappMessages.project)}
              target="_blank"
              rel="noopener noreferrer"
              className="link-underline mt-6 text-luxury-black hover:text-clay"
            >
              Falar com um consultor
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </Reveal>
        </div>

        <div className="mt-12 flex snap-x snap-mandatory gap-5 overflow-x-auto pb-2 [-ms-overflow-style:none] [scrollbar-width:none] md:mt-16 md:grid md:grid-cols-2 md:gap-x-6 md:gap-y-16 md:overflow-visible md:pb-0 lg:grid-cols-4 lg:gap-x-6 [&::-webkit-scrollbar]:hidden">
          {products.map((product, index) => (
            <ProductCard key={product.id} product={product} index={index} />
          ))}
        </div>

        <div className="mt-5 flex items-center gap-3 md:hidden">
          <span aria-hidden="true" className="h-px w-8 bg-luxury-black/25" />
          <p className="text-[10px] uppercase tracking-[0.24em] text-neutral-gray">
            Arraste para explorar
          </p>
        </div>

        <Reveal className="mt-16 flex flex-col gap-8 border-t border-luxury-black/10 pt-10 md:mt-20 md:flex-row md:items-center md:justify-between">
          <p className="max-w-xl font-display text-2xl leading-snug md:text-[1.9rem]">
            Não encontrou o que procura?{' '}
            <em className="text-clay">Desenhamos sob medida.</em>
          </p>
          <a
            href={buildWhatsAppUrl(whatsappMessages.project)}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-outline-dark shrink-0 self-start md:self-auto"
          >
            Solicitar projeto
            <ArrowUpRight aria-hidden="true" />
          </a>
        </Reveal>
      </div>
    </section>
  )
}
