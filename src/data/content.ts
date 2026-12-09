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
  date: string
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
 * DADOS DA EMPRESA — centralizados para facilitar a manutenção.
 * O número do WhatsApp deve estar no formato internacional, apenas dígitos
 * (ex.: 5543984838451).
 */
export const business: BusinessInfo = {
  name: 'Emporium Movelaria',
  tagline: 'Mobiliário autoral, feito para permanecer.',
  foundedYear: 1998,
  whatsappNumber: '5543984838451',
  phoneDisplay: '(43) 98483-8451',
  email: 'contato@emporiummovelaria.com.br',
  instagramHandle: '@emporiummovelaria',
  instagramUrl: 'https://www.instagram.com/emporiummovelaria',
  address:
    'R. Henrique Victorelli, 283 - Alto da Boa Vista, Londrina - PR, 86083-300',
  addressShort: 'Alto da Boa Vista, Londrina - PR',
  hours: 'Segunda a sexta, 9h às 18h · Sábado, 9h às 12h · Domingo, fechado',
  mapsUrl:
    'https://www.google.com/maps/search/?api=1&query=Emporium+Movelaria+R.+Henrique+Victorelli+283+Londrina+PR',
  mapsEmbedUrl:
    'https://www.google.com/maps?q=R.+Henrique+Victorelli,+283+-+Alto+da+Boa+Vista,+Londrina+-+PR,+86083-300&output=embed',
  googleReviewsUrl:
    'https://www.google.com/search?q=Emporium+Movelaria+Londrina+avalia%C3%A7%C3%B5es',
  deliveryRegion: 'Londrina e região',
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
    id: 'renato-alexsander',
    name: 'Renato Alexsander',
    rating: 5,
    date: 'há 4 meses',
  },
  {
    id: 'jaciellen-lemes',
    name: 'Jaciellen Lemes',
    rating: 5,
    date: 'há 4 meses',
  },
  {
    id: 'angelita-meira-rocha',
    name: 'Angelita Meira Rocha',
    rating: 5,
    date: 'há 4 meses',
  },
  {
    id: 'naddyne-inacio',
    name: 'Naddyne Inácio',
    rating: 5,
    date: 'há 8 meses',
  },
  {
    id: 'araceli-gama',
    name: 'Araceli Gama',
    rating: 5,
    date: 'há 2 anos',
  },
  {
    id: 'jefferson-santos',
    name: 'Jefferson Santos',
    rating: 5,
    date: 'há 3 anos',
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
