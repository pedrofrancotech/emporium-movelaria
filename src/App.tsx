import { useEffect } from 'react'
import { Navbar } from '@/components/Navbar'
import { Hero } from '@/components/Hero'
import { ValueProps } from '@/components/ValueProps'
import { ProductCarousel } from '@/components/ProductCarousel'
import { About } from '@/components/About'
import { HowItWorks } from '@/components/HowItWorks'
import { GoogleReviewsCarousel } from '@/components/GoogleReviewsCarousel'
import { Contact } from '@/components/Contact'
import { Footer } from '@/components/Footer'
import { WhatsAppFAB } from '@/components/WhatsAppFAB'

function App() {
  useEffect(() => {
    if (!window.location.hash) return

    const id = decodeURIComponent(window.location.hash.slice(1))

    const scrollToTarget = () => {
      document
        .getElementById(id)
        ?.scrollIntoView({ behavior: 'instant', block: 'start' })
    }

    const frame = window.requestAnimationFrame(scrollToTarget)
    window.addEventListener('load', scrollToTarget, { once: true })
    void document.fonts?.ready.then(scrollToTarget).catch(() => undefined)

    return () => {
      window.cancelAnimationFrame(frame)
      window.removeEventListener('load', scrollToTarget)
    }
  }, [])

  return (
    <div className="min-h-screen overflow-x-clip bg-luxury-cream">
      <a href="#conteudo" className="skip-link">
        Ir para o conteúdo
      </a>

      <Navbar />

      <main id="conteudo" tabIndex={-1} className="outline-none">
        <Hero />
        <ValueProps />
        <ProductCarousel />
        <About />
        <HowItWorks />
        <GoogleReviewsCarousel />
        <Contact />
      </main>

      <Footer />
      <WhatsAppFAB />
    </div>
  )
}

export default App
