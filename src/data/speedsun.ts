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
  accent: 'orange' | 'deep' | 'amber';
}

export interface ProjectCase {
  id: string;
  category: 'Residencial' | 'Empresarial' | 'Solar Térmico';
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

export interface FaqItem {
  question: string;
  answer: string;
}

export const COMPANY = {
  brand: 'SpeedSun',
  legalName: 'Speedsun – Energias Renováveis, Lda.',
  foundedYear: 2011,
  nif: '509 968 350',
  address: 'Rua A, Lt P8E, Armazém F',
  postal: '6000-459 Castelo Branco, Portugal',
  region: 'Castelo Branco',
  phone: '+351 914 560 520',
  phoneHref: 'tel:+351914560520',
  whatsappHref: 'https://wa.me/351914560520',
  email: 'geral@speedsun.pt',
  emailHref: 'mailto:geral@speedsun.pt',
  websiteUrl: 'https://speedsun.pt/',
  mapsUrl:
    'https://www.google.com/maps/place/Speedsun+Energias+Renov%C3%A1veis+Lda/@39.8211173,-7.5258619,14.06z/data=!4m10!1m2!2m1!1senergia+solar!3m6!1s0xd3d5dad8d1d747d:0x43f41a9dd7a956c0!8m2!3d39.8083982!4d-7.5218997!15sCg1lbmVyZ2lhIHNvbGFykgEfc29sYXJfZW5lcmd5X2VxdWlwbWVudF9zdXBwbGllcuABAA!16s%2Fg%2F11tfcsfrw_?entry=ttu&g_ep=EgoyMDI2MTEzMC4wIKXMDSoASAFQAw%3D%3D',
  ctaPrimary: 'Pedir Estudo Gratuito',
} as const;

export const NAV_LINKS = [
  { label: 'Soluções', href: '#solucoes' },
  { label: 'Simulador', href: '#simulador' },
  { label: 'Projetos', href: '#projetos' },
  { label: 'Processo', href: '#processo' },
  { label: 'Sobre', href: '#sobre' },
] as const;

export const IMPACT_METRICS = [
  {
    value: 15,
    suffix: '+',
    label: 'Anos de experiência',
    detail: 'Ativos em energias renováveis desde agosto de 2011',
  },
  {
    value: 900,
    suffix: '+',
    label: 'Sistemas instalados',
    detail: 'Entre habitações, explorações agrícolas e empresas na Beira Interior',
  },
  {
    value: 25,
    suffix: ' anos',
    label: 'Garantia linear',
    detail: 'Equipamentos fotovoltaicos e solares de fabricantes Tier-1',
  },
  {
    value: 100,
    suffix: '%',
    label: 'Chave na mão',
    detail: 'Projeto, licenciamento UPAC/UPP na DGEG e assistência própria',
  },
] as const;

export const PROJECTS: ProjectCase[] = [
  {
    id: 'minigeracao-aves-e-reis',
    category: 'Empresarial',
    title: 'Minigeração Aves e Reis — Produção Solar Empresarial',
    location: 'Beira Interior · Centro',
    capacity: 'Minigeração Fotovoltaica',
    saving: 'Autoconsumo & Venda à Rede',
    year: '2025',
    summary:
      'Instalação fotovoltaica fixa de elevada fiabilidade desenhada pela SpeedSun para compensação dos consumos industriais diurnos e máxima produção anual.',
    image: '/images/project-industria.jpg',
  },
  {
    id: 'moradia-castelo-branco',
    category: 'Residencial',
    title: 'Moradia Contemporânea com Autoconsumo Solar + Bateria',
    location: 'Castelo Branco',
    capacity: '6,6 kWp + 10 kWh Lítio',
    saving: '78% de autoconsumo',
    year: '2025',
    summary:
      'Integração estética all-black na cobertura associada a bateria de lítio residencial, gestão inteligente de consumos e posto de carregamento EV.',
    image: '/images/project-moradia.jpg',
  },
  {
    id: 'solar-termico-beira',
    category: 'Solar Térmico',
    title: 'Solar Térmico, Aerotermia & Conforto Térmico Integrado',
    location: 'Castelo Branco · Beira Interior',
    capacity: 'Solar Térmico + Aerotermia 14 kW',
    saving: 'Classe Energética A+',
    year: '2024',
    summary:
      'Sistema híbrido de circulação forçada e bomba de calor aerotérmica para águas quentes sanitárias e climatização eficiente ao longo de todo o ano.',
    image: '/images/service-climatizacao.jpg',
  },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    step: '01',
    title: 'Auditoria no local',
    description:
      'Analisamos a sua fatura elétrica, orientação solar da cobertura, sombreamentos e necessidades energéticas reais em Castelo Branco e região.',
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
      'A nossa equipa técnica própria executa a montagem mecânica, elétrica e hidráulica com acabamento limpo, rápido e rigorosamente normativo.',
    duration: '1–3 dias',
  },
  {
    step: '04',
    title: 'Registo & acompanhamento',
    description:
      'Tratamos do registo UPAC/UPP na DGEG, configuramos a monitorização em tempo real no telemóvel e asseguramos manutenção contínua.',
    duration: 'Pós-instalação',
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    question: 'Tratam do licenciamento e registo na DGEG?',
    answer:
      'Sim. Entregamos tudo chave na mão: projeto, instalação certificada, registo UPAC ou UPP na DGEG e articulação com a E-REDES.',
  },
  {
    question: 'Posso instalar a bateria apenas mais tarde?',
    answer:
      'Sim. Instalamos um inversor híbrido preparado para receber bateria de lítio no futuro, sem precisar de substituir equipamentos.',
  },
  {
    question: 'Qual o tempo de retorno em Castelo Branco?',
    answer:
      'Com a elevada radiação solar da Beira Interior, o retorno situa-se em média entre 3,5 e 5,5 anos em habitações e 3 a 4 anos em empresas.',
  },
  {
    question: 'Instalam sistemas isolados da rede e bombagem solar?',
    answer:
      'Sim. A SpeedSun projeta e instala sistemas off-grid com baterias e soluções de bombagem solar agrícola para quintas e terrenos sem acesso à rede.',
  },
  {
    question: 'Fazem assistência e manutenção de sistemas existentes?',
    answer:
      'Sim. A nossa equipa técnica assegura manutenção preventiva, limpeza, diagnóstico e assistência a sistemas fotovoltaicos e solares térmicos.',
  },
];
