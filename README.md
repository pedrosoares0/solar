# GeoSolar — Energias Renováveis & Climatização (Viseu)

Landing page institucional e simulador de poupança energética para a **Géosolar – Energias Renováveis e Climatização, Lda.** (Viseu, Portugal).

## Stack

- **React 19** + **TypeScript** + **Vite 6**
- **Tailwind CSS v4** (tipografia auto-hospedada via `@fontsource-variable`: *Host Grotesk*, *Inter* e *JetBrains Mono*)
- **Motion** (`motion/react`) + **Lenis** (scroll inercial suave)
- **OGL** (WebGL2 `FlexCarousel`)
- **Phosphor Icons** (`@phosphor-icons/react`)

## Estrutura

```text
├── public/
│   ├── favicon.png
│   ├── opengraph-geosolar.png
│   └── images/               # Fotografias, ilustrações e logos usados na página
├── src/
│   ├── components/           # Secções da landing page
│   │   └── ui/               # Primitivos reutilizáveis (MarketCard, FlexCarousel, BackToTopButton...)
│   ├── data/geosolar.ts      # Dados institucionais, soluções, projetos, etapas e FAQs
│   ├── lib/cn.ts             # Utilitário de classes Tailwind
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
