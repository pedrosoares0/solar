import { useEffect, useState, type FormEvent } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  ArrowUpRight,
  Buildings,
  Check,
  CheckCircle,
  Clock,
  Copy,
  EnvelopeSimple,
  Lightning,
  MapPin,
  Phone,
  PlugCharging,
  ShieldCheck,
  Storefront,
  Sun,
  X,
} from '@phosphor-icons/react';
import { COMPANY } from '../data/solarecocharge';
import { PrimaryCta, Reveal, SNAPPY_EASE } from './ui/Primitives';
import type { SimulationSummary } from './SavingsSimulator';
import { cn } from '../lib/cn';

interface FaqAndContactProps {
  selectedService: string | null;
  simulation: SimulationSummary | null;
  onClearContext: () => void;
}

interface FormValues {
  name: string;
  phone: string;
  email: string;
  location: string;
  service: string;
  message: string;
}

type FormStatus = 'idle' | 'submitting' | 'success';

const SOLUTION_OPTIONS = [
  {
    id: 'Autoconsumo Solar 24h',
    label: 'Solar & Baterias',
    icon: Sun,
  },
  {
    id: 'Carregadores de Veículos Elétricos',
    label: 'Carregadores V.E.',
    icon: PlugCharging,
  },
  {
    id: 'Serviços de Eletricidade',
    label: 'Eletricidade',
    icon: Lightning,
  },
  {
    id: 'Autoconsumo Empresarial / UPAC',
    label: 'Empresas / UPAC',
    icon: Buildings,
  },
  {
    id: 'Loja / Material sem Instalação',
    label: 'Loja / Material',
    icon: Storefront,
  },
] as const;

function resolveSolutionId(incoming: string | null): string {
  if (!incoming) return 'Autoconsumo Solar 24h';
  const lower = incoming.toLowerCase();
  if (
    lower.includes('carregador') ||
    lower.includes('carregamento') ||
    lower.includes('mobilidade') ||
    lower.includes('v.e.') ||
    lower.includes('wallbox') ||
    lower.includes('dinâmica')
  ) {
    return 'Carregadores de Veículos Elétricos';
  }
  if (
    lower.includes('eletric') ||
    lower.includes('quadro') ||
    lower.includes('avaria')
  ) {
    return 'Serviços de Eletricidade';
  }
  if (lower.includes('empresar') || lower.includes('indústr') || lower.includes('frota')) {
    return 'Autoconsumo Empresarial / UPAC';
  }
  if (
    lower.includes('loja') ||
    lower.includes('comércio') ||
    lower.includes('material')
  ) {
    return 'Loja / Material sem Instalação';
  }
  return 'Autoconsumo Solar 24h';
}

export function FaqAndContact({
  selectedService,
  simulation,
  onClearContext,
}: FaqAndContactProps) {
  const [status, setStatus] = useState<FormStatus>('idle');
  const [showNotesMobile, setShowNotesMobile] = useState(false);
  const [copiedField, setCopiedField] = useState<'phone' | 'email' | null>(null);
  const [errors, setErrors] = useState<Partial<Record<keyof FormValues, string>>>(
    {}
  );
  const [values, setValues] = useState<FormValues>({
    name: '',
    phone: '',
    email: '',
    location: '',
    service: 'Autoconsumo Solar 24h',
    message: '',
  });

  // Sync interactive solution chip whenever user arrives from Solutions, Simulator, or Projects
  useEffect(() => {
    if (selectedService) {
      setValues((prev) => ({
        ...prev,
        service: resolveSolutionId(selectedService),
      }));
    }
  }, [selectedService]);

  const handleCopy = (field: 'phone' | 'email', text: string) => {
    if (typeof navigator !== 'undefined' && navigator.clipboard) {
      navigator.clipboard.writeText(text).catch(() => {});
    }
    setCopiedField(field);
    window.setTimeout(() => {
      setCopiedField((curr) => (curr === field ? null : curr));
    }, 1800);
  };

  const validate = (): boolean => {
    const nextErrors: Partial<Record<keyof FormValues, string>> = {};
    if (values.name.trim().length < 2) {
      nextErrors.name = 'Indique o seu nome completo.';
    }
    if (values.phone.trim().length < 9) {
      nextErrors.phone = 'Indique um contacto telefónico válido.';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) {
      nextErrors.email = 'Indique um endereço de e-mail válido.';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setStatus('submitting');
    window.setTimeout(() => {
      setStatus('success');
    }, 700);
  };

  const resetForm = () => {
    setValues({
      name: '',
      phone: '',
      email: '',
      location: '',
      service: 'Autoconsumo Solar 24h',
      message: '',
    });
    setErrors({});
    setStatus('idle');
    onClearContext();
  };

  const selectedSolutionLabel =
    SOLUTION_OPTIONS.find((opt) => opt.id === values.service)?.label ??
    values.service;

  const hasRichContext = Boolean(
    simulation || (selectedService && selectedService.includes('·'))
  );

  return (
    <section
      id="contacto"
      className="flex min-h-[86dvh] flex-col justify-center border-t border-[#E5DDD2] bg-[#FCF7F2] py-12 sm:py-20 lg:py-24"
    >
      <div className="mx-auto w-full max-w-[1440px] px-4 sm:px-10 lg:px-12">
        <div className="grid grid-cols-1 items-start gap-8 sm:gap-10 lg:grid-cols-12 lg:items-center lg:gap-14">
          {/* Left Direct Consultation Column (5 cols) */}
          <div className="lg:col-span-5">
            <Reveal>
              <h2 className="text-3xl font-medium tracking-tight text-[#0F1412] sm:text-5xl leading-[1.05]">
                Peça o seu estudo gratuito em Vila Verde e Braga.
              </h2>

              <p className="mt-3 max-w-[44ch] text-[14.5px] leading-[1.6] text-[#4C5B53] sm:mt-4 sm:text-[15.5px] sm:leading-[1.65]">
                <span className="sm:hidden">
                  Orçamento chave na mão e análise de retorno clara, sem
                  compromisso.
                </span>
                <span className="hidden sm:inline">
                  Realizamos um estudo físico ou virtual gratuito e enviamos uma
                  proposta chave na mão — sem contratos nem mensalidades, com a
                  equipa Solar EcoCharge.
                </span>
              </p>
            </Reveal>

            {/* Framed Architectural Contact Channels Tray */}
            <div className="mt-8 rounded-[24px] border border-[#E9E1D6] bg-[#F3ECE3]/85 p-2 space-y-2">
              {/* Direct Phone */}
              <div className="group flex items-center justify-between gap-3 rounded-[17px] border border-[#EAE2D8]/80 bg-white p-3.5 shadow-[0_6px_18px_-14px_rgba(15,20,18,0.12)] transition-colors hover:border-[#D3C8BA]">
                <a
                  href={COMPANY.phoneHref}
                  className="flex min-w-0 flex-1 items-center gap-3.5"
                >
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-[12px] bg-[#F57A23] text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.4),inset_0_-1.5px_0_rgba(15,20,18,0.16)]">
                    <Phone weight="fill" className="h-[18px] w-[18px]" />
                  </span>
                  <div className="min-w-0">
                    <div className="text-[11.5px] font-medium text-[#65766C]">
                      Linha direta Vila Verde · Braga
                    </div>
                    <div className="font-mono text-[15px] font-semibold text-[#0F1412] tabular-nums">
                      {COMPANY.phone}
                    </div>
                  </div>
                </a>

                <button
                  type="button"
                  onClick={() => handleCopy('phone', COMPANY.phone)}
                  aria-label="Copiar número de telefone"
                  className="inline-flex shrink-0 items-center gap-1.5 rounded-xl border border-[#EAE2D8] bg-[#FCF7F2] px-2.5 py-1.5 text-[11.5px] font-medium text-[#4C5B53] transition-colors hover:border-[#0F1412]/25 hover:text-[#0F1412]"
                >
                  {copiedField === 'phone' ? (
                    <>
                      <Check weight="bold" className="h-3.5 w-3.5 text-[#F7401B]" />
                      <span className="text-[#0F1412]">Copiado</span>
                    </>
                  ) : (
                    <>
                      <Copy weight="regular" className="h-3.5 w-3.5" />
                      <span>Copiar</span>
                    </>
                  )}
                </button>
              </div>

              {/* Technical Email */}
              <div className="group flex items-center justify-between gap-3 rounded-[17px] border border-[#EAE2D8]/80 bg-white p-3.5 shadow-[0_6px_18px_-14px_rgba(15,20,18,0.12)] transition-colors hover:border-[#D3C8BA]">
                <a
                  href={COMPANY.emailHref}
                  className="flex min-w-0 flex-1 items-center gap-3.5"
                >
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-[12px] bg-[#F4ECE2] text-[#F57A23] shadow-[inset_0_1px_0_rgba(255,255,255,0.85)]">
                    <EnvelopeSimple weight="fill" className="h-[18px] w-[18px]" />
                  </span>
                  <div className="min-w-0">
                    <div className="text-[11.5px] font-medium text-[#65766C]">
                      E-mail técnico
                    </div>
                    <div className="truncate text-[14.5px] font-semibold text-[#0F1412]">
                      {COMPANY.email}
                    </div>
                  </div>
                </a>

                <button
                  type="button"
                  onClick={() => handleCopy('email', COMPANY.email)}
                  aria-label="Copiar endereço de e-mail"
                  className="inline-flex shrink-0 items-center gap-1.5 rounded-xl border border-[#EAE2D8] bg-[#FCF7F2] px-2.5 py-1.5 text-[11.5px] font-medium text-[#4C5B53] transition-colors hover:border-[#0F1412]/25 hover:text-[#0F1412]"
                >
                  {copiedField === 'email' ? (
                    <>
                      <Check weight="bold" className="h-3.5 w-3.5 text-[#F7401B]" />
                      <span className="text-[#0F1412]">Copiado</span>
                    </>
                  ) : (
                    <>
                      <Copy weight="regular" className="h-3.5 w-3.5" />
                      <span>Copiar</span>
                    </>
                  )}
                </button>
              </div>

              {/* Vila Verde / Braga Office / Google Maps */}
              <a
                href={COMPANY.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between gap-3 rounded-[17px] border border-[#EAE2D8]/80 bg-white p-3.5 shadow-[0_6px_18px_-14px_rgba(15,20,18,0.12)] transition-colors hover:border-[#D3C8BA]"
              >
                <div className="flex min-w-0 items-center gap-3.5">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-[12px] bg-[#F4ECE2] text-[#F7401B] shadow-[inset_0_1px_0_rgba(255,255,255,0.85)]">
                    <MapPin weight="fill" className="h-[18px] w-[18px]" />
                  </span>
                  <div className="min-w-0">
                    <div className="text-[11.5px] font-medium text-[#65766C]">
                      Loja &amp; atendimento · Vila Verde, Braga
                    </div>
                    <div className="text-[13.5px] font-medium leading-snug text-[#0F1412]">
                      {COMPANY.address}, {COMPANY.postal}
                    </div>
                  </div>
                </div>

                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#EAE2D8] bg-[#FCF7F2] text-[#4C5B53] transition-transform duration-200 group-hover:rotate-45 group-hover:border-[#0F1412]/25 group-hover:text-[#0F1412]">
                  <ArrowUpRight weight="bold" className="h-3.5 w-3.5" />
                </span>
              </a>
            </div>

            {/* Quiet Trust Reassurance Row (desktop) */}
            <div className="mt-5 hidden flex-wrap items-center gap-x-5 gap-y-2 px-1 text-[12.5px] font-medium text-[#526259] sm:flex">
              <span className="inline-flex items-center gap-1.5">
                <Check weight="bold" className="h-3.5 w-3.5 text-[#F7401B]" />
                Estudo gratuito
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Check weight="bold" className="h-3.5 w-3.5 text-[#F7401B]" />
                Sem mensalidades
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Clock weight="bold" className="h-3.5 w-3.5 text-[#F7401B]" />
                Seg–Sex · 09h–18h
              </span>
            </div>
          </div>

          {/* Right Framed Elevated Consultation Form (7 cols) */}
          <div className="lg:col-span-7">
            <div className="rounded-[24px] border border-[#E9E1D6] bg-[#F3ECE3]/85 p-1.5 sm:rounded-[30px] sm:p-3">
              <div className="overflow-hidden rounded-[20px] border border-[#EAE2D8]/90 bg-white p-4 shadow-[0_24px_60px_-38px_rgba(15,20,18,0.16)] sm:rounded-[24px] sm:p-8 lg:p-9">
                {/* Attached Simulator / Project Context Pill */}
                <AnimatePresence>
                  {hasRichContext && status !== 'success' && (
                    <motion.div
                      initial={{ opacity: 0, y: -6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -6 }}
                      className="mb-4 flex items-start justify-between gap-3 rounded-2xl border border-[#F57A23]/60 bg-[#F57A23]/12 px-3.5 py-2.5 text-xs text-[#3A1606] sm:mb-6 sm:px-4 sm:py-3"
                    >
                      <div>
                        <div className="font-semibold">
                          Contexto anexado ao pedido:
                        </div>
                        <div className="mt-0.5 font-mono text-[11px] sm:text-[11.5px]">
                          {simulation
                            ? `${simulation.profile} · €${simulation.monthlyBill}/mês · ~${simulation.recommendedKwp.toFixed(1).replace('.', ',')} kWp ${simulation.withBattery ? '+ Bateria' : ''} (poupança ~€${simulation.annualSavings}/ano)`
                            : selectedService}
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={onClearContext}
                        aria-label="Remover contexto anexado"
                        className="rounded-full p-1 text-[#3A1606] transition-colors hover:bg-[#0F1412]/10"
                      >
                        <X weight="bold" className="h-3.5 w-3.5" />
                      </button>
                    </motion.div>
                  )}
                </AnimatePresence>

                {status === 'success' ? (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.97 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.4, ease: SNAPPY_EASE }}
                    className="rounded-[20px] border border-[#F57A23]/45 bg-[#FFF8F3] p-7 text-center sm:p-9"
                  >
                    <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-[#F57A23] text-white shadow-[inset_0_1.5px_0_rgba(255,255,255,0.45),0_10px_22px_-10px_rgba(247,64,27,0.35)]">
                      <CheckCircle weight="fill" className="h-7 w-7" />
                    </div>

                    <h3 className="mt-5 font-display text-2xl font-medium tracking-tight text-[#0F1412]">
                      Pedido recebido com sucesso
                    </h3>

                    <p className="mx-auto mt-2.5 max-w-[44ch] text-[14.5px] leading-relaxed text-[#4C5B53]">
                      Obrigado,{' '}
                      <strong className="font-semibold text-[#0F1412]">
                        {values.name}
                      </strong>
                      . A equipa técnica da Solar EcoCharge vai analisar o seu
                      pedido de{' '}
                      <strong className="font-semibold text-[#0F1412]">
                        {selectedSolutionLabel}
                      </strong>{' '}
                      e entrar em contacto dentro de 24h úteis.
                    </p>

                    <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
                      <button
                        type="button"
                        onClick={resetForm}
                        className="rounded-[11px] border border-[#0F1412]/15 bg-white px-5 py-2.5 text-xs font-semibold text-[#0F1412] shadow-xs transition-colors hover:bg-[#F5EFE7]"
                      >
                        Enviar outro pedido
                      </button>
                      <a
                        href={COMPANY.phoneHref}
                        className="inline-flex items-center gap-1.5 rounded-[11px] bg-[#0F1412] px-5 py-2.5 text-xs font-semibold text-[#F57A23] transition-opacity hover:opacity-90"
                      >
                        <Phone weight="fill" className="h-3.5 w-3.5" />
                        Ligar agora ({COMPANY.phone})
                      </a>
                    </div>
                  </motion.div>
                ) : (
                  <form
                    onSubmit={handleSubmit}
                    noValidate
                    className="space-y-4 sm:space-y-5"
                  >
                    {/* Step 1: Balanced 2-col grid on mobile, inline flex-wrap on desktop */}
                    <div>
                      <span className="block text-[10.5px] font-semibold uppercase tracking-[0.12em] text-[#5B6B62] sm:text-[11px]">
                        1. Qual a solução que procura?
                      </span>
                      <div
                        role="radiogroup"
                        aria-label="Solução pretendida"
                        className="mt-2.5 grid grid-cols-2 gap-2 sm:flex sm:flex-wrap"
                      >
                        {SOLUTION_OPTIONS.map((option, idx) => {
                          const Icon = option.icon;
                          const active = values.service === option.id;
                          return (
                            <button
                              key={option.id}
                              type="button"
                              role="radio"
                              aria-checked={active}
                              onClick={() =>
                                setValues({ ...values, service: option.id })
                              }
                              className={cn(
                                'inline-flex items-center justify-center gap-1.5 rounded-[12px] px-3 py-2.5 text-[12.5px] font-medium transition-[background-color,border-color,box-shadow,transform] duration-150 active:scale-[0.97] sm:justify-start sm:gap-2 sm:rounded-[11px] sm:px-3.5 sm:py-2 sm:text-[13px]',
                                idx === 0 && 'col-span-2 sm:col-span-1',
                                active
                                  ? 'border border-[#F57A23] bg-[#F57A23] font-semibold text-white shadow-[inset_0_1.5px_0_rgba(255,255,255,0.4),inset_0_-1.5px_0_rgba(15,20,18,0.18),0_6px_14px_-8px_rgba(247,64,27,0.35)]'
                                  : 'border border-[#E5DDD2] bg-[#FCF7F2] text-[#3F4E46] hover:border-[#CFC4B6] hover:bg-white hover:text-[#0F1412]'
                              )}
                            >
                              <Icon
                                weight={active ? 'fill' : 'regular'}
                                className="h-4 w-4 shrink-0"
                              />
                              <span className="truncate">{option.label}</span>
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    <div className="border-t border-[#F0E9DF] pt-4 sm:pt-5">
                      <span className="block text-[10.5px] font-semibold uppercase tracking-[0.12em] text-[#5B6B62] sm:text-[11px]">
                        2. Os seus dados de contacto
                      </span>

                      <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4">
                        <div className="flex flex-col gap-1.5">
                          <label
                            htmlFor="contact-name"
                            className="text-[12.5px] font-medium text-[#0F1412] sm:text-[13px]"
                          >
                            Nome completo{' '}
                            <span className="text-[#F7401B]">*</span>
                          </label>
                          <input
                            id="contact-name"
                            type="text"
                            autoComplete="name"
                            value={values.name}
                            onChange={(e) => {
                              setValues({ ...values, name: e.target.value });
                              if (errors.name)
                                setErrors({ ...errors, name: undefined });
                            }}
                            placeholder="Ex.: Rui Carvalho"
                            className={cn(
                              'w-full rounded-[13px] border bg-[#FCF7F2]/75 px-3.5 py-2.5 text-[16px] text-[#0F1412] placeholder:text-[#7E8C84] shadow-[inset_0_1px_2px_rgba(15,20,18,0.04)] transition-[background-color,border-color,box-shadow] focus:border-[#0F1412] focus:bg-white focus:outline-none focus:ring-4 focus:ring-[#F57A23]/30 sm:rounded-[14px] sm:px-4 sm:py-3 sm:text-[14.5px]',
                              errors.name
                                ? 'border-[#C93B2B] focus:border-[#C93B2B] focus:ring-[#C93B2B]/20'
                                : 'border-[#E2D9CC]'
                            )}
                          />
                          {errors.name && (
                            <p className="text-xs font-medium text-[#B92E1F]">
                              {errors.name}
                            </p>
                          )}
                        </div>

                        <div className="flex flex-col gap-1.5">
                          <label
                            htmlFor="contact-phone"
                            className="text-[12.5px] font-medium text-[#0F1412] sm:text-[13px]"
                          >
                            Telemóvel ou telefone{' '}
                            <span className="text-[#F7401B]">*</span>
                          </label>
                          <input
                            id="contact-phone"
                            type="tel"
                            autoComplete="tel"
                            value={values.phone}
                            onChange={(e) => {
                              setValues({ ...values, phone: e.target.value });
                              if (errors.phone)
                                setErrors({ ...errors, phone: undefined });
                            }}
                            placeholder="+351 9XX XXX XXX"
                            className={cn(
                              'w-full rounded-[13px] border bg-[#FCF7F2]/75 px-3.5 py-2.5 text-[16px] text-[#0F1412] placeholder:text-[#7E8C84] shadow-[inset_0_1px_2px_rgba(15,20,18,0.04)] transition-[background-color,border-color,box-shadow] focus:border-[#0F1412] focus:bg-white focus:outline-none focus:ring-4 focus:ring-[#F57A23]/30 sm:rounded-[14px] sm:px-4 sm:py-3 sm:text-[14.5px]',
                              errors.phone
                                ? 'border-[#C93B2B] focus:border-[#C93B2B] focus:ring-[#C93B2B]/20'
                                : 'border-[#E2D9CC]'
                            )}
                          />
                          {errors.phone && (
                            <p className="text-xs font-medium text-[#B92E1F]">
                              {errors.phone}
                            </p>
                          )}
                        </div>
                      </div>

                      <div className="mt-3 grid grid-cols-1 gap-3 sm:mt-4 sm:grid-cols-2 sm:gap-4">
                        <div className="flex flex-col gap-1.5">
                          <label
                            htmlFor="contact-email"
                            className="text-[12.5px] font-medium text-[#0F1412] sm:text-[13px]"
                          >
                            E-mail <span className="text-[#F7401B]">*</span>
                          </label>
                          <input
                            id="contact-email"
                            type="email"
                            autoComplete="email"
                            value={values.email}
                            onChange={(e) => {
                              setValues({ ...values, email: e.target.value });
                              if (errors.email)
                                setErrors({ ...errors, email: undefined });
                            }}
                            placeholder="nome@exemplo.pt"
                            className={cn(
                              'w-full rounded-[13px] border bg-[#FCF7F2]/75 px-3.5 py-2.5 text-[16px] text-[#0F1412] placeholder:text-[#7E8C84] shadow-[inset_0_1px_2px_rgba(15,20,18,0.04)] transition-[background-color,border-color,box-shadow] focus:border-[#0F1412] focus:bg-white focus:outline-none focus:ring-4 focus:ring-[#F57A23]/30 sm:rounded-[14px] sm:px-4 sm:py-3 sm:text-[14.5px]',
                              errors.email
                                ? 'border-[#C93B2B] focus:border-[#C93B2B] focus:ring-[#C93B2B]/20'
                                : 'border-[#E2D9CC]'
                            )}
                          />
                          {errors.email && (
                            <p className="text-xs font-medium text-[#B92E1F]">
                              {errors.email}
                            </p>
                          )}
                        </div>

                        <div className="flex flex-col gap-1.5">
                          <label
                            htmlFor="contact-location"
                            className="text-[12.5px] font-medium text-[#0F1412] sm:text-[13px]"
                          >
                            Freguesia / Localidade{' '}
                            <span className="font-normal text-[#6B7A71]">
                              (opcional)
                            </span>
                          </label>
                          <input
                            id="contact-location"
                            type="text"
                            autoComplete="address-level2"
                            value={values.location}
                            onChange={(e) =>
                              setValues({ ...values, location: e.target.value })
                            }
                            placeholder="Ex.: Vila Verde, Braga, Guimarães, Porto"
                            className="w-full rounded-[13px] border border-[#E2D9CC] bg-[#FCF7F2]/75 px-3.5 py-2.5 text-[16px] text-[#0F1412] placeholder:text-[#7E8C84] shadow-[inset_0_1px_2px_rgba(15,20,18,0.04)] transition-[background-color,border-color,box-shadow] focus:border-[#0F1412] focus:bg-white focus:outline-none focus:ring-4 focus:ring-[#F57A23]/30 sm:rounded-[14px] sm:px-4 sm:py-3 sm:text-[14.5px]"
                          />
                        </div>
                      </div>

                      {/* Optional notes: 1-tap expandable on mobile to keep the form light, always open on desktop */}
                      {!showNotesMobile && (
                        <button
                          type="button"
                          onClick={() => setShowNotesMobile(true)}
                          className="mt-3 inline-flex items-center gap-1.5 rounded-xl border border-dashed border-[#D8CEC0] bg-[#FCF7F2]/70 px-3.5 py-2 text-[12.5px] font-medium text-[#4C5B53] transition-colors hover:border-[#0F1412]/25 hover:text-[#0F1412] sm:hidden"
                        >
                          <span>+ Adicionar detalhes do imóvel (opcional)</span>
                        </button>
                      )}

                      <div
                        className={cn(
                          'mt-3 flex-col gap-1.5 sm:mt-4 sm:flex',
                          showNotesMobile ? 'flex' : 'hidden'
                        )}
                      >
                        <label
                          htmlFor="contact-message"
                          className="text-[12.5px] font-medium text-[#0F1412] sm:text-[13px]"
                        >
                          Notas adicionais sobre o imóvel{' '}
                          <span className="font-normal text-[#6B7A71]">
                            (opcional)
                          </span>
                        </label>
                        <textarea
                          id="contact-message"
                          rows={3}
                          value={values.message}
                          onChange={(e) =>
                            setValues({ ...values, message: e.target.value })
                          }
                          placeholder="Tipo de cobertura, fatura média ou objetivo energético."
                          className="w-full resize-none rounded-[13px] border border-[#E2D9CC] bg-[#FCF7F2]/75 px-3.5 py-2.5 text-[16px] text-[#0F1412] placeholder:text-[#7E8C84] shadow-[inset_0_1px_2px_rgba(15,20,18,0.04)] transition-[background-color,border-color,box-shadow] focus:border-[#0F1412] focus:bg-white focus:outline-none focus:ring-4 focus:ring-[#F57A23]/30 sm:rounded-[14px] sm:px-4 sm:py-3 sm:text-[14.5px]"
                        />
                      </div>
                    </div>

                    <div className="pt-1">
                      <PrimaryCta
                        type="submit"
                        label={
                          status === 'submitting'
                            ? 'A enviar pedido...'
                            : COMPANY.ctaPrimary
                        }
                        variant="dark"
                        size="lg"
                        disabled={status === 'submitting'}
                        className="w-full"
                      />

                      <p className="mt-3 flex items-center justify-center gap-1.5 text-center text-[12px] text-[#65766C]">
                        <ShieldCheck
                          weight="fill"
                          className="h-3.5 w-3.5 shrink-0 text-[#F7401B]"
                        />
                        <span>
                          Os seus dados são usados apenas para preparar o estudo
                          técnico — zero spam.
                        </span>
                      </p>
                    </div>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
