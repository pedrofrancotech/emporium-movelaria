import { useEffect, useRef } from 'react'
import { createPortal } from 'react-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { X } from 'lucide-react'
import { business } from '@/data/content'

interface PrivacyDialogProps {
  open: boolean
  onClose: () => void
}

const sections = [
  {
    title: 'Quais dados coletamos',
    text: 'Coletamos apenas as informações que você nos envia voluntariamente: nome, telefone, e-mail e mensagem. Também podemos receber dados de contato quando você inicia uma conversa pelo WhatsApp ou Instagram.',
  },
  {
    title: 'Como usamos seus dados',
    text: 'Utilizamos seus dados exclusivamente para responder ao seu contato, elaborar orçamentos, agendar visitas e acompanhar o seu pedido. Não vendemos, alugamos ou compartilhamos suas informações com terceiros para fins publicitários.',
  },
  {
    title: 'Seus direitos',
    text: 'Em conformidade com a LGPD (Lei nº 13.709/2018), você pode solicitar a qualquer momento a confirmação, correção ou exclusão dos seus dados. Para isso, escreva para o nosso e-mail de contato.',
  },
] as const

export function PrivacyDialog({ open, onClose }: PrivacyDialogProps) {
  const panelRef = useRef<HTMLDivElement>(null)
  const closeButtonRef = useRef<HTMLButtonElement>(null)
  const previouslyFocusedRef = useRef<HTMLElement | null>(null)

  useEffect(() => {
    if (!open) return

    previouslyFocusedRef.current =
      document.activeElement instanceof HTMLElement ? document.activeElement : null
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    closeButtonRef.current?.focus()

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose()
        return
      }

      if (event.key !== 'Tab') return

      const panel = panelRef.current
      if (!panel) return

      const focusable = Array.from(
        panel.querySelectorAll<HTMLElement>(
          'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])',
        ),
      )

      if (focusable.length === 0) return

      const first = focusable[0]
      const last = focusable[focusable.length - 1]

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault()
        last.focus()
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault()
        first.focus()
      }
    }

    document.addEventListener('keydown', handleKeyDown)

    return () => {
      document.body.style.overflow = previousOverflow
      document.removeEventListener('keydown', handleKeyDown)
      previouslyFocusedRef.current?.focus()
    }
  }, [open, onClose])

  return createPortal(
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-[80] flex items-end justify-center sm:items-center sm:p-6">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={onClose}
            className="absolute inset-0 bg-luxury-black/70 backdrop-blur-sm"
            aria-hidden="true"
          />

          <motion.div
            ref={panelRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="privacy-title"
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="relative max-h-[90svh] w-full max-w-2xl overflow-y-auto bg-luxury-cream p-7 text-luxury-black sm:p-10 md:p-12"
          >
            <button
              ref={closeButtonRef}
              type="button"
              onClick={onClose}
              aria-label="Fechar política de privacidade"
              className="absolute right-5 top-5 flex h-9 w-9 items-center justify-center rounded-full border border-luxury-black/15 transition-colors hover:bg-luxury-black hover:text-luxury-cream"
            >
              <X className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
            </button>

            <p className="eyebrow">Emporium Movelaria</p>
            <h2
              id="privacy-title"
              className="mt-4 max-w-md font-display text-3xl leading-tight sm:text-4xl"
            >
              Política de Privacidade
            </h2>
            <p className="mt-3 text-[10px] uppercase tracking-[0.18em] text-neutral-gray/70">
              Última atualização: dezembro de 2026
            </p>

            <div className="mt-8 space-y-7">
              {sections.map((section) => (
                <section key={section.title}>
                  <h3 className="font-display text-xl">{section.title}</h3>
                  <p className="mt-2 text-pretty text-[12px] font-light leading-[1.85] text-neutral-gray">
                    {section.text}
                  </p>
                </section>
              ))}

              <section className="border-t border-luxury-black/10 pt-6">
                <h3 className="font-display text-xl">Fale com a gente</h3>
                <p className="mt-2 text-[12px] font-light leading-[1.85] text-neutral-gray">
                  Dúvidas sobre privacidade podem ser enviadas para{' '}
                  <a
                    href={`mailto:${business.email}`}
                    className="underline decoration-clay/40 underline-offset-2 transition-colors hover:text-clay"
                  >
                    {business.email}
                  </a>
                  .
                </p>
              </section>
            </div>

            <button type="button" onClick={onClose} className="btn btn-dark mt-9 w-full">
              Fechar
            </button>
          </motion.div>
        </div>
      )}
    </AnimatePresence>,
    document.body,
  )
}
