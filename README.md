# Sunnyclouds Energias Renováveis — Energia Solar e Instalações DGEG (Almada, Portugal)

Landing page arquitetónica (Azul Marinho `#0A1628` + Branco Limpo `#FFFFFF` / `#F4F7FB` + Amarelo Dourado `#F2B705` + *Space Grotesk*) e simulador de poupança em Euros (`€`) para a **Sunnyclouds Energias Renováveis, Unipessoal, Lda.** (Pragal, Almada — Margem Sul & Grande Lisboa).

## Stack

- **React 19** + **TypeScript** + **Vite 6**
- **Tailwind CSS v4** (*Space Grotesk* para display + *Inter* + *JetBrains Mono*)
- **Motion** (`motion/react`) + **Lenis** (scroll inercial suave)
- **OGL** (WebGL2 `FlexCarousel`)
- **Phosphor Icons** (`@phosphor-icons/react`)

## Estrutura

```text
├── public/
│   ├── favicon-sunnyclouds.svg   # Favicon monograma SC em azul marinho e amarelo dourado
│   └── images/                   # Fotografias e ilustrações técnicas
├── src/
│   ├── components/               # Secções alternadas azul marinho e branco limpo
│   │   └── ui/                   # SunnycloudsLogo, MarketCard, FlexCarousel, Primitives...
│   ├── data/sunnyclouds.ts       # Dados verificados, serviços PT-PT, etapas e FAQs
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
