import { motion, useReducedMotion } from 'framer-motion'
import { WhatsAppIcon } from '@/components/ui/Icons'
import { business } from '@/data/content'
import { buildWhatsAppUrl, whatsappMessages } from '@/lib/utils'

export function WhatsAppFAB() {
  const prefersReducedMotion = useReducedMotion()

  return (
    <motion.a
      href={buildWhatsAppUrl(whatsappMessages.general)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Falar com a ${business.name} pelo WhatsApp`}
      initial={prefersReducedMotion ? false : { opacity: 0, y: 18, scale: 0.9 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.96 }}
      transition={{ duration: 0.55, delay: 0.9, ease: [0.22, 1, 0.36, 1] }}
      className="group fixed bottom-5 right-5 z-30 flex h-14 w-14 items-center justify-center rounded-full bg-whatsapp text-white shadow-[0_18px_40px_-12px_rgba(37,211,102,0.65)] md:bottom-8 md:right-8 md:h-16 md:w-16"
    >
      {!prefersReducedMotion && (
        <>
          <motion.span
            aria-hidden="true"
            initial={{ scale: 1, opacity: 0 }}
            animate={{ scale: [1, 1.9], opacity: [0.45, 0] }}
            transition={{
              duration: 2.2,
              delay: 1.5,
              repeat: 2,
              repeatDelay: 0.35,
              ease: 'easeOut',
            }}
            className="absolute inset-0 rounded-full border border-whatsapp"
          />
          <motion.span
            aria-hidden="true"
            initial={{ scale: 1, opacity: 0 }}
            animate={{ scale: [1, 1.9], opacity: [0.3, 0] }}
            transition={{
              duration: 2.2,
              delay: 2.3,
              repeat: 2,
              repeatDelay: 0.35,
              ease: 'easeOut',
            }}
            className="absolute inset-0 rounded-full border border-whatsapp"
          />
        </>
      )}

      <WhatsAppIcon className="relative h-7 w-7 transition-transform duration-300 group-hover:scale-105 md:h-8 md:w-8" />

      <span className="pointer-events-none absolute right-full mr-4 hidden translate-x-1 whitespace-nowrap bg-luxury-black px-4 py-2.5 text-[10px] font-medium uppercase tracking-[0.18em] text-luxury-cream opacity-0 transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100 md:block">
        Fale conosco
      </span>
    </motion.a>
  )
}
