# Starlux Energia Solar — Novo Hamburgo & Rio Grande do Sul

Landing page institucional e simulador de economia solar em Reais (`R$`) para a **Starlux Energia Solar** (*DP2 Indústria e Comércio de Equipamentos de Energia Solar Ltda.*, Novo Hamburgo – RS).

## Stack

- **React 19** + **TypeScript** + **Vite 6**
- **Tailwind CSS v4** (tipografia auto-hospedada via `@fontsource-variable`: *Host Grotesk*, *Inter* e *JetBrains Mono*)
- **Motion** (`motion/react`) + **Lenis** (scroll inercial suave)
- **OGL** (WebGL2 `FlexCarousel`)
- **Phosphor Icons** (`@phosphor-icons/react`)

## Estrutura

```text
├── public/
│   ├── favicon-starlux.webp      # Favicon e símbolo da marca
│   ├── og-starlux.jpg            # Open Graph 1200x630 otimizado
│   └── images/                   # Logo horizontal, fotografias e ilustrações
├── src/
│   ├── components/               # Seções da landing page
│   │   └── ui/                   # Primitivos reutilizáveis (MarketCard, FlexCarousel, BackToTopButton...)
│   ├── data/starlux.ts           # Dados oficiais, cases reais, etapas e FAQs
│   ├── lib/cn.ts                 # Utilitário de classes Tailwind
│   ├── App.tsx
│   ├── index.css
│   └── main.tsx
├── index.html
└── vite.config.ts
```

## Scripts

```bash
npm install      # Instalar dependências
npm run dev      # Servidor de desenvolvimento local
npm run build    # Verificação TypeScript + build de produção
npm run preview  # Pré-visualizar a build de produção
```
