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
  category: 'Residencial' | 'Mobilidade Elétrica' | 'Empresarial';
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
  brand: 'Solar EcoCharge',
  legalName: 'Solar EcoCharge · Adexintel, Unipessoal Lda.',
  tagline: 'Energia na vantagem, sempre.',
  nif: '517 942 887',
  address: 'Rua dos Bombeiros, nº 104, R/C',
  postal: '4730-752 Vila Verde, Braga, Portugal',
  region: 'Vila Verde · Braga',
  phone: '+351 910 910 580',
  phoneHref: 'tel:+351910910580',
  whatsappHref: 'https://wa.me/351910910580',
  email: 'geral@solarecocharge.pt',
  emailHref: 'mailto:geral@solarecocharge.pt',
  websiteUrl: 'https://solarecocharge.pt/',
  shopUrl: 'https://solarecocharge.pt/loja/',
  mapsUrl:
    'https://www.google.com/maps/place/Solar+EcoCharge/@41.5563926,-8.502317,10.89z/data=!4m10!1m2!2m1!1senergia+solar!3m6!1s0xd25012d20c1c8b5:0x95f5ee30cc1d5b8b!8m2!3d41.646981!4d-8.4371013!15sCg1lbmVyZ2lhIHNvbGFyWg8iDWVuZXJnaWEgc29sYXKSARRzb2xhcl9lbmVyZ3lfY29tcGFueZoBJENoZERTVWhOTUc5blMwVkpRMEZuU1VRNU1EWXpRbXAzUlJBQuABAPoBBQjPAxAm!16s%2Fg%2F11kr_hmfy3?entry=ttu&g_ep=EgoyMDI2MTIwNy4wIKXMDSoASAFQAw%3D%3D',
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
    suffix: '%+',
    label: 'Retorno médio anual',
    detail: 'Rentabilidade estimada em instalações solares bem dimensionadas',
  },
  {
    value: 25,
    suffix: ' anos',
    label: 'Garantia de eficiência',
    detail: 'Painéis solares com vida útil superior a 25 anos e elevada fiabilidade',
  },
  {
    value: 120,
    suffix: ' kW',
    label: 'Carregadores V.E.',
    detail: 'Soluções de 2 kW a 120 kW — Wallbox, Volt-E, Solax e Schneider',
  },
  {
    value: 100,
    suffix: '%',
    label: 'Chave na mão',
    detail: 'Sem contratos nem mensalidades, com técnicos certificados pela DGEG',
  },
] as const;

export const PROJECTS: ProjectCase[] = [
  {
    id: 'autoconsumo-vila-verde',
    category: 'Residencial',
    title: 'Autoconsumo Solar Fotovoltaico + Bateria de Lítio',
    location: 'Vila Verde · Braga',
    capacity: 'UPAC + Bateria Lítio',
    saving: 'Sem mensalidades · DGEG',
    badge: 'Chave na Mão',
    summary:
      'Unidade de produção para autoconsumo desenhada à medida com inversores híbridos, baterias opcionais e registo legal na DGEG, sem contratos nem mensalidades.',
    image: '/images/project-moradia.jpg',
  },
  {
    id: 'carregadores-ve-braga',
    category: 'Mobilidade Elétrica',
    title: 'Carregadores de Veículos Elétricos (2 a 120 kW)',
    location: 'Braga · Minho',
    capacity: 'Wallbox · Volt-E · Solax · Schneider',
    saving: 'Carga rápida certificada',
    badge: 'V.E. & Solar',
    summary:
      'Fornecimento e instalação certificada de carregadores fixos ou portáteis para carros 100% elétricos e plug-in, com integração opcional em sistemas solares.',
    image: '/images/service-fotovoltaico.jpg',
  },
  {
    id: 'fotovoltaico-empresarial-minho',
    category: 'Empresarial',
    title: 'Autoconsumo Empresarial & Serviços de Eletricidade',
    location: 'Minho & Douro Litoral',
    capacity: 'UPAC Empresarial + Quadros',
    saving: '> 15% retorno anual médio',
    badge: 'Certificado DGEG',
    summary:
      'Dimensionamento fotovoltaico para empresas, remodelações elétricas, aumento de potência e certificação técnica em todo o Minho, Douro Litoral e país.',
    image: '/images/project-industria.jpg',
  },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    step: '01',
    title: 'Estudo físico ou virtual',
    description:
      'Analisamos a sua fatura elétrica, o perfil de consumo, a cobertura e as necessidades de carregamento V.E. — presencialmente ou à distância.',
    duration: 'Gratuito',
  },
  {
    step: '02',
    title: 'Análise de retorno clara',
    description:
      'Apresentamos um orçamento chave na mão transparente, com estimativa de produção, rentabilidade do investimento e sem contratos nem mensalidades.',
    duration: 'À medida',
  },
  {
    step: '03',
    title: 'Instalação certificada DGEG',
    description:
      'Os nossos técnicos certificados executam a montagem fotovoltaica, baterias, carregadores V.E. e adequação elétrica com rigor normativo.',
    duration: 'Chave na mão',
  },
  {
    step: '04',
    title: 'Registo & acompanhamento direto',
    description:
      'Tratamos do registo legal da UPAC na DGEG e asseguramos contacto direto com a mesma equipa antes, durante e após a instalação.',
    duration: 'Pós-instalação',
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    question: 'Tratam do registo legal da instalação solar na DGEG?',
    answer:
      'Sim. As nossas instalações são executadas por técnicos certificados pela DGEG e incluem o registo legal da sua Unidade de Produção para Autoconsumo (UPAC).',
  },
  {
    question: 'Existem contratos de fidelização ou mensalidades?',
    answer:
      'Não. Trabalhamos com preço chave na mão transparente — o equipamento fica 100% seu, sem contratos de fidelização nem mensalidades escondidas.',
  },
  {
    question: 'Que carregadores de veículos elétricos instalam?',
    answer:
      'Comercializamos e instalamos carregadores fixos e portáteis de 2 kW até 120 kW (Wallbox, Volt-E, Solax, Schneider), compatíveis com viaturas 100% elétricas e híbridas plug-in.',
  },
  {
    question: 'Posso comprar apenas os equipamentos na loja sem instalação?',
    answer:
      'Sim. Na loja online e física da Solar EcoCharge pode adquirir equipamentos com ou sem instalação — e, se usar o seu eletricista, oferecemos consultoria técnica de apoio.',
  },
  {
    question: 'Também realizam serviços gerais de eletricidade?',
    answer:
      'Sim. Além de energia solar e carregadores V.E., executamos instalações elétricas, remodelações, aumento de potência, certificações e resolução de avarias.',
  },
];
