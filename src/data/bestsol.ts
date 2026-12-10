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
  accent: 'yellow' | 'amber' | 'dark';
}

export interface ProjectCase {
  id: string;
  category: 'Fotovoltaico' | 'Baterias' | 'Climatização & Térmico';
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
  brand: 'BestSol',
  legalName: 'BestSol – Energias Renováveis',
  tagline: 'Instalação em todo o país com técnicos altamente qualificados.',
  region: 'Instalação em Todo o País',
  phone: '+351 962 167 607',
  phoneNote: 'Chamada para a rede móvel nacional',
  phoneHref: 'tel:+351962167607',
  whatsappHref: 'https://wa.me/351962167607',
  instagramHandle: '@bestsolenergiasrenovaveis',
  instagramUrl: 'https://www.instagram.com/bestsolenergiasrenovaveis/',
  facebookUrl:
    'https://www.facebook.com/p/BestSol-Energias-Renov%C3%A1veis-100090476052179/',
  mapsUrl:
    'https://www.google.com/maps/place/Bestsol+Energias+Renov%C3%A1veis/@35.9915752,-18.8269796,5z/data=!3m1!4b1!4m6!3m5!1s0x6f6c03b0e631241f:0xb06e2ffe0367aa21!8m2!3d35.9915752!4d-18.8269796!16s%2Fg%2F11khjzljzg?entry=ttu&g_ep=EgoyMDI2MTIwNy4wIKXMDSoASAFQAw%3D%3D',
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
    value: 100,
    suffix: '%',
    label: 'Cobertura nacional',
    detail: 'Instalação em todo o país com técnicos altamente qualificados',
  },
  {
    value: 75,
    suffix: '%',
    label: 'Poupança potencial',
    detail: 'Redução estimada na fatura elétrica com autoconsumo e baterias',
  },
  {
    value: 25,
    suffix: ' anos',
    label: 'Garantia linear',
    detail: 'Módulos fotovoltaicos de alta eficiência e durabilidade comprovada',
  },
  {
    value: 360,
    suffix: '°',
    label: 'Energia & Climatização',
    detail: 'Solar fotovoltaico, bombas de calor, termossifão, AC e aquecimento',
  },
] as const;

export const PROJECTS: ProjectCase[] = [
  {
    id: 'fotovoltaico-bateria-hibrida',
    category: 'Baterias',
    title: 'Autoconsumo Solar + Inversor Híbrido e Bateria de Lítio',
    location: 'Portugal · Todo o País',
    capacity: 'Painéis Solares + Bateria Lítio',
    saving: 'Autonomia dia e noite',
    badge: 'Chave na Mão',
    summary:
      'Instalação limpa de módulos fotovoltaicos conjugados com inversor híbrido e armazenamento em lítio, maximizando o autoconsumo residencial e empresarial.',
    image: '/images/project-moradia.jpg',
  },
  {
    id: 'fotovoltaico-empresarial',
    category: 'Fotovoltaico',
    title: 'Energia Solar Fotovoltaica Residencial & Empresarial',
    location: 'Instalação em Todo o País',
    capacity: 'Dimensionamento à medida',
    saving: 'Redução imediata na fatura',
    badge: 'Fotovoltaico',
    summary:
      'Sistemas fotovoltaicos projetados à medida do perfil de consumo de cada cliente, executados por técnicos altamente qualificados com acabamento rigoroso.',
    image: '/images/project-industria.jpg',
  },
  {
    id: 'climatizacao-bombas-calor',
    category: 'Climatização & Térmico',
    title: 'Bombas de Calor, Termossifão, Ar Condicionado & Aquecimento',
    location: 'Portugal · Todo o País',
    capacity: 'Solar Térmico + Climatização',
    saving: 'Conforto térmico eficiente',
    badge: 'Climatização',
    summary:
      'Integração de bombas de calor, sistemas de termossifão, ar condicionado, salamandras, recuperadores e radiadores a água ou elétricos para máximo conforto.',
    image: '/images/service-climatizacao.jpg',
  },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    step: '01',
    title: 'Avaliação do consumo e imóvel',
    description:
      'Analisamos a sua fatura elétrica, as características da cobertura e as necessidades de climatização ou aquecimento em qualquer zona do país.',
    duration: 'Gratuito',
  },
  {
    step: '02',
    title: 'Proposta técnica transparente',
    description:
      'Apresentamos uma solução clara e ajustada ao seu orçamento — seja fotovoltaico com baterias, bomba de calor, termossifão ou ar condicionado.',
    duration: 'À medida',
  },
  {
    step: '03',
    title: 'Instalação qualificada em todo o país',
    description:
      'A nossa equipa com larga experiência em painéis solares e climatização executa a montagem elétrica e hidráulica com rigor e acabamento limpo.',
    duration: 'Chave na mão',
  },
  {
    step: '04',
    title: 'Ligação, registo & acompanhamento',
    description:
      'Deixamos o sistema configurado, acompanhamos o registo UPAC na DGEG e mantemos contacto direto para qualquer apoio pós-instalação.',
    duration: 'Pós-instalação',
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    question: 'A BestSol faz instalações fora da zona Norte?',
    answer:
      'Sim. Fazemos instalação em todo o país com técnicos altamente qualificados, garantindo o mesmo padrão de qualidade e acabamento em qualquer distrito.',
  },
  {
    question: 'Além de painéis solares, que soluções de climatização instalam?',
    answer:
      'Trabalhamos com bombas de calor, sistemas de termossifão, ar condicionado, salamandras, recuperadores de calor, radiadores a água e radiadores elétricos.',
  },
  {
    question: 'Posso instalar painéis solares com inversor híbrido e bateria?',
    answer:
      'Sim. Instalamos sistemas com bateria de lítio logo de início ou com inversor híbrido preparado para adicionar armazenamento mais tarde.',
  },
  {
    question: 'Tratam também da parte técnica e do registo na DGEG?',
    answer:
      'Sim. Acompanhamos todo o processo desde o dimensionamento inicial até à instalação certificada e orientação para o registo da unidade de autoconsumo.',
  },
  {
    question: 'Como posso pedir um estudo ou orçamento gratuito?',
    answer:
      'Basta preencher o formulário nesta página ou ligar/enviar WhatsApp diretamente para o +351 962 167 607 — respondemos rapidamente sem compromisso.',
  },
];
