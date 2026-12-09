import { motion, useReducedMotion, type Variants } from 'framer-motion'
import { ArrowDown } from 'lucide-react'
import { WhatsAppIcon } from '@/components/ui/Icons'
import { business } from '@/data/content'
import { buildWhatsAppUrl, whatsappMessages } from '@/lib/utils'

const HERO_IMAGE =
  'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=2000&q=80'

const HERO_IMAGE_MOBILE =
  'https://images.unsplash.com/photo-1564078516393-cf04bd966897?auto=format&fit=crop&w=900&h=1400&q=80'

const container: Variants = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.12, delayChildren: 0.25 },
  },
}

const item: Variants = {
  hidden: { opacity: 0, y: 26 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 1, ease: [0.22, 1, 0.36, 1] },
  },
}

export function Hero() {
  const prefersReducedMotion = useReducedMotion()

  return (
    <section
      id="inicio"
      aria-label="Apresentação"
      className="relative flex min-h-[100svh] w-full flex-col overflow-hidden bg-luxury-black text-luxury-cream"
    >
      <motion.div
        initial={prefersReducedMotion ? false : { scale: 1.06 }}
        animate={{ scale: 1 }}
        transition={{ duration: 2.4, ease: [0.22, 1, 0.36, 1] }}
        className="absolute inset-0"
      >
        <picture>
          <source media="(max-width: 767px)" srcSet={HERO_IMAGE_MOBILE} />
          <img
            src={HERO_IMAGE}
            alt="Sala de estar de luxo ao entardecer, com sofá amplo, poltronas de couro e janelas do chão ao teto"
            className="h-full w-full object-cover object-center"
          />
        </picture>
      </motion.div>

      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-luxury-black/95 via-luxury-black/45 to-luxury-black/30 md:from-luxury-black/85 md:via-luxury-black/20 md:to-luxury-black/35"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-r from-luxury-black/50 via-luxury-black/5 to-transparent"
      />

      <div className="shell relative flex min-h-[100svh] flex-col justify-end pb-28 pt-28 md:pb-12 md:pt-40">
        <motion.div
          variants={container}
          initial={prefersReducedMotion ? false : 'hidden'}
          animate="show"
          className="max-w-5xl"
        >
          <motion.div variants={item} className="flex items-center gap-4">
            <span aria-hidden="true" className="h-px w-10 bg-accent-gold" />
            <p className="eyebrow-light">Ateliê de mobiliário — Londrina, PR</p>
          </motion.div>

          <motion.h1
            variants={item}
            className="mt-7 max-w-5xl text-balance font-display text-[clamp(2.85rem,7.2vw,7rem)] font-light leading-[1.02] tracking-[-0.015em] text-luxury-cream md:mt-9"
          >
            Design que <em className="font-light italic">Abraça.</em>
            <span className="block">Conforto que Permanece.</span>
          </motion.h1>

          <motion.p
            variants={item}
            className="mt-6 max-w-md text-pretty text-sm font-light leading-relaxed text-luxury-cream/80 md:mt-8 md:text-base md:text-luxury-cream/75"
          >
            Móveis exclusivos e sob medida para transformar o seu lar. Peças
            autorais, feitas à mão com materiais que envelhecem bem.
          </motion.p>

          <motion.div
            variants={item}
            className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center"
          >
            <a href="#colecao" className="btn btn-gold">
              Ver Coleção
              <ArrowDown aria-hidden="true" />
            </a>
            <a
              href={buildWhatsAppUrl(whatsappMessages.visit)}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-outline-light"
            >
              <WhatsAppIcon className="h-4 w-4" />
              Agendar Visita
            </a>
          </motion.div>
        </motion.div>

        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1.2 }}
          className="mt-14 hidden items-end justify-between border-t border-luxury-cream/15 pt-6 pr-0 md:flex md:pr-24"
        >
          <p className="text-[10px] uppercase leading-relaxed tracking-[0.26em] text-luxury-cream/50">
            Curadoria · Projeto · Entrega e instalação
          </p>
          <div className="flex items-center gap-8">
            <p className="text-[10px] uppercase tracking-[0.26em] text-luxury-cream/50">
              Est. {business.foundedYear}
            </p>
            <a
              href="#colecao"
              aria-label="Explorar a coleção"
              className="group flex items-center gap-3 text-[10px] uppercase tracking-[0.26em] text-luxury-cream/60 transition-colors hover:text-luxury-cream"
            >
              Explore
              <span
                aria-hidden="true"
                className="relative block h-9 w-px overflow-hidden bg-luxury-cream/25"
              >
                <span className="absolute inset-0 block animate-scroll-line bg-accent-gold" />
              </span>
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
