import { useState, type FormEvent } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  CheckCircle,
  EnvelopeSimple,
  MapPin,
  Phone,
  Plus,
  Sparkle,
  X,
} from '@phosphor-icons/react';
import { COMPANY, FAQ_ITEMS } from '../data/geosolar';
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
  service: string;
  message: string;
}

type FormStatus = 'idle' | 'submitting' | 'success';

export function FaqAndContact({
  selectedService,
  simulation,
  onClearContext,
}: FaqAndContactProps) {
  const [openFaq, setOpenFaq] = useState<number>(0);
  const [status, setStatus] = useState<FormStatus>('idle');
  const [errors, setErrors] = useState<Partial<Record<keyof FormValues, string>>>(
    {}
  );
  const [values, setValues] = useState<FormValues>({
    name: '',
    phone: '',
    email: '',
    service: 'Autoconsumo Solar 24h',
    message: '',
  });

  const activeServiceValue = selectedService ?? values.service;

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
    }, 800);
  };

  const resetForm = () => {
    setValues({
      name: '',
      phone: '',
      email: '',
      service: 'Autoconsumo Solar 24h',
      message: '',
    });
    setErrors({});
    setStatus('idle');
    onClearContext();
  };

  return (
    <section
      id="contacto"
      className="border-t border-[#E5DDD2] bg-[#FCF7F2] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-6">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start lg:gap-12">
          {/* Left Column: FAQ Accordion + Direct Channels (6 cols) */}
          <div className="lg:col-span-6">
            <Reveal>
              <h2 className="text-3xl font-medium tracking-tight text-[#0F1412] sm:text-4xl leading-[1.08]">
                Perguntas frequentes antes de avançar.
              </h2>
              <p className="mt-3 text-[15px] leading-relaxed text-[#4C5B53] max-w-[50ch]">
                Esclarecemos os pontos técnicos essenciais sobre licenciamento,
                baterias e retorno financeiro no distrito de Viseu.
              </p>
            </Reveal>

            <div className="mt-8 space-y-3">
              {FAQ_ITEMS.map((item, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div
                    key={item.question}
                    className={cn(
                      'overflow-hidden rounded-2xl border transition-colors duration-200',
                      isOpen
                        ? 'border-[#D7CDC0] bg-white shadow-[0_14px_34px_-24px_rgba(15,20,18,0.14)]'
                        : 'border-[#E5DDD2] bg-[#F7F2EB]/75 hover:bg-white'
                    )}
                  >
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                      className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#008FD5]"
                    >
                      <span className="text-[15px] font-medium text-[#0F1412]">
                        {item.question}
                      </span>
                      <span
                        className={cn(
                          'flex h-7 w-7 shrink-0 items-center justify-center rounded-full transition-transform duration-200 ease-[cubic-bezier(0.23,1,0.32,1)]',
                          isOpen
                            ? 'rotate-45 bg-[#D9F056] text-[#0F1412]'
                            : 'bg-[#EDE5D9] text-[#0F1412]'
                        )}
                      >
                        <Plus weight="bold" className="h-3.5 w-3.5" />
                      </span>
                    </button>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.28, ease: SNAPPY_EASE }}
                          className="overflow-hidden"
                        >
                          <p className="px-5 pb-5 text-sm leading-relaxed text-[#4C5B53]">
                            {item.answer}
                          </p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>

            {/* Direct Viseu Contact Strip (Light Surfaces) */}
            <div className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2">
              <a
                href={COMPANY.phoneHref}
                className="flex items-center gap-3 rounded-2xl border border-[#E5DDD2] bg-white p-4 transition-colors hover:border-[#0F1412]/25"
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#D9F056] text-[#0F1412]">
                  <Phone weight="fill" className="h-4 w-4" />
                </span>
                <div>
                  <div className="text-xs text-[#65766C]">Linha direta Viseu</div>
                  <div className="font-mono text-sm font-semibold text-[#0F1412] tabular-nums">
                    {COMPANY.phone}
                  </div>
                </div>
              </a>

              <a
                href={COMPANY.emailHref}
                className="flex items-center gap-3 rounded-2xl border border-[#E5DDD2] bg-white p-4 transition-colors hover:border-[#0F1412]/25"
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#F5EFE7] text-[#FF7A00]">
                  <EnvelopeSimple weight="fill" className="h-4 w-4" />
                </span>
                <div className="min-w-0">
                  <div className="text-xs text-[#65766C]">E-mail técnico</div>
                  <div className="truncate text-sm font-semibold text-[#0F1412]">
                    {COMPANY.email}
                  </div>
                </div>
              </a>
            </div>
          </div>

          {/* Right Column: High-Contrast Consultation Form (6 cols) */}
          <div className="lg:col-span-6">
            <div className="overflow-hidden rounded-[28px] border border-[#E5DDD2] bg-white p-6 shadow-[0_24px_60px_-36px_rgba(15,20,18,0.16)] sm:p-8">
              <div className="mb-6 h-1 w-16 rounded-full bg-[#D9F056]" />

              <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#4A5E12]">
                <Sparkle weight="fill" className="h-3.5 w-3.5 text-[#FF7A00]" />
                Resposta técnica em 24h úteis
              </span>

              <h3 className="mt-2 text-2xl font-medium text-[#0F1412] sm:text-3xl">
                Peça o seu estudo personalizado
              </h3>
              <p className="mt-1.5 text-sm text-[#4C5B53]">
                Avaliamos o seu consumo e enviamos uma proposta clara, sem
                compromisso.
              </p>

              <AnimatePresence>
                {(simulation || selectedService) && status !== 'success' && (
                  <motion.div
                    initial={{ opacity: 0, y: -6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    className="mt-5 flex items-start justify-between gap-3 rounded-2xl border border-[#D9F056] bg-[#D9F056]/25 px-4 py-3 text-xs text-[#1E2907]"
                  >
                    <div>
                      <div className="font-semibold">
                        Configuração anexada ao pedido:
                      </div>
                      <div className="mt-0.5 font-mono text-[11px]">
                        {simulation
                          ? `${simulation.profile} · €${simulation.monthlyBill}/mês · ~${simulation.recommendedKwp.toFixed(1).replace('.', ',')} kWp ${simulation.withBattery ? '+ Bateria' : ''} (poupança ~€${simulation.annualSavings}/ano)`
                          : selectedService}
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={onClearContext}
                      aria-label="Remover configuração anexada"
                      className="rounded-full p-1 text-[#1E2907] hover:bg-[#0F1412]/10"
                    >
                      <X weight="bold" className="h-3.5 w-3.5" />
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>

              {status === 'success' ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.4, ease: SNAPPY_EASE }}
                  className="mt-6 rounded-2xl border border-[#D9F056] bg-[#FAFDF0] p-6 text-center"
                >
                  <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#D9F056] text-[#0F1412]">
                    <CheckCircle weight="fill" className="h-6 w-6" />
                  </div>
                  <h4 className="mt-4 text-xl font-medium text-[#0F1412]">
                    Pedido recebido com sucesso
                  </h4>
                  <p className="mt-2 text-sm leading-relaxed text-[#4C5B53]">
                    Obrigado, <strong>{values.name}</strong>. A equipa técnica
                    da GeoSolar em Viseu vai analisar os seus dados e entrar em
                    contacto brevemente.
                  </p>
                  <button
                    type="button"
                    onClick={resetForm}
                    className="mt-5 rounded-full border border-[#0F1412]/15 bg-white px-5 py-2 text-xs font-semibold text-[#0F1412] transition-colors hover:bg-[#F5EFE7]"
                  >
                    Enviar outro pedido
                  </button>
                </motion.div>
              ) : (
                <form
                  onSubmit={handleSubmit}
                  noValidate
                  className="mt-6 space-y-4"
                >
                  <div className="flex flex-col gap-1.5">
                    <label
                      htmlFor="contact-name"
                      className="text-sm font-medium text-[#0F1412]"
                    >
                      Nome completo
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
                        'w-full rounded-2xl border bg-[#FCF7F2]/60 px-4 py-3 text-sm text-[#0F1412] placeholder:text-[#74837A] transition-colors focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#008FD5]',
                        errors.name ? 'border-[#C93B2B]' : 'border-[#DFD5C8]'
                      )}
                    />
                    {errors.name && (
                      <p className="text-xs font-medium text-[#B92E1F]">
                        {errors.name}
                      </p>
                    )}
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div className="flex flex-col gap-1.5">
                      <label
                        htmlFor="contact-phone"
                        className="text-sm font-medium text-[#0F1412]"
                      >
                        Telemóvel ou telefone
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
                          'w-full rounded-2xl border bg-[#FCF7F2]/60 px-4 py-3 text-sm text-[#0F1412] placeholder:text-[#74837A] transition-colors focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#008FD5]',
                          errors.phone ? 'border-[#C93B2B]' : 'border-[#DFD5C8]'
                        )}
                      />
                      {errors.phone && (
                        <p className="text-xs font-medium text-[#B92E1F]">
                          {errors.phone}
                        </p>
                      )}
                    </div>

                    <div className="flex flex-col gap-1.5">
                      <label
                        htmlFor="contact-email"
                        className="text-sm font-medium text-[#0F1412]"
                      >
                        E-mail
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
                          'w-full rounded-2xl border bg-[#FCF7F2]/60 px-4 py-3 text-sm text-[#0F1412] placeholder:text-[#74837A] transition-colors focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#008FD5]',
                          errors.email ? 'border-[#C93B2B]' : 'border-[#DFD5C8]'
                        )}
                      />
                      {errors.email && (
                        <p className="text-xs font-medium text-[#B92E1F]">
                          {errors.email}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label
                      htmlFor="contact-service"
                      className="text-sm font-medium text-[#0F1412]"
                    >
                      Solução pretendida
                    </label>
                    <select
                      id="contact-service"
                      value={activeServiceValue}
                      onChange={(e) =>
                        setValues({ ...values, service: e.target.value })
                      }
                      className="w-full rounded-2xl border border-[#DFD5C8] bg-[#FCF7F2]/60 px-4 py-3 text-sm text-[#0F1412] transition-colors focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#008FD5]"
                    >
                      <option value="Autoconsumo Solar 24h">
                        Energia Solar Fotovoltaica &amp; Baterias
                      </option>
                      <option value="Bombas de Calor & Solar Térmico">
                        Aerotermia, Geotermia &amp; Solar Térmico
                      </option>
                      <option value="Ar Condicionado & Ventilação">
                        Climatização &amp; Ar Condicionado
                      </option>
                      <option value="Projeto Empresarial / Industrial">
                        Projeto Empresarial / Microgeração
                      </option>
                      <option value="Manutenção & Assistência">
                        Manutenção &amp; Assistência Técnica
                      </option>
                    </select>
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label
                      htmlFor="contact-message"
                      className="text-sm font-medium text-[#0F1412]"
                    >
                      Detalhes do imóvel ou localidade{' '}
                      <span className="font-normal text-[#65766C]">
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
                      placeholder="Indique a freguesia, tipo de cobertura ou objetivo energético."
                      className="w-full resize-none rounded-2xl border border-[#DFD5C8] bg-[#FCF7F2]/60 px-4 py-3 text-sm text-[#0F1412] placeholder:text-[#74837A] transition-colors focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#008FD5]"
                    />
                  </div>

                  <div className="pt-2">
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
                  </div>

                  <p className="flex items-center justify-center gap-1.5 pt-1 text-center text-xs text-[#65766C]">
                    <MapPin weight="fill" className="h-3.5 w-3.5 text-[#4A5E12]" />
                    <span>
                      Atendimento presencial: {COMPANY.address}, Viseu
                    </span>
                  </p>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
