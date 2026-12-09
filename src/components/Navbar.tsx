import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight, Instagram, Menu, X } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { business } from '@/data/content'
import { buildWhatsAppUrl, whatsappMessages } from '@/lib/utils'

const navLinks = [
  { label: 'Início', href: '#inicio' },
  { label: 'Coleção', href: '#colecao' },
  { label: 'Sobre', href: '#atelier' },
  { label: 'Contato', href: '#contato' },
] as const

export function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const menuRef = useRef<HTMLDivElement>(null)
  const menuButtonRef = useRef<HTMLButtonElement>(null)
  const solid = scrolled || menuOpen

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 24)
    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    if (!menuOpen) return

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    const menuFocusables = () =>
      Array.from(
        menuRef.current?.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled])',
        ) ?? [],
      )

    const focusFrame = window.requestAnimationFrame(() => {
      menuFocusables()[0]?.focus()
    })

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMenuOpen(false)
        return
      }

      if (event.key !== 'Tab') return

      const toggle = menuButtonRef.current
      const focusables = [...(toggle ? [toggle] : []), ...menuFocusables()]
      if (focusables.length === 0) return

      const first = focusables[0]
      const last = focusables[focusables.length - 1]
      const active = document.activeElement

      if (!focusables.includes(active as HTMLElement)) {
        event.preventDefault()
        first.focus()
      } else if (event.shiftKey && active === first) {
        event.preventDefault()
        last.focus()
      } else if (!event.shiftKey && active === last) {
        event.preventDefault()
        first.focus()
      }
    }

    const desktopQuery = window.matchMedia('(min-width: 1024px)')
    const handleViewportChange = (event: MediaQueryListEvent) => {
      if (event.matches) setMenuOpen(false)
    }

    document.addEventListener('keydown', handleKeyDown)
    desktopQuery.addEventListener('change', handleViewportChange)

    return () => {
      window.cancelAnimationFrame(focusFrame)
      document.body.style.overflow = previousOverflow
      document.removeEventListener('keydown', handleKeyDown)
      desktopQuery.removeEventListener('change', handleViewportChange)
      menuButtonRef.current?.focus()
    }
  }, [menuOpen])

  const closeMenu = () => setMenuOpen(false)

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 border-b transition-all duration-500 ease-luxe ${
          solid
            ? 'border-luxury-black/10 bg-luxury-cream/95 text-luxury-black backdrop-blur-md'
            : 'border-transparent bg-transparent text-luxury-cream'
        }`}
      >
        <div className="shell relative flex h-20 items-center justify-between gap-6 md:h-[88px]">
          <a
            href="#inicio"
            onClick={closeMenu}
            aria-label={`${business.name} — início`}
            className="group relative z-10 flex flex-col"
          >
            <span className="font-display text-[1.35rem] font-medium leading-none tracking-[0.3em] transition-opacity duration-300 group-hover:opacity-70 md:text-[1.5rem]">
              EMPORIUM
            </span>
            <span className="mt-1.5 block text-[7px] font-medium uppercase leading-none tracking-[0.62em] opacity-55">
              Movelaria
            </span>
          </a>

          <nav
            aria-label="Navegação principal"
            className="absolute left-1/2 hidden -translate-x-1/2 items-center gap-10 lg:flex"
          >
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="group relative py-2 text-[10px] font-medium uppercase tracking-[0.24em] transition-opacity duration-300 hover:opacity-100"
              >
                {link.label}
                <span className="absolute inset-x-0 bottom-0 h-px origin-right scale-x-0 bg-current transition-transform duration-500 ease-luxe group-hover:origin-left group-hover:scale-x-100" />
              </a>
            ))}
          </nav>

          <div className="relative z-10 flex items-center gap-5">
            <a
              href={buildWhatsAppUrl(whatsappMessages.general)}
              target="_blank"
              rel="noopener noreferrer"
              className={`hidden items-center gap-2 border px-6 py-3 text-[10px] font-medium uppercase tracking-[0.22em] transition-all duration-500 ease-luxe md:inline-flex ${
                solid
                  ? 'border-luxury-black/20 hover:border-luxury-black hover:bg-luxury-black hover:text-luxury-cream'
                  : 'border-luxury-cream/35 hover:border-luxury-cream hover:bg-luxury-cream hover:text-luxury-black'
              }`}
            >
              Fale Conosco
              <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
            </a>

            <button
              ref={menuButtonRef}
              type="button"
              onClick={() => setMenuOpen((open) => !open)}
              aria-expanded={menuOpen}
              aria-controls={menuOpen ? 'mobile-menu' : undefined}
              aria-label={menuOpen ? 'Fechar menu' : 'Abrir menu'}
              className={`flex h-10 w-10 items-center justify-center rounded-full border transition-colors duration-300 lg:hidden ${
                solid
                  ? 'border-luxury-black/20 hover:border-luxury-black'
                  : 'border-luxury-cream/30 hover:border-luxury-cream'
              }`}
            >
              {menuOpen ? (
                <X className="h-5 w-5" strokeWidth={1.25} aria-hidden="true" />
              ) : (
                <Menu className="h-5 w-5" strokeWidth={1.25} aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            ref={menuRef}
            id="mobile-menu"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35, ease: 'easeOut' }}
            className="fixed inset-0 z-40 overflow-y-auto bg-luxury-cream pt-20 text-luxury-black lg:hidden"
          >
            <nav
              aria-label="Menu principal"
              className="shell flex min-h-[calc(100svh-5rem)] flex-col justify-between pb-10 pt-8"
            >
              <ul>
                {navLinks.map((link, index) => (
                  <motion.li
                    key={link.href}
                    initial={{ opacity: 0, y: 18 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      duration: 0.55,
                      delay: 0.08 + index * 0.06,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className="border-b border-luxury-black/10"
                  >
                    <a
                      href={link.href}
                      onClick={closeMenu}
                      className="group flex items-baseline justify-between py-5"
                    >
                      <span className="font-display text-4xl font-light transition-transform duration-500 ease-luxe group-hover:translate-x-1 sm:text-5xl">
                        {link.label}
                      </span>
                      <span className="text-[10px] font-medium tracking-[0.28em] text-neutral-gray">
                        0{index + 1}
                      </span>
                    </a>
                  </motion.li>
                ))}
              </ul>

              <motion.div
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
                className="mt-12 space-y-6"
              >
                <a
                  href={buildWhatsAppUrl(whatsappMessages.general)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-dark w-full"
                >
                  Fale pelo WhatsApp
                  <ArrowUpRight aria-hidden="true" />
                </a>

                <div className="flex flex-wrap items-center justify-between gap-4 border-t border-luxury-black/10 pt-6">
                  <div className="space-y-1">
                    <p className="text-[10px] uppercase tracking-[0.24em] text-neutral-gray">
                      Ateliê
                    </p>
                    <p className="text-xs leading-relaxed text-luxury-black/70">
                      {business.addressShort}
                    </p>
                  </div>
                  <a
                    href={business.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-[10px] uppercase tracking-[0.2em] transition-opacity hover:opacity-60"
                  >
                    <Instagram className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
                    {business.instagramHandle}
                  </a>
                </div>
              </motion.div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
