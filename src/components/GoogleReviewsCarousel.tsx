import { useCallback, useEffect, useRef, useState, type PointerEvent } from 'react'
import { ArrowUpRight, ChevronLeft, ChevronRight, Star } from 'lucide-react'
import { business, reviews, type Review } from '@/data/content'
import { GoogleIcon } from '@/components/ui/Icons'
import { Reveal } from '@/components/ui/Reveal'

const averageRating = (
  reviews.reduce((total, review) => total + review.rating, 0) / reviews.length
)
  .toFixed(1)
  .replace('.', ',')

function Stars({ rating }: { rating: number }) {
  return (
    <div
      className="flex items-center gap-1"
      role="img"
      aria-label={`${rating} de 5 estrelas`}
    >
      {Array.from({ length: 5 }, (_, index) => (
        <Star
          key={index}
          aria-hidden="true"
          className={`h-3.5 w-3.5 ${
            index < rating
              ? 'fill-accent-gold text-accent-gold'
              : 'fill-transparent text-neutral-gray/25'
          }`}
          strokeWidth={1}
        />
      ))}
    </div>
  )
}

function ReviewCard({ review }: { review: Review }) {
  return (
    <article
      data-review-card
      className="relative flex w-[68%] shrink-0 snap-start flex-col border border-luxury-black/[0.07] bg-white p-6 shadow-[0_24px_60px_-48px_rgba(26,26,26,0.55)] sm:w-[54%] sm:p-7 md:w-[46%] md:p-8 lg:w-[calc((100%-3rem)/3)]"
    >
      <div className="flex items-start justify-between gap-4">
        <div className="flex items-center gap-3.5">
          <img
            src={review.avatarUrl}
            alt=""
            width={44}
            height={44}
            loading="lazy"
            decoding="async"
            draggable={false}
            className="h-11 w-11 rounded-full object-cover"
          />
          <div>
            <div className="flex items-center gap-2">
              <h3 className="text-[13px] font-medium leading-none text-luxury-black">
                {review.name}
              </h3>
              <GoogleIcon className="h-3.5 w-3.5 shrink-0" />
              <span className="sr-only">Avaliação publicada no Google</span>
            </div>
            <p className="mt-2 text-[10px] font-light text-neutral-gray">{review.date}</p>
          </div>
        </div>

        <span
          aria-hidden="true"
          className="select-none font-display text-5xl leading-[0.6] text-accent-gold/25"
        >
          ”
        </span>
      </div>

      <div className="mt-6">
        <Stars rating={review.rating} />
      </div>

      <p className="mt-4 flex-1 font-display text-[1.1rem] font-light italic leading-[1.6] text-luxury-black/85 sm:text-[1.2rem] md:text-[1.25rem] md:leading-[1.65]">
        “{review.comment}”
      </p>

      <div className="mt-7 flex items-center justify-between gap-4 border-t border-luxury-black/[0.07] pt-4">
        <span className="text-[10px] font-medium uppercase tracking-[0.18em] text-neutral-gray/65">
          Avaliação verificada
        </span>
        <span className="flex items-center gap-1.5 text-[10px] font-medium uppercase tracking-[0.18em] text-neutral-gray/65">
          <GoogleIcon className="h-3 w-3" />
          Google
        </span>
      </div>
    </article>
  )
}

export function GoogleReviewsCarousel() {
  const scrollerRef = useRef<HTMLDivElement>(null)
  const dragState = useRef({ active: false, startX: 0, scrollLeft: 0 })
  const [isDragging, setIsDragging] = useState(false)
  const [canScrollPrev, setCanScrollPrev] = useState(false)
  const [canScrollNext, setCanScrollNext] = useState(true)
  const [progress, setProgress] = useState(0)

  const updateScrollState = useCallback(() => {
    const scroller = scrollerRef.current
    if (!scroller) return

    const maxScroll = scroller.scrollWidth - scroller.clientWidth
    setCanScrollPrev(scroller.scrollLeft > 4)
    setCanScrollNext(scroller.scrollLeft < maxScroll - 4)
    setProgress(maxScroll > 0 ? scroller.scrollLeft / maxScroll : 0)
  }, [])

  useEffect(() => {
    const scroller = scrollerRef.current
    if (!scroller) return

    updateScrollState()
    scroller.addEventListener('scroll', updateScrollState, { passive: true })

    const resizeObserver = new ResizeObserver(updateScrollState)
    resizeObserver.observe(scroller)

    return () => {
      scroller.removeEventListener('scroll', updateScrollState)
      resizeObserver.disconnect()
    }
  }, [updateScrollState])

  const scrollByCard = (direction: 1 | -1) => {
    const scroller = scrollerRef.current
    if (!scroller) return

    const card = scroller.querySelector<HTMLElement>('[data-review-card]')
    const gap = Number.parseFloat(getComputedStyle(scroller).columnGap) || 24
    const step = card ? card.offsetWidth + gap : scroller.clientWidth * 0.8

    scroller.scrollBy({ left: direction * step, behavior: 'smooth' })
  }

  const handlePointerDown = (event: PointerEvent<HTMLDivElement>) => {
    if (event.pointerType !== 'mouse') return

    const scroller = scrollerRef.current
    if (!scroller) return

    dragState.current = {
      active: true,
      startX: event.clientX,
      scrollLeft: scroller.scrollLeft,
    }
    setIsDragging(true)
    scroller.setPointerCapture(event.pointerId)
  }

  const handlePointerMove = (event: PointerEvent<HTMLDivElement>) => {
    if (!dragState.current.active) return

    const scroller = scrollerRef.current
    if (!scroller) return

    event.preventDefault()
    scroller.scrollLeft =
      dragState.current.scrollLeft - (event.clientX - dragState.current.startX)
  }

  const endDrag = (event: PointerEvent<HTMLDivElement>) => {
    if (!dragState.current.active) return

    const scroller = scrollerRef.current
    if (scroller?.hasPointerCapture(event.pointerId)) {
      scroller.releasePointerCapture(event.pointerId)
    }
    dragState.current.active = false
    setIsDragging(false)
  }

  return (
    <section
      id="avaliacoes"
      aria-labelledby="avaliacoes-title"
      className="overflow-hidden border-b border-luxury-black/10 bg-ivory py-24 md:py-32"
    >
      <div className="shell">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
          <Reveal className="lg:col-span-7">
            <div className="flex items-center gap-4">
              <span aria-hidden="true" className="h-px w-10 bg-accent-gold" />
              <p className="eyebrow">Avaliações no Google</p>
            </div>
            <h2
              id="avaliacoes-title"
              className="mt-6 max-w-2xl text-balance font-display text-[clamp(2.6rem,5.2vw,4.8rem)] font-light leading-[1.02] tracking-[-0.01em]"
            >
              O que dizem <em className="font-light italic">nossos clientes</em>
            </h2>
          </Reveal>

          <Reveal delay={0.12} className="lg:col-span-4 lg:col-start-9 lg:justify-self-end">
            <div className="flex items-center gap-5 border-l border-luxury-black/15 pl-6">
              <p
                className="font-display text-6xl font-light leading-none tracking-[-0.02em] md:text-7xl"
                aria-label={`Nota média ${averageRating} de 5`}
              >
                {averageRating}
              </p>
              <div className="pb-1">
                <Stars rating={5} />
                <p className="mt-2.5 text-[10px] uppercase leading-relaxed tracking-[0.16em] text-neutral-gray">
                  Baseado em {reviews.length} avaliações
                  <br />
                  verificadas no Google
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </div>

      <div className="mt-12 md:mt-16">
        <div
          ref={scrollerRef}
          role="region"
          aria-roledescription="carrossel"
          aria-label="Avaliações de clientes"
          tabIndex={0}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={endDrag}
          onPointerCancel={endDrag}
          onKeyDown={(event) => {
            if (event.key === 'ArrowRight') {
              event.preventDefault()
              scrollByCard(1)
            }
            if (event.key === 'ArrowLeft') {
              event.preventDefault()
              scrollByCard(-1)
            }
          }}
          className={`shell flex snap-x snap-mandatory gap-5 overflow-x-auto scroll-smooth scroll-p-6 pb-2 [-ms-overflow-style:none] [scrollbar-width:none] sm:scroll-p-10 md:gap-6 lg:scroll-p-16 [&::-webkit-scrollbar]:hidden xl:scroll-p-20 ${
            isDragging ? 'cursor-grabbing select-none' : 'md:cursor-grab'
          }`}
        >
          {reviews.map((review) => (
            <ReviewCard key={review.id} review={review} />
          ))}
        </div>
      </div>

      <div className="shell mt-8 flex flex-wrap items-center justify-between gap-6 md:mt-10">
        <a
          href={business.googleReviewsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="link-underline order-2 text-luxury-black hover:text-clay md:order-1"
        >
          Ver todas as avaliações no Google
          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
        </a>

        <div className="order-1 flex items-center gap-5 md:order-2 md:pr-16">
          <div
            aria-hidden="true"
            className="hidden h-px w-24 bg-luxury-black/15 sm:block"
          >
            <span
              className="block h-px bg-accent-gold transition-[width] duration-300 ease-luxe"
              style={{ width: `${progress * 100}%` }}
            />
          </div>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => scrollByCard(-1)}
              disabled={!canScrollPrev}
              aria-label="Avaliação anterior"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-luxury-black/15 transition-all duration-300 hover:border-luxury-black hover:bg-luxury-black hover:text-luxury-cream disabled:pointer-events-none disabled:opacity-25"
            >
              <ChevronLeft className="h-4 w-4" strokeWidth={1.25} aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => scrollByCard(1)}
              disabled={!canScrollNext}
              aria-label="Próxima avaliação"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-luxury-black/15 transition-all duration-300 hover:border-luxury-black hover:bg-luxury-black hover:text-luxury-cream disabled:pointer-events-none disabled:opacity-25"
            >
              <ChevronRight className="h-4 w-4" strokeWidth={1.25} aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
