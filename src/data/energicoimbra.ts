export interface ProjectCase {
  id: string;
  category: 'Solar Fotovoltaico' | 'Climatização & AQS' | 'Elétrica & Empresas';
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
  brand: 'EnergiCoimbra',
  shortBrand: 'EnergiCoimbra',
  legalName: 'Energicoimbra, Unipessoal, Lda.',
  nif: '510 949 614',
  cae: '43210',
  address: 'Rua Aquilino Ribeiro, Lote E, Loja C',
  postal: '3020-096 Coimbra',
  region: 'Coimbra · Portugal',
  phone: '+351 919 144 977',
  phoneHref: 'tel:+351919144977',
  landline: '239 913 558',
  landlineHref: 'tel:+351239913558',
  whatsappHref: 'https://wa.me/351919144977',
  email: 'energicoimbra@gmail.com',
  emailHref: 'mailto:energicoimbra@gmail.com',
  facebookUrl: 'https://www.facebook.com/EnergiCoimbra/',
  mapsUrl:
    'https://www.google.com/maps/place/Energicoimbra+Unip.+Lda/@40.5964965,-8.9461734,8.71z/data=!4m6!3m5!1s0xd22ff1887fa7b55:0x7f763395ded183e5!8m2!3d40.2684627!4d-8.3983465!16s%2Fg%2F11qqspxj4m?entry=ttu&g_ep=EgoyMDI2MTIxNS4wIKXMDSoASAFQAw%3D%3D',
  ctaPrimary: 'Pedir Estudo Gratuito',
} as const;

export const NAV_LINKS = [
  { label: 'Soluções', href: '#solucoes' },
  { label: 'Simulador', href: '#simulador' },
  { label: 'Projetos', href: '#projetos' },
  { label: 'Método', href: '#processo' },
  { label: 'Sobre', href: '#sobre' },
] as const;

export const MARQUEE_ITEMS = [
  'Energia Solar Fotovoltaica',
  'Coletores Solares Térmicos',
  'Bombas de Calor & AQS',
  'Climatização & Gases Fluorados',
  'Instalações Elétricas CAE 43210',
  'Coimbra & Região Centro',
] as const;

export const IMPACT_METRICS = [
  {
    value: 80,
    suffix: '%',
    label: 'Poupança potencial',
    detail: 'Redução direta na fatura elétrica com autoconsumo solar bem dimensionado',
  },
  {
    value: 25,
    suffix: ' anos',
    label: 'Garantia de produção',
    detail: 'Painéis fotovoltaicos de alta eficiência com desempenho linear por décadas',
  },
  {
    value: 360,
    suffix: '°',
    label: 'Solar · Elétrica · AVAC',
    detail: 'Fotovoltaico, solar térmico, bombas de calor, ar condicionado e quadros elétricos',
  },
  {
    value: 100,
    suffix: '%',
    label: 'Equipa certificada',
    detail: 'Certificação em Gases Fluorados, instalações CAE 43210 e elegibilidade Fundo Ambiental',
  },
] as const;

export const PROJECTS: ProjectCase[] = [
  {
    id: 'autoconsumo-moradias-coimbra',
    category: 'Solar Fotovoltaico',
    title: 'Autoconsumo Fotovoltaico & Armazenamento para Moradias',
    location: 'Coimbra & Concelhos Limítrofes',
    capacity: 'Fotovoltaico + Bateria Opcional',
    saving: 'Até 80% menos na fatura',
    badge: 'Autoconsumo',
    summary:
      'Sistemas solares fotovoltaicos dimensionados ao perfil real de consumo da sua moradia, com registo DGEG, monitorização em tempo real e opção de bateria híbrida.',
    image: '/images/project-moradia.jpg',
  },
  {
    id: 'climatizacao-bombas-calor-aqs',
    category: 'Climatização & AQS',
    title: 'Bombas de Calor, Ar Condicionado & Coletores Solares Térmicos',
    location: 'Distrito de Coimbra · Gases Fluorados',
    capacity: 'AVAC + AQS + Aquecimento Central',
    saving: 'Conforto térmico o ano inteiro',
    badge: 'Certificada',
    summary:
      'Instalação, manutenção e reparação de ar condicionado, ventilação, bombas de calor e coletores solares térmicos por técnicos certificados em gases fluorados.',
    image: '/images/service-aerotermia.jpg',
  },
  {
    id: 'eletrica-autoconsumo-empresas',
    category: 'Elétrica & Empresas',
    title: 'Instalações Elétricas Certificadas & Autoconsumo Empresarial',
    location: 'Coimbra & Região Centro · CAE 43210',
    capacity: 'Quadros · Redes · Fotovoltaico',
    saving: 'Solução integrada chave-na-mão',
    badge: 'Empresas',
    summary:
      'Execução de instalações elétricas, telecomunicações, adequação de quadros e centrais solares comerciais para reduzir custos operacionais com segurança técnica.',
    image: '/images/project-industria.jpg',
  },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    step: '01',
    title: 'Análise de fatura e visita técnica',
    description:
      'Avaliamos a sua fatura de eletricidade, o perfil de consumo da moradia ou empresa, o telhado e eventuais necessidades de climatização ou instalação elétrica.',
    duration: 'Gratuito',
  },
  {
    step: '02',
    title: 'Estudo técnico e proposta transparente',
    description:
      'Recebe um dimensionamento rigoroso em euros — produção anual estimada em Coimbra, poupança prevista, retorno do investimento e elegibilidade para apoios.',
    duration: 'Sob medida',
  },
  {
    step: '03',
    title: 'Instalação solar, elétrica e climatização',
    description:
      'A nossa equipa executa a montagem completa com rigor normativo, certificação em gases fluorados para AVAC/bombas de calor e acabamentos cuidados.',
    duration: 'Execução direta',
  },
  {
    step: '04',
    title: 'Registo DGEG, monitorização e assistência',
    description:
      'Tratamos do enquadramento técnico junto da DGEG/E-REDES, ativamos a monitorização no telemóvel e asseguramos manutenção e apoio pós-venda em Coimbra.',
    duration: 'Pós-obra',
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    question: 'Que serviços a EnergiCoimbra executa além de painéis solares?',
    answer:
      'Para além de energia solar fotovoltaica e térmica (coletores solares), realizamos instalações elétricas (CAE 43210), bombas de calor, aquecimento central, ventilação e ar condicionado, tudo integrado por uma só equipa.',
  },
  {
    question: 'A EnergiCoimbra é certificada para instalar ar condicionado e bombas de calor?',
    answer:
      'Sim. A Energicoimbra, Unipessoal, Lda. dispõe de certificação legal para manuseamento de gases fluorados, garantindo instalações seguras, conformes com a lei e elegíveis para garantias de fabricante.',
  },
  {
    question: 'Posso candidatar o meu projeto a apoios de eficiência energética?',
    answer:
      'Sim. A EnergiCoimbra consta em listagens oficiais de fornecedores elegíveis para programas de eficiência energética (como o Fundo Ambiental), fornecendo toda a documentação técnica necessária.',
  },
  {
    question: 'Tratam do registo da UPAC na DGEG e ligação à E-REDES?',
    answer:
      'Sim. Acompanhamos todo o processo técnico desde o dimensionamento e instalação elétrica até ao registo da unidade de autoconsumo e configuração da monitorização no seu telemóvel.',
  },
  {
    question: 'Qual é a zona de atuação da EnergiCoimbra?',
    answer:
      'A nossa sede fica em Coimbra (Rua Aquilino Ribeiro, Lote E, Loja C, 3020-096) e atendemos todo o distrito de Coimbra e Região Centro em projetos residenciais e empresariais.',
  },
];
