# BestSol — Energias Renováveis e Climatização (Portugal)

Landing page institucional e simulador de poupança energética para a **BestSol – Energias Renováveis** (Instalação em todo o país).

## Stack

- **React 19** + **TypeScript** + **Vite 6**
- **Tailwind CSS v4** (tipografia auto-hospedada via `@fontsource-variable`: *Host Grotesk*, *Inter*, *JetBrains Mono* + *Instrument Serif*)
- **Motion** (`motion/react`) + **Lenis** (scroll inercial suave)
- **OGL** (WebGL2 `FlexCarousel`)
- **Phosphor Icons** (`@phosphor-icons/react`)

## Estrutura

```text
├── public/
│   ├── favicon-bestsol.webp      # Favicon e símbolo solar da marca
│   └── images/                   # Logo horizontal, fotografias e ilustrações
├── src/
│   ├── components/               # Secções da landing page
│   │   └── ui/                   # Primitivos reutilizáveis (MarketCard, FlexCarousel, BackToTopButton...)
│   ├── data/bestsol.ts           # Dados oficiais, soluções, etapas e FAQs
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
