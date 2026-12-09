# Emporium Movelaria

Site institucional de alto padrão para uma casa de mobiliário autoral, inspirado na estética da Poltrona Frau: tipografia serifada, muito respiro, tons neutros e imagens grandes.

**Stack:** React 18 · TypeScript · Vite · Tailwind CSS 3 · Framer Motion · Lucide React

## Começando

```bash
npm install
npm run dev
```

O projeto roda em `http://localhost:5173`. Requer Node.js 20.19+ (ou 22.12+).

```bash
npm run build      # typecheck + build de produção em /dist
npm run preview    # pré-visualiza o build
npm run typecheck  # apenas checagem de tipos
```

## Antes de publicar

Os dados de contato são placeholders e estão centralizados em `src/data/content.ts` (objeto `business`). Substitua:

- `whatsappNumber` — apenas dígitos, com DDI e DDD (ex.: `5511987654321`).
- `phoneDisplay`, `email`, `instagramHandle` e `instagramUrl`.
- Endereço, horários e URLs de mapa (`mapsEmbedUrl` / `mapsUrl`).
- `googleReviewsUrl` — link real do perfil no Google.
- Os textos e URLs de imagens em `products`, `reviews` e `atelierImages`, se desejar usar fotos próprias.

Também revise em `index.html`:

- `<title>`, meta description, canonical, Open Graph e JSON-LD.
- O `fetchpriority` / `preload` da imagem do hero.
- O e-mail/telefone do schema `FurnitureStore`.

Se o domínio final for diferente de `emporiummovelaria.com.br`, atualize também as URLs absolutas em `public/robots.txt`, em `public/sitemap.xml` e no canonical/Open Graph de `index.html`.

## Estrutura

```
src/
├── App.tsx
├── index.css                 # tokens base, botões, campos e utilidades
├── data/content.ts           # produtos, avaliações, dados do negócio
├── lib/utils.ts              # formatação BRL + links de WhatsApp
└── components/
    ├── Navbar.tsx
    ├── Hero.tsx
    ├── ValueProps.tsx
    ├── ProductCarousel.tsx
    ├── ProductCard.tsx
    ├── About.tsx
    ├── HowItWorks.tsx
    ├── GoogleReviewsCarousel.tsx
    ├── Contact.tsx
    ├── Footer.tsx
    ├── PrivacyDialog.tsx
    ├── WhatsAppFAB.tsx
    └── ui/                   # Reveal, ícones (WhatsApp / Google)
```

## Formulário de contato

O formulário abre o cliente de e-mail do visitante com a mensagem pré-preenchida (`mailto:`), sem backend. Para receber os envios diretamente:

1. Crie um formulário no [Formspree](https://formspree.io/) (ou serviço equivalente).
2. Em `src/components/Contact.tsx`, troque o `handleSubmit` por um `fetch` para o endpoint e trate os estados de envio/erro.
3. Mantenha o link de WhatsApp como alternativa imediata.

## Deploy na Vercel

O repositório já inclui `vercel.json` com build de Vite, cache dos assets e cabeçalhos de segurança.

```bash
npm i -g vercel
vercel --prod
```

Ou importe o repositório na Vercel e confirme:

- **Framework:** Vite
- **Build command:** `npm run build`
- **Output directory:** `dist`

## Acessibilidade e performance

- Skip link, foco visível em dourado, navegação por teclado no carrossel e `aria-labels` nos controles.
- `prefers-reduced-motion` respeitado nas animações e no scroll.
- Imagens em lazy loading (exceto as duas primeiras peças) e URLs do Unsplash otimizadas com `w`/`q`.
- O modal de privacidade prende o foco e fecha com `Esc`.

## Créditos de imagem

Todas as fotografias são do [Unsplash](https://unsplash.com) e servem como placeholder editorial. Para uso comercial definitivo, recomenda-se substituí-las por fotografia própria dos produtos — os nomes e caminhos estão em `src/data/content.ts`.
