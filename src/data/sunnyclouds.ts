export const COMPANY = {
  brand: 'Sunnyclouds',
  brandFull: 'Sunnyclouds Energias Renováveis',
  legalName: 'Sunnyclouds Energias Renováveis, Unipessoal, Lda.',
  nif: '516 430 874',
  founder: 'Paulo Jorge Filipe',
  founderFull: 'Paulo Jorge da Costa Filipe',
  address: 'Rua dos Lusíadas, Nº 5, 2º Esq., Pragal',
  postal: '2805-027 Almada',
  city: 'Almada',
  region: 'Margem Sul & Grande Lisboa',
  mapsUrl:
    'https://www.google.com/maps/place/Paulo+Jorge+Filipe+Sunnyclouds+Energias+Renov%C3%A1veis/@38.6501746,-9.1748242,17z/data=!4m6!3m5!1s0xd19353f3e3da8ef:0xe8b1d99976c8cfb8!8m2!3d38.650245!4d-9.1723986!16s%2Fg%2F1hc2qx9tm?entry=ttu&g_ep=EgoyMDI2MTIxNC4wIKXMDSoASAFQAw%3D%3D',
  linkedinUrl:
    'https://www.linkedin.com/in/paulo-jorge-da-costa-filipe-a7822142/',
  localTradesUrl:
    'https://www.localtrades.pt/nl/directory/paulo-jorge-filipe-sunnyclouds-energias-renovaveis',
  ctaPrimary: 'Pedir Estudo Gratuito',
} as const;

export const NAV_LINKS = [
  { label: 'Soluções', href: '#solucoes' },
  { label: 'Simulador', href: '#simulador' },
  { label: 'Projetos', href: '#projetos' },
  { label: 'Processo', href: '#processo' },
  { label: 'Sobre', href: '#sobre' },
  { label: 'FAQ', href: '#faq' },
] as const;

export const MARQUEE_ITEMS = [
  'AUTOCONSUMO FOTOVOLTAICO',
  'SISTEMAS HÍBRIDOS & BATERIAS',
  'INSTALAÇÕES ELÉTRICAS DGEG',
  'CONSULTORIA DE FATURA SOLAR',
  'CLIMATIZAÇÃO & EFICIÊNCIA',
  'LICENCIAMENTO E-REDES',
  'ALMADA · MARGEM SUL & GRANDE LISBOA',
] as const;

export interface ImpactMetric {
  value: number;
  suffix: string;
  label: string;
  detail: string;
}

export const IMPACT_METRICS: ImpactMetric[] = [
  {
    value: 2017,
    suffix: '',
    label: 'Foco em Energia Solar',
    detail: 'Dedicação contínua ao fotovoltaico e constituição da Sunnyclouds em 2021',
  },
  {
    value: 85,
    suffix: '%',
    label: 'Poupança Estimada',
    detail: 'Redução direta na fatura elétrica com autoconsumo e baterias',
  },
  {
    value: 1650,
    suffix: '',
    label: 'kWh / kWp por Ano',
    detail: 'Elevado rendimento solar anual em Almada, Setúbal e Grande Lisboa',
  },
  {
    value: 25,
    suffix: ' anos',
    label: 'Garantia de Produção',
    detail: 'Módulos certificados com execução elétrica qualificada DGEG',
  },
];

export interface ProjectCase {
  id: string;
  category: 'Moradias & Autoconsumo' | 'Híbrido & Baterias' | 'Empresas & DGEG';
  title: string;
  location: string;
  summary: string;
  capacity: string;
  saving: string;
  image: string;
}

export const PROJECTS: ProjectCase[] = [
  {
    id: 'autoconsumo-moradia',
    category: 'Moradias & Autoconsumo',
    title: 'Autoconsumo Solar para Moradias',
    location: 'Almada, Seixal & Margem Sul',
    summary:
      'Sistemas fotovoltaicos dimensionados à medida do perfil horário da família, com fixação estanque, quadro de proteções certificado e monitorização em tempo real.',
    capacity: '3,5 kWp a 10 kWp',
    saving: 'Até 75% menos na fatura',
    image: '/images/project-moradia.jpg',
  },
  {
    id: 'hibrido-baterias',
    category: 'Híbrido & Baterias',
    title: 'Armazenamento Híbrido Inteligente',
    location: 'Distrito de Setúbal & Grande Lisboa',
    summary:
      'Inversores híbridos com baterias de lítio que guardam o excedente diurno para consumo noturno, elevando a autonomia energética e protegendo contra oscilações da rede.',
    capacity: 'Baterias 5 a 15 kWh',
    saving: 'Até 88% de autoconsumo',
    image: '/images/service-aerotermia.jpg',
  },
  {
    id: 'empresarial-dgeg',
    category: 'Empresas & DGEG',
    title: 'Instalações Empresariais & Quadros DGEG',
    location: 'Grande Lisboa & Península de Setúbal',
    summary:
      'Projetos solares comerciais, reformulação de quadros elétricos e licenciamento completo perante a DGEG e a E-REDES, com rigor herdado de grandes obras nacionais.',
    capacity: '15 kWp a 100+ kWp',
    saving: 'Retorno típico 3 a 4 anos',
    image: '/images/project-industria.jpg',
  },
];

export interface ProcessStep {
  step: string;
  title: string;
  description: string;
}

export const PROCESS_STEPS: ProcessStep[] = [
  {
    step: '01',
    title: 'Análise Detalhada da Fatura e Consumo',
    description:
      'Estudamos o histórico da sua fatura elétrica, potência contratada, curvas de carga e orientação da cobertura em Almada, Margem Sul ou Grande Lisboa.',
  },
  {
    step: '02',
    title: 'Estudo Técnico & Orçamentação Clara',
    description:
      'Apresentamos a proposta de dimensionamento exata em kWp, opção de baterias ou climatização, produção anual estimada e poupança prevista em euros.',
  },
  {
    step: '03',
    title: 'Instalação Elétrica Certificada DGEG',
    description:
      'Montagem limpa dos painéis, inversor e proteções elétricas conduzida com o rigor técnico de Paulo Jorge Filipe — sem subempreitadas improvisadas.',
  },
  {
    step: '04',
    title: 'Registo DGEG, E-REDES & Manutenção',
    description:
      'Tratamos da comunicação prévia na DGEG, ligação e contagem bidirecional com a E-REDES, configuração da aplicação de monitorização e manutenção preventiva.',
  },
];

export interface FaqItem {
  question: string;
  answer: string;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    question: 'Em que concelhos atua a Sunnyclouds Energias Renováveis?',
    answer:
      'Temos sede no Pragal, Almada (Rua dos Lusíadas, Nº 5, 2º Esq.) e prestamos serviço em toda a Margem Sul, Distrito de Setúbal (Almada, Seixal, Barreiro, Sesimbra, Montijo, Palmela, Setúbal) e Grande Lisboa.',
  },
  {
    question: 'A Sunnyclouds trata do registo na DGEG e da comunicação à E-REDES?',
    answer:
      'Sim. A nossa equipa técnica qualificada perante a DGEG assegura todo o processo de certificação elétrica, comunicação prévia / registo de Unidade de Produção para Autoconsumo (UPAC) na DGEG e articulação com a E-REDES.',
  },
  {
    question: 'Vale a pena instalar bateria solar numa moradia em Portugal?',
    answer:
      'Depende do seu perfil de consumo. Se grande parte do consumo ocorre ao final do dia e à noite (climatização, bombas de calor, cozinha elétrica ou carregamento automóvel), uma bateria de lítio pode elevar a poupança de ~65% para cerca de 85% a 90% da fatura elétrica.',
  },
  {
    question: 'Também realizam instalações elétricas, quadros e climatização?',
    answer:
      'Sim. Além de autoconsumo fotovoltaico e baterias, executamos instalações elétricas certificadas DGEG (quadros, redes e projetos), sistemas de climatização e soluções integradas de eficiência energética.',
  },
  {
    question: 'Como posso pedir um estudo gratuito para a minha moradia ou empresa?',
    answer:
      'Basta preencher o formulário de estudo gratuito nesta página com o seu contacto, concelho e média da fatura elétrica. Analisamos o seu consumo e entramos em contacto diretamente com uma proposta técnica transparente e sem compromisso.',
  },
];
