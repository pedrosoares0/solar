export interface ServiceItem {
  id: string;
  tag: string;
  title: string;
  subtitle: string;
  description: string;
  highlights: string[];
  metricValue: string;
  metricLabel: string;
  image: string;
  accent: 'gold' | 'amber' | 'dark';
}

export interface ProjectCase {
  id: string;
  category:
    | 'Residencial'
    | 'Comercial & Empresarial'
    | 'Engenharia & Homologação';
  title: string;
  location: string;
  capacity: string;
  saving: string;
  badge: string;
  summary: string;
  image: string;
}

export interface ProcessStep {
  step: string;
  title: string;
  description: string;
  duration: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export const COMPANY = {
  brand: 'CLR Energia Solar',
  shortBrand: 'CLR',
  legalName: 'Mauro Cristiano Dorneles Ribas — CLR Energia Solar',
  tagline: 'Energia solar de alto desempenho para residências e empresas em Gravataí – RS.',
  cnpj: '41.203.235/0001-68',
  address: 'Rua Olinda – Gravataí, RS',
  coverageArea: 'Gravataí, Cachoeirinha, Porto Alegre e Região Metropolitana do RS',
  region: 'Gravataí · RS',
  phone: '(51) 99545-5512',
  phoneHref: 'tel:+5551995455512',
  whatsappHref: 'https://wa.me/5551995455512',
  instagramHandle: '@clr_energiasolar',
  instagramUrl: 'https://www.instagram.com/clr_energiasolar/',
  mapsUrl:
    'https://www.google.com/maps/place/CLR+Energia+Solar/@-29.921014,-51.653892,10z/data=!4m10!1m2!2m1!1senergia+solar!3m6!1s0x951973bf2e61d31b:0xabd92569b5afe3c9!8m2!3d-29.921014!4d-51.0441508!15sCg1lbmVyZ2lhIHNvbGFyWg8iDWVuZXJnaWEgc29sYXKSAR9zb2xhcl9lbmVyZ3lfZXF1aXBtZW50X3N1cHBsaWVymgEkQ2hkRFNVaE5NRzluUzBWSlEwRm5TVU5vZVU0MmJubEJSUkFC4AEA-gEECAAQKw!16s%2Fg%2F11q1lkzfdk?entry=ttu&g_ep=EgoyMDI2MTIxNC4wIKXMDSoASAFQAw%3D%3D',
  ctaPrimary: 'Solicitar Orçamento Grátis',
} as const;

export const NAV_LINKS = [
  { label: 'Soluções', href: '#solucoes' },
  { label: 'Simulador', href: '#simulador' },
  { label: 'Projetos', href: '#projetos' },
  { label: 'Método', href: '#processo' },
  { label: 'Sobre', href: '#sobre' },
] as const;

export const MARQUEE_ITEMS = [
  'Energia Solar Residencial',
  'Energia Solar Comercial & Empresarial',
  'Engenharia Fotovoltaica',
  'Instalação Elétrica & Adequação de Padrão',
  'Homologação RGE & CEEE Equatorial',
  'Gravataí & Região Metropolitana · RS',
] as const;

export const IMPACT_METRICS = [
  {
    value: 90,
    suffix: '%',
    label: 'Economia potencial',
    detail: 'Redução expressiva na conta de luz com sistemas dimensionados sob medida',
  },
  {
    value: 25,
    suffix: ' anos',
    label: 'Garantia de geração',
    detail: 'Módulos fotovoltaicos de alto rendimento com performance por décadas',
  },
  {
    value: 100,
    suffix: '%',
    label: 'Homologação inclusa',
    detail: 'Projeto técnico, ART e aprovação completa junto à RGE ou CEEE Equatorial',
  },
  {
    value: 360,
    suffix: '°',
    label: 'Engenharia & pós-venda',
    detail: 'Do dimensionamento inicial à manutenção preventiva, limpeza e suporte técnico',
  },
] as const;

export const PROJECTS: ProjectCase[] = [
  {
    id: 'solar-residencial',
    category: 'Residencial',
    title: 'Energia Solar Residencial — Casas & Sobrados',
    location: 'Gravataí & Cachoeirinha · RS',
    capacity: 'Projeto sob medida · On-Grid',
    saving: 'Até 90% de economia na conta',
    badge: 'Residencial',
    summary:
      'Sistemas fotovoltaicos calculados para o perfil real de consumo da sua casa ou sobrado, com instalação limpa, proteções CC/CA e acompanhamento pelo celular.',
    image: '/images/project-moradia.jpg',
  },
  {
    id: 'solar-comercial-empresarial',
    category: 'Comercial & Empresarial',
    title: 'Energia Solar para Lojas, Pavilhões, Escritórios & Indústrias',
    location: 'Gravataí, Porto Alegre & Região Metropolitana · RS',
    capacity: 'Alta demanda · Retorno acelerado',
    saving: 'Redução direta de custos fixos',
    badge: 'Empresarial',
    summary:
      'Engenharia fotovoltaica empresarial para cortar despesas recorrentes com eletricidade, proteger a margem operacional e valorizar o imóvel comercial.',
    image: '/images/project-industria.jpg',
  },
  {
    id: 'engenharia-homologacao-suporte',
    category: 'Engenharia & Homologação',
    title: 'Adequação de Padrão, Homologação & Manutenção Preventiva',
    location: 'Região Metropolitana do RS',
    capacity: 'ART + RGE / CEEE Equatorial',
    saving: 'Segurança e máxima performance',
    badge: 'Engenharia',
    summary:
      'Adequação elétrica de quadros e aterramento, homologação sem burocracia na concessionária e rotina de limpeza e inspeção técnica de módulos e inversores.',
    image: '/images/about-engineering.jpg',
  },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    step: '01',
    title: 'Estudo do consumo e do telhado',
    description:
      'Analisamos sua conta de luz, histórico de consumo, incidência solar e características da cobertura para definir o dimensionamento ideal sem desperdícios.',
    duration: 'Gratuito',
  },
  {
    step: '02',
    title: 'Engenharia & orçamento transparente',
    description:
      'Você recebe uma proposta clara com potência exata em kWp, economia mensal e anual projetada em reais, especificações dos equipamentos e estimativa de retorno.',
    duration: 'Sob medida',
  },
  {
    step: '03',
    title: 'Instalação elétrica & adequação',
    description:
      'Executamos a fixação dos módulos, montagem de quadros, proteções CC/CA, aterramento e adequação de padrão seguindo rigorosamente as normas técnicas.',
    duration: 'Execução direta',
  },
  {
    step: '04',
    title: 'Homologação, ativação & suporte',
    description:
      'Cuidamos da ART e aprovação completa junto à RGE ou CEEE Equatorial, entregamos o monitoramento ativo e seguimos ao seu lado com manutenção preventiva e limpeza.',
    duration: 'Pós-obra',
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    question: 'Quanto posso economizar na conta de luz com energia solar?',
    answer:
      'Um sistema fotovoltaico bem dimensionado pode reduzir em até 90% o valor da sua conta de luz, mantendo apenas a taxa mínima de disponibilidade da concessionária e encargos obrigatórios.',
  },
  {
    question: 'A CLR Energia Solar atende projetos residenciais e comerciais?',
    answer:
      'Sim. Projetamos e instalamos sistemas sob medida tanto para casas e sobrados quanto para lojas, pavilhões, escritórios e indústrias, sempre de acordo com o consumo real do imóvel.',
  },
  {
    question: 'Vocês cuidam da homologação na RGE e na CEEE Equatorial?',
    answer:
      'Sim. Assumimos toda a parte técnica e burocrática: projeto de engenharia fotovoltaica, emissão de ART, solicitação de acesso, vistoria e aprovação final junto à RGE ou CEEE Equatorial.',
  },
  {
    question: 'O serviço inclui adequação elétrica e manutenção depois da instalação?',
    answer:
      'Sim. Realizamos a instalação elétrica completa com proteções CC/CA, aterramento e adequação de padrão quando necessário, além de oferecer manutenção preventiva, limpeza de módulos e suporte técnico.',
  },
  {
    question: 'Qual região a CLR Energia Solar atende?',
    answer:
      'Nossa sede está localizada na Rua Olinda em Gravataí – RS, com atendimento ágil para Gravataí, Cachoeirinha, Porto Alegre e toda a Região Metropolitana do Rio Grande do Sul.',
  },
];
