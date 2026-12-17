# EnergiCoimbra — Energia Solar, Instalações Elétricas e Climatização (Coimbra)

Landing page arrojada (Preto Obsidiana + Dourado Metálico + *Space Grotesk* + WebGL2 `ParticleRays`) e simulador de poupança em Euros (`€`) para a **EnergiCoimbra** (*Energicoimbra, Unipessoal, Lda.*, Coimbra, Portugal).

## Stack

- **React 19** + **TypeScript** + **Vite 6**
- **Tailwind CSS v4** (*Space Grotesk* para display + *Inter* + *JetBrains Mono*)
- **Motion** (`motion/react`) + **Lenis** (scroll inercial suave)
- **WebGL2** (`ParticleRays` no Hero + `OGL` `FlexCarousel` na galeria)
- **Phosphor Icons** (`@phosphor-icons/react`)

## Estrutura

```text
├── public/
│   ├── favicon-energicoimbra.svg # Favicon metálico dourado EC
│   └── images/                   # Fotografias e ilustrações técnicas
├── src/
│   ├── components/               # Seções dark-luxury da landing page
│   │   └── ui/                   # EnergicoimbraLogo, ParticleRays, MarketCard, FlexCarousel...
│   ├── data/energicoimbra.ts     # Dados verificados, projetos, etapas e FAQs (PT-PT)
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
