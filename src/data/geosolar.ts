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
  accent: 'geo' | 'solar' | 'emerald';
}

export interface ProjectCase {
  id: string;
  category: 'Residencial' | 'Empresarial' | 'Climatização';
  title: string;
  location: string;
  capacity: string;
  saving: string;
  year: string;
  summary: string;
  image: string;
}

export interface ProcessStep {
  step: string;
  title: string;
  description: string;
  duration: string;
}

export interface Testimonial {
  id: string;
  quote: string;
  author: string;
  role: string;
  location: string;
  system: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export const COMPANY = {
  brand: 'GeoSolar',
  legalName: 'Géosolar – Energias Renováveis e Climatização, Lda.',
  foundedYear: 2008,
  nif: '508 429 668',
  address: 'Av. Tenente Coronel Silva Simões, Nº 288, R/C Dtº',
  postal: '3515-150 Viseu, Portugal',
  phone: '+351 232 083 631',
  phoneHref: 'tel:+351232083631',
  email: 'geosolar.lda@gmail.com',
  emailHref: 'mailto:geosolar.lda@gmail.com',
  mapsUrl:
    'https://www.google.com/maps/place/Geosolar,+Lda./@40.687299,-7.915416,15z/',
  linkedinUrl: 'https://www.linkedin.com/in/geosolar-lda-b4a58197/',
  ctaPrimary: 'Pedir Estudo Gratuito',
} as const;

export const NAV_LINKS = [
  { label: 'Soluções', href: '#solucoes' },
  { label: 'Simulador', href: '#simulador' },
  { label: 'Projetos', href: '#projetos' },
  { label: 'Processo', href: '#processo' },
  { label: 'Sobre', href: '#sobre' },
] as const;

export const SERVICES: ServiceItem[] = [
  {
    id: 'fotovoltaico',
    tag: 'Fotovoltaico & Baterias',
    title: 'Autoconsumo Solar 24h',
    subtitle: 'Produza a sua eletricidade de dia e utilize-a durante a noite.',
    description:
      'Dimensionamos sistemas fotovoltaicos de alta eficiência com inversores híbridos e baterias de lítio integradas, reduzindo drasticamente a dependência da rede elétrica em moradias e empresas.',
    highlights: [
      'Módulos monocristalinos Tier-1 com 25 anos de garantia de rendimento',
      'Armazenamento inteligente para autonomia noturna e backup',
      'Integração com carregadores de veículos elétricos (Wallbox)',
    ],
    metricValue: 'Até 75%',
    metricLabel: 'Redução na fatura elétrica',
    image: '/images/service-fotovoltaico.jpg',
    accent: 'solar',
  },
  {
    id: 'aerotermia',
    tag: 'Aerotermia & Geotermia',
    title: 'Bombas de Calor & Solar Térmico',
    subtitle: 'Águas quentes sanitárias e piso radiante com eficiência A+++.',
    description:
      'Aproveitamos a energia renovável do ar exterior, do subsolo e da radiação solar térmica para garantir conforto térmico constante durante todo o ano, mesmo nos invernos rigorosos de Viseu.',
    highlights: [
      'Aquecimento central hidráulico, arrefecimento e AQS num único sistema',
      'Coletores solares térmicos de elevada absorção para baixa insolação',
      'Soluções geotérmicas de baixíssimo consumo elétrico operacional',
    ],
    metricValue: 'COP 4.8',
    metricLabel: 'Eficiência sazonal máxima',
    image: '/images/service-aerotermia.jpg',
    accent: 'geo',
  },
  {
    id: 'climatizacao',
    tag: 'Climatização & Conforto',
    title: 'Ar Condicionado & Ventilação',
    subtitle: 'Conforto silencioso integrado na arquitetura de cada espaço.',
    description:
      'Projetamos e instalamos soluções de climatização residencial e comercial — desde sistemas de condutas ocultas até unidades murais de design discreto com purificação de ar avançada.',
    highlights: [
      'Instalação técnica certificada (CAE 43222) sem comprometer a estética',
      'Controlo inteligente por divisão via aplicação móvel',
      'Manutenção preventiva e assistência técnica dedicada em Viseu',
    ],
    metricValue: '19 dB',
    metricLabel: 'Operação ultra-silenciosa',
    image: '/images/service-climatizacao.jpg',
    accent: 'emerald',
  },
];

export const IMPACT_METRICS = [
  {
    value: 18,
    suffix: '+',
    label: 'Anos de engenharia',
    detail: 'Ativos em Viseu desde fevereiro de 2008',
  },
  {
    value: 850,
    suffix: '+',
    label: 'Sistemas instalados',
    detail: 'Entre habitações, quintas e empresas no Centro',
  },
  {
    value: 25,
    suffix: ' anos',
    label: 'Garantia linear',
    detail: 'Equipamentos selecionados de fabricantes Tier-1',
  },
  {
    value: 100,
    suffix: '%',
    label: 'Chave na mão',
    detail: 'Projeto, licenciamento DGEG e assistência própria',
  },
] as const;

export const PROJECTS: ProjectCase[] = [
  {
    id: 'quinta-dao',
    category: 'Empresarial',
    title: 'Unidade Agroindustrial e Adega na Região do Dão',
    location: 'Viseu · Região do Dão',
    capacity: '48 kWp Fotovoltaico',
    saving: '€14.200 / ano estimados',
    year: '2025',
    summary:
      'Cobertura fotovoltaica orientada a sul para compensação integral dos consumos diurnos de frio industrial e climatização de caves.',
    image: '/images/project-industria.jpg',
  },
  {
    id: 'moradia-repesses',
    category: 'Residencial',
    title: 'Moradia Contemporânea com Autonomia Solar + Bateria',
    location: 'Repeses, Viseu',
    capacity: '6,6 kWp + 10 kWh Lítio',
    saving: '78% de autoconsumo',
    year: '2025',
    summary:
      'Integração estética all-black na cobertura associada a bateria residencial, bomba de calor aerotérmica e posto de carregamento EV.',
    image: '/images/project-moradia.jpg',
  },
  {
    id: 'conforto-jugueiros',
    category: 'Climatização',
    title: 'Climatização Invisível e Piso Radiante Hidráulico',
    location: 'Jugueiros, Viseu',
    capacity: 'Aerotermia 14 kW + Condutas',
    saving: 'Classe Energética A+',
    year: '2024',
    summary:
      'Sistema híbrido de climatização silenciosa por difusores lineares ocultos combinado com apoio solar térmico para águas quentes.',
    image: '/images/service-climatizacao.jpg',
  },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    step: '01',
    title: 'Auditoria no local',
    description:
      'Analisamos a sua fatura elétrica, orientação solar da cobertura, sombreamentos e necessidades térmicas reais em Viseu e região.',
    duration: 'Dia 1–2',
  },
  {
    step: '02',
    title: 'Projeto & retorno real',
    description:
      'Entregamos um estudo técnico-económico transparente com produção mensal estimada, payback realista e equipamentos especificados.',
    duration: 'Dia 3–5',
  },
  {
    step: '03',
    title: 'Instalação certificada',
    description:
      'A nossa equipa técnica própria executa a montagem mecânica, elétrica e hidráulica com acabamento limpo, seguro e normativo.',
    duration: '1–3 dias',
  },
  {
    step: '04',
    title: 'Registo & acompanhamento',
    description:
      'Tratamos do registo UPAC/DGEG, configuramos a monitorização em tempo real no telemóvel e asseguramos manutenção contínua.',
    duration: 'Pós-instalação',
  },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 't1',
    quote:
      'A fatura de eletricidade baixou para menos de um terço logo no primeiro mês. Instalação irrepreensível no telhado e equipa sempre disponível.',
    author: 'Henrique Almeida',
    role: 'Proprietário de Moradia',
    location: 'Abraveses, Viseu',
    system: 'Fotovoltaico 5,4 kWp + Bateria',
  },
  {
    id: 't2',
    quote:
      'Substituímos o aquecimento a gasóleo por bomba de calor com apoio solar. A casa mantém 21 °C todo o inverno com uma fração do custo.',
    author: 'Cláudia Ferreira',
    role: 'Arquiteta',
    location: 'Viseu Centro',
    system: 'Aerotermia + Piso Radiante',
  },
  {
    id: 't3',
    quote:
      'O estudo financeiro que a GeoSolar apresentou bateu certo ao cêntimo com a produção real do primeiro ano da nossa oficina.',
    author: 'Mário Loureiro',
    role: 'Diretor-Geral',
    location: 'Parque Industrial de Coimbrões',
    system: 'UPAC Empresarial 30 kWp',
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    question: 'Tratam do licenciamento e registo na DGEG?',
    answer:
      'Sim. Entregamos tudo chave na mão: projeto, instalação certificada, registo UPAC na DGEG e articulação com a E-REDES.',
  },
  {
    question: 'Posso instalar a bateria apenas mais tarde?',
    answer:
      'Sim. Instalamos um inversor híbrido preparado para receber bateria de lítio no futuro, sem precisar de substituir equipamentos.',
  },
  {
    question: 'Qual o tempo de retorno do investimento em Viseu?',
    answer:
      'Em média 4 a 6 anos em habitações e 3 a 4 anos em empresas, para sistemas com vida útil superior a 25 anos.',
  },
  {
    question: 'Fazem assistência e manutenção de sistemas existentes?',
    answer:
      'Sim. A nossa equipa residente em Viseu realiza manutenção preventiva, higienização e reparação de solar, bombas de calor e ar condicionado.',
  },
  {
    question: 'Posso combinar solar com aerotermia e AC?',
    answer:
      'Sim — é a combinação mais eficiente. Usa a eletricidade gratuita do sol para aquecimento, arrefecimento e águas quentes com custo mínimo.',
  },
];
