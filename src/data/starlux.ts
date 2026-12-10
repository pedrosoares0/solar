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
  accent: 'gold' | 'navy' | 'amber';
}

export interface ProjectCase {
  id: string;
  category: 'Empresarial & Rural' | 'Institucional' | 'Residencial';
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
  brand: 'Starlux Energia Solar',
  shortBrand: 'Starlux',
  legalName: 'Starlux Energia Solar · DP2 Equipamentos de Energia Solar Ltda.',
  cnpj: '32.246.667/0001-65',
  address: 'Rua Benjamin Constant, 389 – Bairro Rio Branco',
  postal: 'Novo Hamburgo – RS, CEP 93336-140',
  region: 'Novo Hamburgo · RS',
  phone: '(51) 93500-0467',
  phoneHref: 'tel:+5551935000467',
  whatsappHref: 'https://wa.me/5551935000467',
  instagramHandle: '@starluxsolar',
  instagramUrl: 'https://www.instagram.com/starluxsolar/',
  websiteUrl: 'https://www.starluxsolar.com.br/',
  mapsUrl: 'https://share.google/uAvjuIqfDDml0xRiB',
  ctaPrimary: 'Solicitar Orçamento Grátis',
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
    value: 150,
    suffix: '+',
    label: 'Avaliações 5 estrelas',
    detail: '100% de aprovação 5 estrelas no Google em projetos no RS',
  },
  {
    value: 100,
    suffix: '%',
    label: 'Equipe própria',
    detail: 'Engenharia e instalação próprias, sem terceirização em nenhuma etapa',
  },
  {
    value: 25,
    suffix: ' anos',
    label: 'Garantia de performance',
    detail: 'Equipamentos certificados para gerar economia real por décadas',
  },
  {
    value: 100,
    suffix: '%',
    label: 'Homologação completa',
    detail: 'Do projeto à aprovação na concessionária e pós-instalação contínuo',
  },
] as const;

export const PROJECTS: ProjectCase[] = [
  {
    id: 'granja-ovos-asi',
    category: 'Empresarial & Rural',
    title: 'Granja Ovos Asi — Usina Solar de Alto Desempenho',
    location: 'Rio Grande do Sul',
    capacity: '350 módulos · 14.000 kWh/mês',
    saving: 'Economia de R$ 8.300/mês',
    badge: 'Case Real',
    summary:
      'Usina fotovoltaica de grande porte projetada e executada pela equipe própria da Starlux, entregando 14.000 kWh médios mensais e retorno acelerado.',
    image: '/images/project-industria.jpg',
  },
  {
    id: 'colegio-sinodal',
    category: 'Institucional',
    title: 'Colégio Sinodal — Geração Solar Sustentável',
    location: 'Rio Grande do Sul',
    capacity: '90 módulos · 2.940 kWh/mês',
    saving: 'Economia de R$ 2.320/mês',
    badge: 'Case Real',
    summary:
      'Sistema fotovoltaico institucional de 90 módulos dimensionado sob medida para reduzir custos fixos mensais e unir eficiência energética à sustentabilidade.',
    image: '/images/service-fotovoltaico.jpg',
  },
  {
    id: 'residencia-regis-bender',
    category: 'Residencial',
    title: 'Residência Regis Bender — Autoconsumo Residencial',
    location: 'Vale dos Sinos · RS',
    capacity: '20 módulos · 800 kWh/mês',
    saving: 'Economia de R$ 632/mês',
    badge: 'Case Real',
    summary:
      'Projeto residencial personalizado de 20 módulos fotovoltaicos com acabamento limpo, geração média de 800 kWh/mês e economia imediata na conta de luz.',
    image: '/images/project-moradia.jpg',
  },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    step: '01',
    title: 'Análise personalizada',
    description:
      'Avaliamos sua conta de luz, o perfil de consumo, a orientação do telhado e o potencial de geração solar da sua residência ou empresa no RS.',
    duration: 'Gratuito',
  },
  {
    step: '02',
    title: 'Projeto & melhor custo-benefício',
    description:
      'Apresentamos uma proposta transparente com quantidade exata de módulos, economia mensal estimada em reais, retorno do investimento e opções de financiamento.',
    duration: 'Sob medida',
  },
  {
    step: '03',
    title: 'Instalação com equipe própria',
    description:
      'Nosso time próprio de engenharia e instaladores executa a montagem completa — sem terceirizações — dentro do prazo combinado e com acabamento impecável.',
    duration: 'Sem terceiros',
  },
  {
    step: '04',
    title: 'Homologação & suporte contínuo',
    description:
      'Cuidamos de toda a aprovação junto à concessionária, configuramos o monitoramento pelo celular e garantimos manutenção preventiva e check-up completo.',
    duration: 'Pós-instalação',
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    question: 'A Starlux terceiriza a instalação dos painéis solares?',
    answer:
      'Não. Trabalhamos com equipe própria de engenharia e instalação do início ao fim, garantindo padrão de acabamento, pontualidade e responsabilidade técnica direta.',
  },
  {
    question: 'Vocês cuidam de toda a aprovação na concessionária?',
    answer:
      'Sim. A Starlux acompanha todas as etapas — projeto elétrico, ART, homologação junto à concessionária (como RGE e CEEE Equatorial) e ativação do sistema.',
  },
  {
    question: 'Quanto posso economizar na conta de luz no Rio Grande do Sul?',
    answer:
      'Com um sistema bem dimensionado para o seu consumo, é possível reduzir em média de 80% a 90% do valor mensal da conta de luz, com retorno rápido do investimento.',
  },
  {
    question: 'Vocês fazem limpeza e manutenção de sistemas já instalados?',
    answer:
      'Sim. Oferecemos serviço especializado de limpeza técnica dos painéis solares e check-up completo de inversores, cabos, conexões e estrutura para manter a máxima eficiência.',
  },
  {
    question: 'É possível financiar o projeto de energia solar?',
    answer:
      'Sim. Auxiliamos na simulação de financiamento bancário e linhas específicas para energia solar, onde muitas vezes a própria economia na conta de luz ajuda a pagar a parcela.',
  },
];
