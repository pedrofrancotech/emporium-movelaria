import { business } from '@/data/content'

export function formatPrice(value: number): string {
  return new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL',
    maximumFractionDigits: 0,
  }).format(value)
}

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${business.whatsappNumber}?text=${encodeURIComponent(message)}`
}

export const whatsappMessages = {
  general:
    'Olá! Vi o site da Emporium Movelaria e gostaria de mais informações.',
  visit:
    'Olá! Vi o site da Emporium Movelaria e gostaria de agendar uma visita ao ateliê.',
  project:
    'Olá! Vi o site da Emporium Movelaria e gostaria de solicitar um projeto sob medida.',
  product: (name: string, price: number) =>
    `Olá! Vi o site da Emporium Movelaria e tenho interesse no ${name} (${formatPrice(price)}). Poderia me contar mais?`,
} as const
