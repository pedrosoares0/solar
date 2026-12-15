# CLR Energia Solar — Energia Solar Fotovoltaica (Gravataí – RS)

Landing page em Preto Obsidiana & Dourado Metálico (*Space Grotesk*) com seção de método em destaque dourado e simulador de economia em Reais (`R$`) para a **CLR Energia Solar** (*Mauro Cristiano Dorneles Ribas — CLR Energia Solar*, Gravataí – RS).

## Stack

- **React 19** + **TypeScript** + **Vite 6**
- **Tailwind CSS v4** (*Space Grotesk* para display + *Inter* + *JetBrains Mono*)
- **Motion** (`motion/react`) + **Lenis** (scroll inercial suave)
- **OGL** (WebGL2 `FlexCarousel`)
- **Phosphor Icons** (`@phosphor-icons/react`)

## Estrutura

```text
├── public/
│   ├── favicon-clr.svg           # Favicon geométrico dourado da CLR
│   └── images/                   # Fotografias e ilustrações técnicas
├── src/
│   ├── components/               # Seções da landing page (incluindo ProcessTimeline dourada)
│   │   └── ui/                   # ClrLogo, MarketCard, FlexCarousel, Primitives...
│   ├── data/clr.ts               # Dados verificados da CLR Energia Solar, serviços, etapas e FAQs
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
