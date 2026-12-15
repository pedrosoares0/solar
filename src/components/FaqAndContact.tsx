import { useEffect, useState, type FormEvent } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  ArrowUpRight,
  BatteryCharging,
  ChartLineUp,
  Check,
  CheckCircle,
  Copy,
  Fan,
  HouseLine,
  Lightning,
  LinkedinLogo,
  MapPin,
  NavigationArrow,
  ShieldCheck,
  X,
} from '@phosphor-icons/react';
import { COMPANY } from '../data/sunnyclouds';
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
    id: 'Autoconsumo Solar Fotovoltaico',
    label: 'Autoconsumo Solar',
    icon: HouseLine,
  },
  {
    id: 'Sistemas Híbridos & Baterias',
    label: 'Híbrido & Baterias',
    icon: BatteryCharging,
  },
  {
    id: 'Instalações Elétricas & Solar Empresarial',
    label: 'Elétrica DGEG / Empresas',
    icon: Lightning,
  },
  {
    id: 'Consultoria de Fatura & Licenciamento',
    label: 'Consultoria & DGEG',
    icon: ChartLineUp,
  },
  {
    id: 'Climatização & Eficiência Energética',
    label: 'Climatização',
    icon: Fan,
  },
] as const;

function resolveSolutionId(incoming: string | null): string {
  if (!incoming) return 'Autoconsumo Solar Fotovoltaico';
  const lower = incoming.toLowerCase();
  if (lower.includes('bateria') || lower.includes('híbrido') || lower.includes('armazenamento')) {
    return 'Sistemas Híbridos & Baterias';
  }
  if (lower.includes('elétrica') || lower.includes('empresa') || lower.includes('quadro')) {
    return 'Instalações Elétricas & Solar Empresarial';
  }
  if (lower.includes('consultoria') || lower.includes('fatura') || lower.includes('licenciamento') || lower.includes('manutenção')) {
    return 'Consultoria de Fatura & Licenciamento';
  }
  if (lower.includes('climatização') || lower.includes('eficiência')) {
    return 'Climatização & Eficiência Energética';
  }
  return 'Autoconsumo Solar Fotovoltaico';
}

export function FaqAndContact({
  selectedService,
  simulation,
  onClearContext,
}: FaqAndContactProps) {
  const [status, setStatus] = useState<FormStatus>('idle');
  const [showNotesMobile, setShowNotesMobile] = useState(false);
  const [copiedAddress, setCopiedAddress] = useState(false);
  const [errors, setErrors] = useState<Partial<Record<keyof FormValues, string>>>(
    {}
  );
  const [values, setValues] = useState<FormValues>({
    name: '',
    phone: '',
    email: '',
    location: '',
    service: 'Autoconsumo Solar Fotovoltaico',
    message: '',
  });

  useEffect(() => {
    if (selectedService) {
      setValues((prev) => ({
        ...prev,
        service: resolveSolutionId(selectedService),
      }));
    }
  }, [selectedService]);

  const fullAddress = `${COMPANY.address}, ${COMPANY.postal}`;

  const handleCopyAddress = () => {
    if (typeof navigator !== 'undefined' && navigator.clipboard) {
      navigator.clipboard.writeText(fullAddress).catch(() => {});
    }
    setCopiedAddress(true);
    window.setTimeout(() => {
      setCopiedAddress(false);
    }, 1800);
  };

  const validate = (): boolean => {
    const nextErrors: Partial<Record<keyof FormValues, string>> = {};
    if (values.name.trim().length < 2) {
      nextErrors.name = 'Indique o seu nome completo ou empresa.';
    }
    if (values.phone.trim().length < 9) {
      nextErrors.phone = 'Indique um número de telemóvel válido.';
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
      service: 'Autoconsumo Solar Fotovoltaico',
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
      className="navy-grid-bg flex min-h-[86dvh] flex-col justify-center bg-[#0A1628] py-12 text-white sm:py-20 lg:py-24"
    >
      <div className="mx-auto w-full max-w-[1440px] px-4 sm:px-10 lg:px-12">
        <div className="grid grid-cols-1 items-start gap-8 sm:gap-10 lg:grid-cols-12 lg:items-center lg:gap-14">
          {/* Left Direct Consultation Column (5 cols) */}
          <div className="lg:col-span-5">
            <Reveal>
              <h2 className="text-3xl font-bold tracking-tight text-white sm:text-5xl leading-[1.04]">
                Peça o seu estudo gratuito em{' '}
                <span className="text-[#F2B705]">Almada e Lisboa.</span>
              </h2>

              <p className="mt-3 max-w-[44ch] text-[14.5px] leading-[1.6] text-[#94A6BF] sm:mt-4 sm:text-[15.5px] sm:leading-[1.65]">
                <span className="sm:hidden">
                  Deixe o seu contacto para receber uma análise técnica de
                  autoconsumo, baterias ou instalação elétrica DGEG.
                </span>
                <span className="hidden sm:inline">
                  Preencha o formulário de estudo gratuito com o seu telemóvel e
                  e-mail. A equipa da {COMPANY.brandFull} analisa a sua fatura e
                  entra em contacto diretamente consigo.
                </span>
              </p>
            </Reveal>

            {/* Verified Contact & Location Channels (Zero Invented Phone/Email) */}
            <div className="mt-8 space-y-2 rounded-[22px] border border-white/10 bg-[#0F2038] p-2">
              {/* Google Maps — Directions & Official Profile Contact */}
              <a
                href={COMPANY.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between gap-3 rounded-[16px] border border-white/10 bg-[#11223B] p-3.5 transition-colors hover:border-[#F2B705]/60"
              >
                <div className="flex min-w-0 items-center gap-3.5">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-[11px] bg-[#F2B705] text-[#0A1628]">
                    <NavigationArrow weight="fill" className="h-[18px] w-[18px]" />
                  </span>
                  <div className="min-w-0">
                    <div className="text-[11.5px] font-medium text-[#94A6BF]">
                      Google Maps · Direções &amp; Contacto
                    </div>
                    <div className="text-[14.5px] font-semibold text-white">
                      {COMPANY.founder} · {COMPANY.brand}
                    </div>
                  </div>
                </div>

                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-white/12 bg-[#0A1628] text-white transition-transform duration-200 group-hover:rotate-45 group-hover:border-[#F2B705] group-hover:text-[#F2B705]">
                  <ArrowUpRight weight="bold" className="h-3.5 w-3.5" />
                </span>
              </a>

              {/* Official LinkedIn — Paulo Jorge Filipe */}
              <a
                href={COMPANY.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between gap-3 rounded-[16px] border border-white/10 bg-[#11223B] p-3.5 transition-colors hover:border-[#F2B705]/60"
              >
                <div className="flex min-w-0 items-center gap-3.5">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-[11px] bg-white/[0.08] text-[#F2B705]">
                    <LinkedinLogo weight="fill" className="h-[19px] w-[19px]" />
                  </span>
                  <div className="min-w-0">
                    <div className="text-[11.5px] font-medium text-[#94A6BF]">
                      LinkedIn Oficial · Direção Técnica
                    </div>
                    <div className="truncate text-[14px] font-semibold text-white">
                      {COMPANY.founderFull}
                    </div>
                  </div>
                </div>

                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-white/12 bg-[#0A1628] text-white transition-transform duration-200 group-hover:rotate-45 group-hover:border-[#F2B705] group-hover:text-[#F2B705]">
                  <ArrowUpRight weight="bold" className="h-3.5 w-3.5" />
                </span>
              </a>

              {/* Headquarters Address in Pragal, Almada */}
              <div className="group flex items-center justify-between gap-3 rounded-[16px] border border-white/10 bg-[#11223B] p-3.5 transition-colors hover:border-[#F2B705]/60">
                <a
                  href={COMPANY.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex min-w-0 flex-1 items-center gap-3.5"
                >
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-[11px] bg-white/[0.08] text-[#F2B705]">
                    <MapPin weight="fill" className="h-[18px] w-[18px]" />
                  </span>
                  <div className="min-w-0">
                    <div className="text-[11.5px] font-medium text-[#94A6BF]">
                      Sede · Pragal, Almada
                    </div>
                    <div className="text-[13.5px] font-medium leading-snug text-white">
                      {fullAddress}
                    </div>
                  </div>
                </a>

                <button
                  type="button"
                  onClick={handleCopyAddress}
                  aria-label="Copiar morada da sede em Almada"
                  className="inline-flex shrink-0 items-center gap-1.5 rounded-xl border border-white/12 bg-[#0A1628] px-2.5 py-1.5 text-[11.5px] font-medium text-[#D6E0EE] transition-colors hover:border-[#F2B705] hover:text-[#F2B705]"
                >
                  {copiedAddress ? (
                    <>
                      <Check weight="bold" className="h-3.5 w-3.5 text-[#F2B705]" />
                      <span className="text-[#F2B705]">Copiada</span>
                    </>
                  ) : (
                    <>
                      <Copy weight="regular" className="h-3.5 w-3.5" />
                      <span>Copiar</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* Quiet Trust Reassurance Row (desktop) */}
            <div className="mt-5 hidden flex-wrap items-center gap-x-5 gap-y-2 px-1 text-[12.5px] font-medium text-[#94A6BF] sm:flex">
              <span className="inline-flex items-center gap-1.5">
                <Check weight="bold" className="h-3.5 w-3.5 text-[#F2B705]" />
                Estudo sem compromisso
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Check weight="bold" className="h-3.5 w-3.5 text-[#F2B705]" />
                Técnico qualificado DGEG
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Check weight="bold" className="h-3.5 w-3.5 text-[#F2B705]" />
                NIF {COMPANY.nif}
              </span>
            </div>
          </div>

          {/* Right Framed Elevated Consultation Form (7 cols) */}
          <div className="lg:col-span-7">
            <div className="rounded-[24px] border border-white/12 bg-[#0F2038] p-1.5 sm:rounded-[28px] sm:p-3">
              <div className="overflow-hidden rounded-[20px] border border-white/10 bg-[#11223B] p-4 sm:rounded-[22px] sm:p-8 lg:p-9">
                {/* Attached Simulator / Project Context */}
                <AnimatePresence>
                  {hasRichContext && status !== 'success' && (
                    <motion.div
                      initial={{ opacity: 0, y: -6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -6 }}
                      className="mb-4 flex items-start justify-between gap-3 rounded-2xl border border-[#F2B705]/45 bg-[#0A1628] px-3.5 py-2.5 text-xs text-[#F2B705] sm:mb-6 sm:px-4 sm:py-3"
                    >
                      <div>
                        <div className="font-semibold">
                          Simulação anexada ao pedido:
                        </div>
                        <div className="mt-0.5 font-mono text-[11px] text-white sm:text-[11.5px]">
                          {simulation
                            ? `${simulation.profile} · ${simulation.monthlyBill.toLocaleString('pt-PT')} €/mês · ~${simulation.recommendedKwp.toFixed(1).replace('.', ',')} kWp ${simulation.withBattery ? '+ Bateria' : ''} (poupança ~${simulation.annualSavings.toLocaleString('pt-PT')} €/ano)`
                            : selectedService}
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={onClearContext}
                        aria-label="Remover contexto anexado"
                        className="rounded-full p-1 text-[#F2B705] transition-colors hover:bg-white/10"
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
                    className="rounded-[18px] border border-[#F2B705]/40 bg-[#0A1628] p-7 text-center sm:p-9"
                  >
                    <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-[#F2B705] text-[#0A1628]">
                      <CheckCircle weight="fill" className="h-7 w-7" />
                    </div>

                    <h3 className="mt-5 font-display text-2xl font-bold tracking-tight text-white">
                      Pedido de estudo recebido!
                    </h3>

                    <p className="mx-auto mt-2.5 max-w-[44ch] text-[14.5px] leading-relaxed text-[#B6C4D8]">
                      Obrigado,{' '}
                      <strong className="font-semibold text-[#F2B705]">
                        {values.name}
                      </strong>
                      . A equipa da {COMPANY.brandFull} vai analisar o seu
                      pedido de{' '}
                      <strong className="font-semibold text-[#F2B705]">
                        {selectedSolutionLabel}
                      </strong>{' '}
                      e entrar em contacto consigo através do telemóvel ou
                      e-mail indicado.
                    </p>

                    <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
                      <button
                        type="button"
                        onClick={resetForm}
                        className="rounded-[10px] border border-white/15 bg-[#142947] px-5 py-2.5 text-xs font-semibold text-white transition-colors hover:border-[#F2B705]"
                      >
                        Enviar novo pedido
                      </button>
                      <a
                        href={COMPANY.mapsUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-[10px] bg-[#F2B705] px-5 py-2.5 text-xs font-bold text-[#0A1628] transition-colors hover:bg-[#E5AC00]"
                      >
                        <MapPin weight="fill" className="h-3.5 w-3.5" />
                        Ver no Google Maps
                      </a>
                    </div>
                  </motion.div>
                ) : (
                  <form
                    onSubmit={handleSubmit}
                    noValidate
                    className="space-y-4 sm:space-y-5"
                  >
                    {/* Step 1: Solution Chips */}
                    <div>
                      <span className="block font-mono text-[10.5px] font-semibold uppercase tracking-[0.14em] text-[#94A6BF] sm:text-[11px]">
                        1. Que solução pretende estudar?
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
                                'inline-flex items-center justify-center gap-1.5 rounded-[11px] px-3 py-2.5 text-[12.5px] font-medium transition-[background-color,border-color,transform] duration-150 active:scale-[0.97] sm:justify-start sm:gap-2 sm:rounded-[10px] sm:px-3.5 sm:py-2 sm:text-[13px]',
                                idx === 0 && 'col-span-2 sm:col-span-1',
                                active
                                  ? 'border border-[#D9A100] bg-[#F2B705] font-bold text-[#0A1628]'
                                  : 'border border-white/12 bg-[#0A1628] text-[#D6E0EE] hover:border-[#F2B705]/55 hover:text-white'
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

                    <div className="border-t border-white/10 pt-4 sm:pt-5">
                      <span className="block font-mono text-[10.5px] font-semibold uppercase tracking-[0.14em] text-[#94A6BF] sm:text-[11px]">
                        2. Os seus dados para contacto direto
                      </span>

                      <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4">
                        <div className="flex flex-col gap-1.5">
                          <label
                            htmlFor="contact-name"
                            className="text-[12.5px] font-medium text-white sm:text-[13px]"
                          >
                            Nome completo / Empresa{' '}
                            <span className="text-[#F2B705]">*</span>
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
                            placeholder="Ex.: Rui Miguel Ferreira"
                            className={cn(
                              'w-full rounded-[12px] border bg-[#0A1628] px-3.5 py-2.5 text-[16px] text-white placeholder:text-[#687C99] transition-[background-color,border-color,box-shadow] focus:border-[#F2B705] focus:bg-[#0D1C33] focus:outline-none focus:ring-2 focus:ring-[#F2B705]/30 sm:px-4 sm:py-3 sm:text-[14.5px]',
                              errors.name
                                ? 'border-[#E05245] focus:border-[#E05245] focus:ring-[#E05245]/25'
                                : 'border-white/12'
                            )}
                          />
                          {errors.name && (
                            <p className="text-xs font-medium text-[#F27A6E]">
                              {errors.name}
                            </p>
                          )}
                        </div>

                        <div className="flex flex-col gap-1.5">
                          <label
                            htmlFor="contact-phone"
                            className="text-[12.5px] font-medium text-white sm:text-[13px]"
                          >
                            Telemóvel <span className="text-[#F2B705]">*</span>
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
                              'w-full rounded-[12px] border bg-[#0A1628] px-3.5 py-2.5 text-[16px] text-white placeholder:text-[#687C99] transition-[background-color,border-color,box-shadow] focus:border-[#F2B705] focus:bg-[#0D1C33] focus:outline-none focus:ring-2 focus:ring-[#F2B705]/30 sm:px-4 sm:py-3 sm:text-[14.5px]',
                              errors.phone
                                ? 'border-[#E05245] focus:border-[#E05245] focus:ring-[#E05245]/25'
                                : 'border-white/12'
                            )}
                          />
                          {errors.phone && (
                            <p className="text-xs font-medium text-[#F27A6E]">
                              {errors.phone}
                            </p>
                          )}
                        </div>
                      </div>

                      <div className="mt-3 grid grid-cols-1 gap-3 sm:mt-4 sm:grid-cols-2 sm:gap-4">
                        <div className="flex flex-col gap-1.5">
                          <label
                            htmlFor="contact-email"
                            className="text-[12.5px] font-medium text-white sm:text-[13px]"
                          >
                            E-mail <span className="text-[#F2B705]">*</span>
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
                              'w-full rounded-[12px] border bg-[#0A1628] px-3.5 py-2.5 text-[16px] text-white placeholder:text-[#687C99] transition-[background-color,border-color,box-shadow] focus:border-[#F2B705] focus:bg-[#0D1C33] focus:outline-none focus:ring-2 focus:ring-[#F2B705]/30 sm:px-4 sm:py-3 sm:text-[14.5px]',
                              errors.email
                                ? 'border-[#E05245] focus:border-[#E05245] focus:ring-[#E05245]/25'
                                : 'border-white/12'
                            )}
                          />
                          {errors.email && (
                            <p className="text-xs font-medium text-[#F27A6E]">
                              {errors.email}
                            </p>
                          )}
                        </div>

                        <div className="flex flex-col gap-1.5">
                          <label
                            htmlFor="contact-location"
                            className="text-[12.5px] font-medium text-white sm:text-[13px]"
                          >
                            Concelho / Localidade{' '}
                            <span className="font-normal text-[#94A6BF]">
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
                            placeholder="Ex.: Almada, Seixal, Sesimbra, Lisboa"
                            className="w-full rounded-[12px] border border-white/12 bg-[#0A1628] px-3.5 py-2.5 text-[16px] text-white placeholder:text-[#687C99] transition-[background-color,border-color,box-shadow] focus:border-[#F2B705] focus:bg-[#0D1C33] focus:outline-none focus:ring-2 focus:ring-[#F2B705]/30 sm:px-4 sm:py-3 sm:text-[14.5px]"
                          />
                        </div>
                      </div>

                      {!showNotesMobile && (
                        <button
                          type="button"
                          onClick={() => setShowNotesMobile(true)}
                          className="mt-3 inline-flex items-center gap-1.5 rounded-xl border border-dashed border-white/15 bg-[#0A1628] px-3.5 py-2 text-[12.5px] font-medium text-[#B6C4D8] transition-colors hover:border-[#F2B705] hover:text-[#F2B705] sm:hidden"
                        >
                          <span>+ Adicionar detalhes da fatura ou moradia (opcional)</span>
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
                          className="text-[12.5px] font-medium text-white sm:text-[13px]"
                        >
                          Detalhes adicionais sobre o consumo ou imóvel{' '}
                          <span className="font-normal text-[#94A6BF]">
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
                          placeholder="Média da fatura mensal em euros, tipo de cobertura, interesse em bateria ou adequação elétrica DGEG."
                          className="w-full resize-none rounded-[12px] border border-white/12 bg-[#0A1628] px-3.5 py-2.5 text-[16px] text-white placeholder:text-[#687C99] transition-[background-color,border-color,box-shadow] focus:border-[#F2B705] focus:bg-[#0D1C33] focus:outline-none focus:ring-2 focus:ring-[#F2B705]/30 sm:px-4 sm:py-3 sm:text-[14.5px]"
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
                        variant="solar"
                        size="lg"
                        disabled={status === 'submitting'}
                        className="w-full"
                      />

                      <p className="mt-3 flex items-center justify-center gap-1.5 text-center text-[12px] text-[#94A6BF]">
                        <ShieldCheck
                          weight="fill"
                          className="h-3.5 w-3.5 shrink-0 text-[#F2B705]"
                        />
                        <span>
                          Os seus dados são usados apenas para preparar a sua
                          orçamentação técnica — sem spam.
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
