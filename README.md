# W Upper Energy — Energia Solar Fotovoltaica e Geradores (Camaquã – RS)

Landing page arrojada (Preto Obsidiana + Dourado Metálico + *Space Grotesk*) e simulador de economia em Reais (`R$`) para a **W Upper Energy** (*W. de A. da Costa W. Upper Energy*, Camaquã – RS).

## Stack

- **React 19** + **TypeScript** + **Vite 6**
- **Tailwind CSS v4** (*Space Grotesk* para display + *Inter* + *JetBrains Mono*)
- **Motion** (`motion/react`) + **Lenis** (scroll inercial suave)
- **OGL** (WebGL2 `FlexCarousel`)
- **Phosphor Icons** (`@phosphor-icons/react`)

## Estrutura

```text
├── public/
│   ├── favicon-upper.svg         # Favicon metálico dourado da marca
│   └── images/                   # Fotografias e ilustrações técnicas
├── src/
│   ├── components/               # Seções dark-luxury da landing page
│   │   └── ui/                   # UpperEnergyLogo, MarketCard, FlexCarousel, Primitives...
│   ├── data/upperenergy.ts       # Dados oficiais, obra real, etapas e FAQs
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
