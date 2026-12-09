export interface Product {
  id: string
  name: string
  price: number
  material: string
  image: string
  imageAlt: string
  tag?: string
}

export type ReviewRating = 1 | 2 | 3 | 4 | 5

export interface Review {
  id: string
  name: string
  rating: ReviewRating
  comment: string
  date: string
  avatarUrl: string
}

export interface BusinessInfo {
  name: string
  tagline: string
  foundedYear: number
  whatsappNumber: string
  phoneDisplay: string
  email: string
  instagramHandle: string
  instagramUrl: string
  address: string
  addressShort: string
  hours: string
  mapsUrl: string
  mapsEmbedUrl: string
  googleReviewsUrl: string
  deliveryRegion: string
}

/**
 * DADOS DE CONTATO — substitua pelos dados reais antes de publicar.
 * O número do WhatsApp deve estar no formato internacional, apenas dígitos
 * (ex.: 5511999999999).
 */
export const business: BusinessInfo = {
  name: 'Emporium Movelaria',
  tagline: 'Mobiliário autoral, feito para permanecer.',
  foundedYear: 1998,
  whatsappNumber: '5511999999999',
  phoneDisplay: '+55 (11) 99999-9999',
  email: 'contato@emporiummovelaria.com.br',
  instagramHandle: '@emporiummovelaria',
  instagramUrl: 'https://www.instagram.com/emporiummovelaria',
  address: 'Alameda Gabriel Monteiro da Silva, 1200 — Jardim Paulistano, São Paulo — SP',
  addressShort: 'Jardim Paulistano, São Paulo',
  hours: 'Segunda a sexta, 10h às 19h · Sábado, 10h às 14h',
  mapsUrl:
    'https://www.google.com/maps/search/?api=1&query=Alameda+Gabriel+Monteiro+da+Silva,+1200,+S%C3%A3o+Paulo,+SP',
  mapsEmbedUrl:
    'https://www.google.com/maps?q=Alameda+Gabriel+Monteiro+da+Silva,+1200,+S%C3%A3o+Paulo,+SP&output=embed',
  googleReviewsUrl:
    'https://www.google.com/maps/search/?api=1&query=Emporium+Movelaria+S%C3%A3o+Paulo',
  deliveryRegion: 'Grande São Paulo',
}

export const products: Product[] = [
  {
    id: 'sofa-modular-elegance',
    name: 'Sofá Modular Elegance',
    price: 4500,
    material: 'Linho natural · Estrutura em madeira maciça',
    image:
      'https://images.unsplash.com/photo-1768144092684-c1a5dd6c7aad?auto=format&fit=crop&w=900&q=80',
    imageAlt:
      'Sofá modular curvilíneo em tecido claro, com almofadas, em sala de estar com painéis de madeira',
    tag: 'Mais vendido',
  },
  {
    id: 'estante-madeira-macica',
    name: 'Estante Madeira Maciça',
    price: 3200,
    material: 'Nogueira maciça · Acabamento natural',
    image:
      'https://images.unsplash.com/photo-1580628881159-4eae247a6bf5?auto=format&fit=crop&w=900&q=80',
    imageAlt:
      'Estante embutida em nogueira maciça com prateleiras e ripado vertical, iluminada por luminária de mesa',
  },
  {
    id: 'mesa-de-centro-design',
    name: 'Mesa de Centro Design',
    price: 1800,
    material: 'Carvalho maciço · Aço escovado',
    image:
      'https://images.unsplash.com/photo-1647967527216-adea2f078e07?auto=format&fit=crop&w=900&q=80',
    imageAlt:
      'Mesa de centro em madeira de carvalho com base metálica escura e livros de design sobre o tampo',
    tag: 'Design autoral',
  },
  {
    id: 'poltrona-conforto-premium',
    name: 'Poltrona Conforto Premium',
    price: 2100,
    material: 'Couro plena flor · Estrutura em freijó',
    image:
      'https://images.unsplash.com/photo-1788025555394-86c7d29d1de8?auto=format&fit=crop&w=900&q=80',
    imageAlt:
      'Poltrona premium em couro creme e caramelo, iluminada por luz natural em um lobby sereno',
  },
]

export const reviews: Review[] = [
  {
    id: 'mariana-albuquerque',
    name: 'Mariana Albuquerque',
    rating: 5,
    comment:
      'Excelente atendimento! O sofá ficou perfeito na sala. Da medição à instalação, tudo foi conduzido com cuidado e atenção a cada detalhe.',
    date: '2 semanas atrás',
    avatarUrl:
      'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=160&h=160&q=80&crop=faces',
  },
  {
    id: 'rafael-tavares',
    name: 'Rafael Tavares',
    rating: 5,
    comment:
      'Madeira de ótima qualidade e entrega rápida. A estante é ainda mais bonita pessoalmente — o acabamento é impecável.',
    date: '1 mês atrás',
    avatarUrl:
      'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=160&h=160&q=80&crop=faces',
  },
  {
    id: 'camila-ferraz',
    name: 'Camila Ferraz',
    rating: 5,
    comment:
      'Fizemos a mesa de jantar sob medida e ela superou o que imaginávamos. A equipe entendeu exatamente o que queríamos e respeitou cada prazo.',
    date: '2 meses atrás',
    avatarUrl:
      'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=160&h=160&q=80&crop=faces',
  },
  {
    id: 'eduardo-nogueira',
    name: 'Eduardo Nogueira',
    rating: 5,
    comment:
      'Comprei a poltrona Conforto e é, sem exagero, a melhor peça da casa. Confortável, bem construída e com um couro maravilhoso.',
    date: '4 meses atrás',
    avatarUrl:
      'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=160&h=160&q=80&crop=faces',
  },
  {
    id: 'beatriz-lemos',
    name: 'Beatriz Lemos',
    rating: 5,
    comment:
      'Atendimento consultivo de verdade: sem pressa, com honestidade e olhar de design. Recomendo a Emporium para quem valoriza o feito à mão.',
    date: '6 meses atrás',
    avatarUrl:
      'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=160&h=160&q=80&crop=faces',
  },
]

export const atelierImages = {
  main: 'https://images.unsplash.com/photo-1599696848652-f0ff23bc911f?auto=format&fit=crop&w=1200&q=80',
  mainAlt:
    'Sala de estar de arquitetura marcante com sofá de tecido cinza e almofadas em tons de terracota',
  detail:
    'https://images.unsplash.com/photo-1779031242480-b3ee36ff9d02?auto=format&fit=crop&w=800&q=80',
  detailAlt:
    'Artesão lixando à mão uma peça de madeira maciça em bancada de oficina',
} as const
