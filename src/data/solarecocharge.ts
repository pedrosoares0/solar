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
  category: 'Mobilidade Elétrica' | 'Residencial' | 'Empresarial';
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
    value: 120,
    suffix: ' kW',
    label: 'Carregadores V.E. AC/DC',
    detail: 'Fixos e portáteis de 2 a 120 kW — Wallbox, Volt-E, Solax e Schneider',
  },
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
    detail: 'Painéis solares com vida útil superior a 25 anos e alta fiabilidade',
  },
  {
    value: 100,
    suffix: '%',
    label: 'Chave na mão · DGEG',
    detail: 'Sem contratos nem mensalidades, com técnicos certificados pela DGEG',
  },
] as const;

export const PROJECTS: ProjectCase[] = [
  {
    id: 'carregadores-ve-residencial',
    category: 'Mobilidade Elétrica',
    title: 'Carregadores V.E. com Gestão Dinâmica & Integração Solar',
    location: 'Vila Verde · Braga',
    capacity: 'Wallbox · Volt-E · Solax · Schneider',
    saving: '2 kW a 120 kW · AC & DC',
    badge: 'Carregadores V.E.',
    summary:
      'Instalação certificada de carregadores fixos ou portáteis com balanceamento dinâmico de carga — carrega com excedente solar sem disparar o quadro elétrico.',
    image: '/images/ecocharge-ev-home.jpg',
  },
  {
    id: 'autoconsumo-vila-verde',
    category: 'Residencial',
    title: 'Autoconsumo Solar Fotovoltaico + Bateria de Lítio',
    location: 'Braga · Minho',
    capacity: 'UPAC + Inversor Híbrido',
    saving: 'Sem mensalidades · DGEG',
    badge: 'Chave na Mão',
    summary:
      'Unidade de produção para autoconsumo desenhada à medida com módulos de vida útil superior a 25 anos, baterias opcionais e registo oficial na DGEG.',
    image: '/images/ecocharge-solar-roof.jpg',
  },
  {
    id: 'fotovoltaico-carregamento-empresas',
    category: 'Empresarial',
    title: 'Solar Empresarial, Carregamento Rápido & Eletricidade',
    location: 'Minho & Douro Litoral',
    capacity: 'UPAC + Postos V.E. até 120 kW',
    saving: '> 15% retorno anual médio',
    badge: 'Empresas & Frotas',
    summary:
      'Soluções completas para empresas, oficinas e espaços comerciais: produção solar em cobertura, postos de carregamento rápido V.E. e certificação elétrica.',
    image: '/images/ecocharge-ev-business.jpg',
  },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    step: '01',
    title: 'Estudo físico ou virtual',
    description:
      'Analisamos a sua fatura elétrica, potência contratada, telhado e o seu veículo elétrico para dimensionar painéis, bateria e carregador V.E.',
    duration: 'Gratuito',
  },
  {
    step: '02',
    title: 'Análise de retorno clara',
    description:
      'Apresentamos um orçamento chave na mão transparente, com estimativa de poupança, rentabilidade real e sem contratos nem mensalidades.',
    duration: 'À medida',
  },
  {
    step: '03',
    title: 'Instalação certificada DGEG',
    description:
      'Os nossos técnicos certificados montam o sistema fotovoltaico, carregador V.E. com gestão dinâmica de carga e proteções no quadro elétrico.',
    duration: 'Chave na mão',
  },
  {
    step: '04',
    title: 'Registo & acompanhamento direto',
    description:
      'Tratamos do registo legal da UPAC na DGEG, configuramos a app de monitorização solar/V.E. e mantemos contacto direto com a mesma equipa.',
    duration: 'Pós-instalação',
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    question: 'Que carregadores de veículos elétricos instalam?',
    answer:
      'Comercializamos e instalamos carregadores fixos e portáteis de 2 kW até 120 kW (AC e DC) das marcas Wallbox, Volt-E, Solax Smart e Schneider, compatíveis com carros 100% elétricos e plug-in.',
  },
  {
    question: 'O carregador V.E. faz disparar o quadro elétrico de casa?',
    answer:
      'Não. Instalamos carregadores com gestão dinâmica (balanceamento de carga), que ajustam automaticamente a potência de carregamento para nunca ultrapassar a potência contratada.',
  },
  {
    question: 'Posso carregar o carro elétrico com energia dos painéis solares?',
    answer:
      'Sim. Integramos carregadores inteligentes (como Solax Smart e Wallbox) com o sistema fotovoltaico para aproveitar automaticamente o excedente solar gratuito.',
  },
  {
    question: 'Existem contratos de fidelização ou mensalidades?',
    answer:
      'Não. Trabalhamos com preço chave na mão transparente e registo legal da UPAC na DGEG incluído — o equipamento fica 100% seu, sem mensalidades.',
  },
  {
    question: 'Posso comprar na loja sem instalação ou pedir serviços elétricos?',
    answer:
      'Sim. Na loja física em Vila Verde e na loja online pode comprar com ou sem instalação (com consultoria ao seu eletricista). Também realizamos instalações elétricas, aumento de potência e certificações.',
  },
];
