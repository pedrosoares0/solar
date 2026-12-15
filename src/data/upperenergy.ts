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
  category: 'Estrutura Solo' | 'Geradores & Autonomia' | 'Empresarial & BIPV';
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
  brand: 'W Upper Energy',
  shortBrand: 'Upper Energy',
  legalName: 'W. de A. da Costa W. Upper Energy',
  tagline: 'A energia que você precisa para a sua vida.',
  cnpj: '47.965.614/0001-71',
  address: 'Rua Professora Luiza Maraninchi, nº 910, Sala 1 – Centro',
  postal: 'Camaquã – RS, CEP 96780-080',
  region: 'Camaquã · RS',
  phone: '(51) 99731-8007',
  phoneHref: 'tel:+5551997318007',
  whatsappHref: 'https://wa.me/5551997318007',
  email: 'wupperenergy@gmail.com',
  emailHref: 'mailto:wupperenergy@gmail.com',
  instagramHandle: '@w.upperenergy',
  instagramUrl: 'https://www.instagram.com/w.upperenergy/',
  mapsUrl:
    'https://www.google.com/maps/place/W+Upper+Energy/@-30.8622104,-51.8570516,13z/data=!4m10!1m2!2m1!1senergia+solar!3m6!1s0x951a7783d87f0b45:0x85436337093bd419!8m2!3d-30.8493198!4d-51.8118986!15sCg1lbmVyZ2lhIHNvbGFyWg8iDWVuZXJnaWEgc29sYXKSARRzb2xhcl9lbmVyZ3lfY29tcGFueZoBI0NoWkRTVWhOTUc5blMwVkpRMEZuU1VSU01YVlljMGxuRUFF4AEA-gEECAAQSA!16s%2Fg%2F11kjphz2yj?entry=ttu&g_ep=EgoyMDI2MTIxMy4wIKXMDSoASAFQAw%3D%3D',
  ctaPrimary: 'Solicitar Projeto Grátis',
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
  'Geradores de Energia',
  'Estruturas de Solo',
  'Arquitetura BIPV',
  'Montagem Industrial & Elétrica',
  'Camaquã & Costa Doce · RS',
] as const;

export const IMPACT_METRICS = [
  {
    value: 90,
    suffix: '%',
    label: 'Economia potencial',
    detail: 'Redução agressiva na conta de luz com sistemas dimensionados sob medida',
  },
  {
    value: 25,
    suffix: ' anos',
    label: 'Vida útil & garantia',
    detail: 'Módulos fotovoltaicos de alta potência com performance por décadas',
  },
  {
    value: 360,
    suffix: '°',
    label: 'Solar + Geradores',
    detail: 'Do telhado residencial e estrutura de solo até geradores e montagem industrial',
  },
  {
    value: 100,
    suffix: '%',
    label: 'Engenharia completa',
    detail: 'Projeto, estrutura metálica, homologação na concessionária e manutenção',
  },
] as const;

export const PROJECTS: ProjectCase[] = [
  {
    id: 'konrad-estrutura-solo',
    category: 'Estrutura Solo',
    title: 'Família Konrad — Kit Fotovoltaico em Estrutura de Solo',
    location: 'Localidade de Galpões · Camaquã – RS',
    capacity: '16 módulos · Inversor 10 kW',
    saving: 'Estrutura Solo · Alta Autonomia',
    badge: 'Obra Real',
    summary:
      'Projeto executado para Leandro Rogério Konrad e família com 16 módulos fotovoltaicos, inversor de 10 kW e estrutura metálica de solo de alta resistência.',
    image: '/images/project-moradia.jpg',
  },
  {
    id: 'geradores-autonomia',
    category: 'Geradores & Autonomia',
    title: 'Geradores de Energia & Sistemas Híbridos de Alta Potência',
    location: 'Camaquã & Costa Doce · RS',
    capacity: 'Geração Contínua + Backup',
    saving: 'Segurança contra quedas',
    badge: 'Geradores',
    summary:
      'Soluções integradas de energia solar e geradores para propriedades rurais, comércios e empresas que não podem parar diante de oscilações ou quedas da rede.',
    image: '/images/service-aerotermia.jpg',
  },
  {
    id: 'empresarial-bipv-industrial',
    category: 'Empresarial & BIPV',
    title: 'Projetos Empresariais, Montagem Industrial & Arquitetura BIPV',
    location: 'Camaquã & Região Sul · RS',
    capacity: 'Fotovoltaico + BIPV + Redes',
    saving: 'Engenharia & Estrutura Própria',
    badge: 'Industrial',
    summary:
      'Sistemas fotovoltaicos comerciais e industriais, integração arquitetônica BIPV em fachadas e coberturas, montagem elétrica e estruturas metálicas sob medida.',
    image: '/images/project-industria.jpg',
  },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    step: '01',
    title: 'Diagnóstico energético no local',
    description:
      'Analisamos sua conta de luz, demanda de potência, área de telhado ou solo e necessidade de geradores ou backup para desenhar a melhor arquitetura.',
    duration: 'Gratuito',
  },
  {
    step: '02',
    title: 'Engenharia & proposta sem rodeios',
    description:
      'Você recebe um projeto transparente com potência exata, economia mensal e anual projetada em reais, retorno do investimento e especificações reais.',
    duration: 'Sob medida',
  },
  {
    step: '03',
    title: 'Montagem solar, solo ou gerador',
    description:
      'Executamos estrutura metálica, montagem fotovoltaica, instalação elétrica e comissionamento com precisão industrial e acabamento de alto padrão.',
    duration: 'Execução direta',
  },
  {
    step: '04',
    title: 'Homologação & suporte contínuo',
    description:
      'Cuidamos da aprovação junto à concessionária, entregamos o sistema monitorado no celular e garantimos manutenção e suporte técnico em Camaquã e região.',
    duration: 'Pós-obra',
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    question: 'Vocês instalam sistemas em estrutura de solo para áreas rurais?',
    answer:
      'Sim. Projetamos e montamos estruturas metálicas de solo sob medida — ideais para propriedades rurais, galpões e terrenos com espaço aberto, garantindo orientação solar perfeita.',
  },
  {
    question: 'A W Upper Energy trabalha também com geradores de energia?',
    answer:
      'Sim. Além da energia solar fotovoltaica, oferecemos soluções em geradores e sistemas híbridos para garantir autonomia e segurança energética para casas, propriedades rurais e empresas.',
  },
  {
    question: 'O que é a tecnologia BIPV que vocês aplicam?',
    answer:
      'BIPV (Building Integrated Photovoltaics) é a integração direta dos módulos fotovoltaicos à arquitetura do imóvel — em fachadas, coberturas e estruturas modernas — unindo geração de energia e design.',
  },
  {
    question: 'Vocês cuidam da homologação na concessionária de energia?',
    answer:
      'Sim. Assumimos todo o processo técnico: projeto, ART, trâmite completo junto à concessionária (CEEE Equatorial / RGE), vistoria e ativação do monitoramento.',
  },
  {
    question: 'Qual região a W Upper Energy atende?',
    answer:
      'Nossa base fica no Centro de Camaquã – RS (Rua Prof.ª Luiza Maraninchi, 910) e atendemos toda a região da Costa Doce e Rio Grande do Sul em projetos residenciais, rurais e industriais.',
  },
];
