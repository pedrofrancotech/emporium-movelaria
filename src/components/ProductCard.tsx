import type { Product } from '@/data/content'
import { buildWhatsAppUrl, formatPrice, whatsappMessages } from '@/lib/utils'
import { WhatsAppIcon } from '@/components/ui/Icons'

interface ProductCardProps {
  product: Product
  index: number
}

export function ProductCard({ product, index }: ProductCardProps) {
  const whatsappHref = buildWhatsAppUrl(
    whatsappMessages.product(product.name, product.price),
  )

  return (
    <article className="group flex h-full min-w-[82%] snap-start flex-col sm:min-w-[58%] md:min-w-0">
      <div className="relative aspect-[4/5] overflow-hidden bg-ivory">
        <img
          src={product.image}
          alt={product.imageAlt}
          loading={index < 2 ? 'eager' : 'lazy'}
          decoding="async"
          className="h-full w-full object-cover transition-transform duration-[1400ms] ease-luxe group-hover:scale-[1.045]"
        />

        <div
          aria-hidden="true"
          className="absolute inset-0 bg-luxury-black/0 transition-colors duration-700 group-hover:bg-luxury-black/[0.045]"
        />

        {product.tag && (
          <span className="absolute left-4 top-4 bg-luxury-cream/95 px-3 py-2 text-[10px] font-medium uppercase leading-none tracking-[0.2em] text-luxury-black">
            {product.tag}
          </span>
        )}
      </div>

      <div className="flex flex-1 flex-col pt-5">
        <div className="flex items-start justify-between gap-5 border-t border-luxury-black/10 pt-5">
          <div className="flex items-start gap-3">
            <span className="mt-1 font-display text-xs italic text-accent-gold">
              0{index + 1}
            </span>
            <div>
              <h3 className="font-display text-[1.55rem] leading-[1.1]">
                {product.name}
              </h3>
              <p className="mt-2 text-[10px] font-medium uppercase leading-relaxed tracking-[0.13em] text-neutral-gray">
                {product.material}
              </p>
            </div>
          </div>
          <p className="whitespace-nowrap pt-0.5 font-sans text-[13px] font-normal tabular-nums text-luxury-black">
            {formatPrice(product.price)}
          </p>
        </div>

        <a
          href={whatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Pedir ${product.name} via WhatsApp`}
          className="mt-auto flex items-center justify-between border-b border-luxury-black/15 py-4 pt-6 text-[10px] font-medium uppercase tracking-[0.2em] text-luxury-black transition-colors duration-300 hover:border-accent-gold hover:text-clay"
        >
          <span className="flex items-center gap-2.5">
            <WhatsAppIcon className="h-4 w-4" />
            Pedir via WhatsApp
          </span>
          <span aria-hidden="true" className="text-base font-light">
            +
          </span>
        </a>
      </div>
    </article>
  )
}
