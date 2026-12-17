import { useEffect, useState, type FormEvent } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  ArrowUpRight,
  Check,
  CheckCircle,
  Copy,
  Drop,
  EnvelopeSimple,
  Flame,
  HouseLine,
  Lightning,
  MapPin,
  Phone,
  ShieldCheck,
  Wind,
  X,
} from '@phosphor-icons/react';
import { COMPANY } from '../data/energicoimbra';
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
    id: 'Energia Solar Fotovoltaica',
    label: 'Solar Fotovoltaico',
    icon: HouseLine,
  },
  {
    id: 'Ar Condicionado & Climatização',
    label: 'Climatização & AVAC',
    icon: Wind,
  },
  {
    id: 'Bombas de Calor & Aquecimento',
    label: 'Bombas de Calor',
    icon: Flame,
  },
  {
    id: 'Coletores Solares Térmicos',
    label: 'Solar Térmico / AQS',
    icon: Drop,
  },
  {
    id: 'Instalações Elétricas / Empresas',
    label: 'Elétrica & Empresas',
    icon: Lightning,
  },
] as const;

function resolveSolutionId(incoming: string | null): string {
  if (!incoming) return 'Energia Solar Fotovoltaica';
  const lower = incoming.toLowerCase();
  if (lower.includes('ar condicionado') || lower.includes('avac') || lower.includes('climatiza')) {
    return 'Ar Condicionado & Climatização';
  }
  if (lower.includes('bomba') || lower.includes('aquecimento')) {
    return 'Bombas de Calor & Aquecimento';
  }
  if (lower.includes('térmic') || lower.includes('coletor') || lower.includes('aqs')) {
    return 'Coletores Solares Térmicos';
  }
  if (lower.includes('elétric') || lower.includes('empres') || lower.includes('quadro')) {
    return 'Instalações Elétricas / Empresas';
  }
  return 'Energia Solar Fotovoltaica';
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
    service: 'Energia Solar Fotovoltaica',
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
      nextErrors.name = 'Indique o seu nome completo ou empresa.';
    }
    if (values.phone.trim().length < 9) {
      nextErrors.phone = 'Indique o seu telemóvel ou contacto telefónico.';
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
      service: 'Energia Solar Fotovoltaica',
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
      className="gold-grid-bg flex min-h-[86dvh] flex-col justify-center border-t border-[#E5B83B]/15 bg-[#0B0C0B] py-12 text-[#F5F2EB] sm:py-20 lg:py-24"
    >
      <div className="mx-auto w-full max-w-[1440px] px-4 sm:px-10 lg:px-12">
        <div className="grid grid-cols-1 items-start gap-8 sm:gap-10 lg:grid-cols-12 lg:items-center lg:gap-14">
          {/* Left Direct Consultation Column (5 cols) */}
          <div className="lg:col-span-5">
            <Reveal>
              <h2 className="text-3xl font-bold tracking-tight text-[#F5F2EB] sm:text-5xl leading-[1.04]">
                Peça o seu estudo gratuito em{' '}
                <span className="bg-gradient-to-r from-[#FCE08B] via-[#E5B83B] to-[#C69214] bg-clip-text text-transparent">
                  Coimbra e Região.
                </span>
              </h2>

              <p className="mt-3 max-w-[44ch] text-[14.5px] leading-[1.6] text-[#9FA49C] sm:mt-4 sm:text-[15.5px] sm:leading-[1.65]">
                <span className="sm:hidden">
                  Proposta técnica clara em energia solar, climatização ou
                  instalações elétricas — sem compromisso.
                </span>
                <span className="hidden sm:inline">
                  Analisamos a sua fatura e preparamos uma proposta técnica e
                  financeira transparente — seja para autoconsumo fotovoltaico,
                  bombas de calor, ar condicionado ou instalações elétricas.
                </span>
              </p>
            </Reveal>

            {/* Framed Dark Obsidian Contact Channels Tray */}
            <div className="mt-8 space-y-2 rounded-[24px] border border-[#E5B83B]/18 bg-[#121311] p-2">
              {/* Direct Mobile / WhatsApp + Landline */}
              <div className="group flex items-center justify-between gap-3 rounded-[17px] border border-white/[0.08] bg-[#161715] p-3.5 transition-colors hover:border-[#E5B83B]/35">
                <a
                  href={COMPANY.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex min-w-0 flex-1 items-center gap-3.5"
                >
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-[12px] bg-gradient-to-br from-[#FCE08B] to-[#C69214] text-[#0B0C0B] shadow-[0_0_16px_rgba(229,184,59,0.3)]">
                    <Phone weight="fill" className="h-[18px] w-[18px]" />
                  </span>
                  <div className="min-w-0">
                    <div className="text-[11.5px] font-medium text-[#9FA49C]">
                      Telemóvel / WhatsApp · Fixo {COMPANY.landline}
                    </div>
                    <div className="font-mono text-[15px] font-bold text-[#F5F2EB] tabular-nums">
                      {COMPANY.phone}
                    </div>
                  </div>
                </a>

                <button
                  type="button"
                  onClick={() => handleCopy('phone', COMPANY.phone)}
                  aria-label="Copiar número de telemóvel"
                  className="inline-flex shrink-0 items-center gap-1.5 rounded-xl border border-white/10 bg-[#0E100E] px-2.5 py-1.5 text-[11.5px] font-medium text-[#D8DCD5] transition-colors hover:border-[#E5B83B]/45 hover:text-[#FCE08B]"
                >
                  {copiedField === 'phone' ? (
                    <>
                      <Check weight="bold" className="h-3.5 w-3.5 text-[#E5B83B]" />
                      <span className="text-[#FCE08B]">Copiado</span>
                    </>
                  ) : (
                    <>
                      <Copy weight="regular" className="h-3.5 w-3.5" />
                      <span>Copiar</span>
                    </>
                  )}
                </button>
              </div>

              {/* Official Email */}
              <div className="group flex items-center justify-between gap-3 rounded-[17px] border border-white/[0.08] bg-[#161715] p-3.5 transition-colors hover:border-[#E5B83B]/35">
                <a
                  href={COMPANY.emailHref}
                  className="flex min-w-0 flex-1 items-center gap-3.5"
                >
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-[12px] bg-white/[0.06] text-[#E5B83B]">
                    <EnvelopeSimple weight="fill" className="h-[18px] w-[18px]" />
                  </span>
                  <div className="min-w-0">
                    <div className="text-[11.5px] font-medium text-[#9FA49C]">
                      E-mail direto · Orçamentos &amp; Projetos
                    </div>
                    <div className="truncate text-[14px] font-semibold text-[#F5F2EB]">
                      {COMPANY.email}
                    </div>
                  </div>
                </a>

                <button
                  type="button"
                  onClick={() => handleCopy('email', COMPANY.email)}
                  aria-label="Copiar endereço de e-mail"
                  className="inline-flex shrink-0 items-center gap-1.5 rounded-xl border border-white/10 bg-[#0E100E] px-2.5 py-1.5 text-[11.5px] font-medium text-[#D8DCD5] transition-colors hover:border-[#E5B83B]/45 hover:text-[#FCE08B]"
                >
                  {copiedField === 'email' ? (
                    <>
                      <Check weight="bold" className="h-3.5 w-3.5 text-[#E5B83B]" />
                      <span className="text-[#FCE08B]">Copiado</span>
                    </>
                  ) : (
                    <>
                      <Copy weight="regular" className="h-3.5 w-3.5" />
                      <span>Copiar</span>
                    </>
                  )}
                </button>
              </div>

              {/* Coimbra Office / Google Maps */}
              <a
                href={COMPANY.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between gap-3 rounded-[17px] border border-white/[0.08] bg-[#161715] p-3.5 transition-colors hover:border-[#E5B83B]/35"
              >
                <div className="flex min-w-0 items-center gap-3.5">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-[12px] bg-white/[0.06] text-[#E5B83B]">
                    <MapPin weight="fill" className="h-[18px] w-[18px]" />
                  </span>
                  <div className="min-w-0">
                    <div className="text-[11.5px] font-medium text-[#9FA49C]">
                      Sede · Coimbra, Portugal
                    </div>
                    <div className="text-[13.5px] font-medium leading-snug text-[#F5F2EB]">
                      {COMPANY.address}, {COMPANY.postal}
                    </div>
                  </div>
                </div>

                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-white/10 bg-[#0E100E] text-[#D8DCD5] transition-transform duration-200 group-hover:rotate-45 group-hover:border-[#E5B83B]/45 group-hover:text-[#FCE08B]">
                  <ArrowUpRight weight="bold" className="h-3.5 w-3.5" />
                </span>
              </a>
            </div>

            {/* Quiet Trust Reassurance Row */}
            <div className="mt-5 hidden flex-wrap items-center gap-x-5 gap-y-2 px-1 text-[12.5px] font-medium text-[#9FA49C] sm:flex">
              <span className="inline-flex items-center gap-1.5">
                <Check weight="bold" className="h-3.5 w-3.5 text-[#E5B83B]" />
                Estudo gratuito
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Check weight="bold" className="h-3.5 w-3.5 text-[#E5B83B]" />
                Gases Fluorados
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Check weight="bold" className="h-3.5 w-3.5 text-[#E5B83B]" />
                Sede em Coimbra
              </span>
            </div>
          </div>

          {/* Right Framed Elevated Consultation Form (7 cols) */}
          <div className="lg:col-span-7">
            <div className="rounded-[24px] border border-[#E5B83B]/20 bg-[#121311] p-1.5 sm:rounded-[30px] sm:p-3">
              <div className="overflow-hidden rounded-[20px] border border-white/[0.08] bg-[#161715] p-4 shadow-[0_28px_64px_-34px_rgba(0,0,0,0.9)] sm:rounded-[24px] sm:p-8 lg:p-9">
                <AnimatePresence>
                  {hasRichContext && status !== 'success' && (
                    <motion.div
                      initial={{ opacity: 0, y: -6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -6 }}
                      className="mb-4 flex items-start justify-between gap-3 rounded-2xl border border-[#E5B83B]/45 bg-[#E5B83B]/12 px-3.5 py-2.5 text-xs text-[#FCE08B] sm:mb-6 sm:px-4 sm:py-3"
                    >
                      <div>
                        <div className="font-semibold">
                          Simulação anexada ao pedido:
                        </div>
                        <div className="mt-0.5 font-mono text-[11px] text-[#F5F2EB] sm:text-[11.5px]">
                          {simulation
                            ? `${simulation.profile} · ${simulation.monthlyBill.toLocaleString('pt-PT')} €/mês · ~${simulation.recommendedKwp.toFixed(1).replace('.', ',')} kWp ${simulation.withBattery ? '+ Bateria' : ''} (poupança ~${simulation.annualSavings.toLocaleString('pt-PT')} €/ano)`
                            : selectedService}
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={onClearContext}
                        aria-label="Remover contexto anexado"
                        className="rounded-full p-1 text-[#FCE08B] transition-colors hover:bg-white/10"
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
                    className="rounded-[20px] border border-[#E5B83B]/35 bg-[#111210] p-7 text-center sm:p-9"
                  >
                    <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-[#FCE08B] to-[#C69214] text-[#0B0C0B] shadow-[0_10px_28px_-8px_rgba(229,184,59,0.5)]">
                      <CheckCircle weight="fill" className="h-7 w-7" />
                    </div>

                    <h3 className="mt-5 font-display text-2xl font-bold tracking-tight text-[#F5F2EB]">
                      Pedido recebido com sucesso!
                    </h3>

                    <p className="mx-auto mt-2.5 max-w-[44ch] text-[14.5px] leading-relaxed text-[#A3A8A0]">
                      Recebemos os seus dados,{' '}
                      <strong className="font-semibold text-[#FCE08B]">
                        {values.name}
                      </strong>
                      . A equipa técnica da EnergiCoimbra vai analisar o seu
                      pedido de{' '}
                      <strong className="font-semibold text-[#FCE08B]">
                        {selectedSolutionLabel}
                      </strong>{' '}
                      e entrar em contacto consigo.
                    </p>

                    <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
                      <button
                        type="button"
                        onClick={resetForm}
                        className="rounded-[11px] border border-white/15 bg-[#1B1D19] px-5 py-2.5 text-xs font-semibold text-[#F5F2EB] transition-colors hover:border-[#E5B83B]/45"
                      >
                        Enviar outro pedido
                      </button>
                      <a
                        href={COMPANY.whatsappHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-[11px] bg-gradient-to-br from-[#FCE08B] to-[#C69214] px-5 py-2.5 text-xs font-bold text-[#0B0C0B] transition-opacity hover:opacity-90"
                      >
                        <Phone weight="fill" className="h-3.5 w-3.5" />
                        Falar no WhatsApp ({COMPANY.phone})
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
                      <span className="block font-mono text-[10.5px] font-semibold uppercase tracking-[0.14em] text-[#9FA49C] sm:text-[11px]">
                        1. Qual solução procura?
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
                                  ? 'border border-[#FCE08B]/70 bg-gradient-to-br from-[#FCE08B] via-[#E5B83B] to-[#C69214] font-bold text-[#0B0C0B] shadow-[0_8px_18px_-8px_rgba(229,184,59,0.5)]'
                                  : 'border border-white/10 bg-[#0E100E] text-[#D8DCD5] hover:border-[#E5B83B]/40 hover:text-[#FCE08B]'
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

                    <div className="border-t border-white/[0.08] pt-4 sm:pt-5">
                      <span className="block font-mono text-[10.5px] font-semibold uppercase tracking-[0.14em] text-[#9FA49C] sm:text-[11px]">
                        2. Os seus dados de contacto
                      </span>

                      <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4">
                        <div className="flex flex-col gap-1.5">
                          <label
                            htmlFor="contact-name"
                            className="text-[12.5px] font-medium text-[#F5F2EB] sm:text-[13px]"
                          >
                            Nome completo / Empresa{' '}
                            <span className="text-[#E5B83B]">*</span>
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
                            placeholder="Ex.: António Ferreira"
                            className={cn(
                              'w-full rounded-[13px] border bg-[#0E100E] px-3.5 py-2.5 text-[16px] text-[#F5F2EB] placeholder:text-[#6F756E] transition-[background-color,border-color,box-shadow] focus:border-[#E5B83B] focus:bg-[#121411] focus:outline-none focus:ring-4 focus:ring-[#E5B83B]/20 sm:rounded-[14px] sm:px-4 sm:py-3 sm:text-[14.5px]',
                              errors.name
                                ? 'border-[#E05245] focus:border-[#E05245] focus:ring-[#E05245]/20'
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
                            className="text-[12.5px] font-medium text-[#F5F2EB] sm:text-[13px]"
                          >
                            Telemóvel / Telefone{' '}
                            <span className="text-[#E5B83B]">*</span>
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
                            placeholder="91X XXX XXX"
                            className={cn(
                              'w-full rounded-[13px] border bg-[#0E100E] px-3.5 py-2.5 text-[16px] text-[#F5F2EB] placeholder:text-[#6F756E] transition-[background-color,border-color,box-shadow] focus:border-[#E5B83B] focus:bg-[#121411] focus:outline-none focus:ring-4 focus:ring-[#E5B83B]/20 sm:rounded-[14px] sm:px-4 sm:py-3 sm:text-[14.5px]',
                              errors.phone
                                ? 'border-[#E05245] focus:border-[#E05245] focus:ring-[#E05245]/20'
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
                            className="text-[12.5px] font-medium text-[#F5F2EB] sm:text-[13px]"
                          >
                            E-mail <span className="text-[#E5B83B]">*</span>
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
                              'w-full rounded-[13px] border bg-[#0E100E] px-3.5 py-2.5 text-[16px] text-[#F5F2EB] placeholder:text-[#6F756E] transition-[background-color,border-color,box-shadow] focus:border-[#E5B83B] focus:bg-[#121411] focus:outline-none focus:ring-4 focus:ring-[#E5B83B]/20 sm:rounded-[14px] sm:px-4 sm:py-3 sm:text-[14.5px]',
                              errors.email
                                ? 'border-[#E05245] focus:border-[#E05245] focus:ring-[#E05245]/20'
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
                            className="text-[12.5px] font-medium text-[#F5F2EB] sm:text-[13px]"
                          >
                            Concelho / Freguesia{' '}
                            <span className="font-normal text-[#8D928A]">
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
                            placeholder="Ex.: Coimbra, Condeixa, Cantanhede, Figueira da Foz"
                            className="w-full rounded-[13px] border border-white/12 bg-[#0E100E] px-3.5 py-2.5 text-[16px] text-[#F5F2EB] placeholder:text-[#6F756E] transition-[background-color,border-color,box-shadow] focus:border-[#E5B83B] focus:bg-[#121411] focus:outline-none focus:ring-4 focus:ring-[#E5B83B]/20 sm:rounded-[14px] sm:px-4 sm:py-3 sm:text-[14.5px]"
                          />
                        </div>
                      </div>

                      {!showNotesMobile && (
                        <button
                          type="button"
                          onClick={() => setShowNotesMobile(true)}
                          className="mt-3 inline-flex items-center gap-1.5 rounded-xl border border-dashed border-white/15 bg-[#0E100E] px-3.5 py-2 text-[12.5px] font-medium text-[#B3B8B0] transition-colors hover:border-[#E5B83B]/40 hover:text-[#FCE08B] sm:hidden"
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
                          className="text-[12.5px] font-medium text-[#F5F2EB] sm:text-[13px]"
                        >
                          Detalhes adicionais sobre o imóvel{' '}
                          <span className="font-normal text-[#8D928A]">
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
                          placeholder="Tipo de cobertura, média da fatura mensal, climatização ou intervenção elétrica pretendida."
                          className="w-full resize-none rounded-[13px] border border-white/12 bg-[#0E100E] px-3.5 py-2.5 text-[16px] text-[#F5F2EB] placeholder:text-[#6F756E] transition-[background-color,border-color,box-shadow] focus:border-[#E5B83B] focus:bg-[#121411] focus:outline-none focus:ring-4 focus:ring-[#E5B83B]/20 sm:rounded-[14px] sm:px-4 sm:py-3 sm:text-[14.5px]"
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

                      <p className="mt-3 flex items-center justify-center gap-1.5 text-center text-[12px] text-[#9FA49C]">
                        <ShieldCheck
                          weight="fill"
                          className="h-3.5 w-3.5 shrink-0 text-[#E5B83B]"
                        />
                        <span>
                          Os seus dados são usados apenas para preparar a sua
                          proposta — sem spam.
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
