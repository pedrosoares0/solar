# Solar EcoCharge — Energia Solar & Carregadores V.E. (Vila Verde, Braga)

Landing page institucional e simulador de poupança energética para a **Solar EcoCharge** (*Adexintel, Unipessoal Lda.*, Vila Verde, Braga, Portugal).

## Stack

- **React 19** + **TypeScript** + **Vite 6**
- **Tailwind CSS v4** (tipografia auto-hospedada via `@fontsource-variable`: *Host Grotesk*, *Inter* e *JetBrains Mono*)
- **Motion** (`motion/react`) + **Lenis** (scroll inercial suave)
- **OGL** (WebGL2 `FlexCarousel`)
- **Phosphor Icons** (`@phosphor-icons/react`)

## Estrutura

```text
├── public/
│   ├── favicon-ecocharge.webp    # Favicon e emblema da marca
│   └── images/                   # Logo horizontal, fotografias e ilustrações
├── src/
│   ├── components/               # Secções da landing page
│   │   └── ui/                   # Primitivos reutilizáveis (MarketCard, FlexCarousel, BackToTopButton...)
│   ├── data/solarecocharge.ts    # Dados institucionais, projetos, etapas e FAQs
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
