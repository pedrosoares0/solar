import { useMemo, useState } from 'react';
import { motion } from 'motion/react';
import {
  ArrowRight,
  BatteryCharging,
  Buildings,
  HouseLine,
  Sun,
} from '@phosphor-icons/react';
import { COMPANY } from '../data/geosolar';
import { PrimaryCta, Reveal } from './ui/Primitives';
import MarketCard from './ui/MarketCard';
import { cn } from '../lib/cn';

export interface SimulationSummary {
  profile: 'Habitação' | 'Empresa';
  monthlyBill: number;
  withBattery: boolean;
  recommendedKwp: number;
  annualSavings: number;
}

interface SavingsSimulatorProps {
  onApplySimulation: (summary: SimulationSummary) => void;
}

const STEPS = 12;

export function SavingsSimulator({ onApplySimulation }: SavingsSimulatorProps) {
  const [profile, setProfile] = useState<'Habitação' | 'Empresa'>('Habitação');
  const [billStep, setBillStep] = useState<number>(4);
  const [withBattery, setWithBattery] = useState<boolean>(true);

  const minBill = profile === 'Habitação' ? 60 : 250;
  const maxBill = profile === 'Habitação' ? 420 : 2050;

  const monthlyBill = useMemo(() => {
    const raw = minBill + ((maxBill - minBill) * billStep) / STEPS;
    return Math.round(raw / 5) * 5;
  }, [billStep, minBill, maxBill]);

  const handleProfileChange = (next: 'Habitação' | 'Empresa') => {
    setProfile(next);
    setBillStep(4);
  };

  const calc = useMemo(() => {
    const noBatteryRatio = profile === 'Habitação' ? 0.48 : 0.56;
    const withBatteryRatio = profile === 'Habitação' ? 0.74 : 0.72;
    const coverageRatio = withBattery ? withBatteryRatio : noBatteryRatio;

    const savingsForBill = (bill: number) =>
      Math.round(bill * 12 * coverageRatio);

    const series: number[] = [];
    const leadInBill = Math.max(30, minBill - (maxBill - minBill) / STEPS);
    series.push(savingsForBill(leadInBill));
    for (let i = 0; i <= STEPS; i++) {
      const b = minBill + ((maxBill - minBill) * i) / STEPS;
      series.push(savingsForBill(b));
    }
    const leadOutBill = maxBill + (maxBill - minBill) / STEPS;
    series.push(savingsForBill(leadOutBill));

    const annualSavings = savingsForBill(monthlyBill);
    const estimatedNewMonthlyBill = Math.max(
      12,
      Math.round(monthlyBill * (1 - coverageRatio))
    );
    const annualKwhOffset = annualSavings / 0.22;
    const recommendedKwp = Math.max(
      2.2,
      Math.round((annualKwhOffset / 1480) * 2) / 2
    );
    const panelsCount = Math.max(4, Math.ceil((recommendedKwp * 1000) / 550));
    const suggestedBatteryKwh =
      profile === 'Habitação'
        ? recommendedKwp > 5
          ? 10
          : 5
        : Math.round(recommendedKwp * 1.2);
    const batteryKwh = withBattery ? suggestedBatteryKwh : 0;

    const estimatedCost =
      recommendedKwp * (profile === 'Habitação' ? 1150 : 920) +
      batteryKwh * 480;
    const paybackYears = Math.max(
      2.8,
      Math.min(7.5, Math.round((estimatedCost / annualSavings) * 10) / 10)
    );
    const co2Tons = Math.round((annualKwhOffset * 0.26) / 100) / 10;

    return {
      coveragePercent: Math.round(coverageRatio * 100),
      noBatteryPercent: Math.round(noBatteryRatio * 100),
      withBatteryPercent: Math.round(withBatteryRatio * 100),
      annualSavings,
      estimatedNewMonthlyBill,
      recommendedKwp,
      panelsCount,
      suggestedBatteryKwh,
      batteryKwh,
      paybackYears,
      co2Tons,
      series,
    };
  }, [maxBill, minBill, monthlyBill, profile, withBattery]);

  const sliderProgress = (billStep / STEPS) * 100;

  return (
    <section
      id="simulador"
      className="flex min-h-[90dvh] flex-col justify-center border-y border-[#E6DACB] bg-[#FCF7F2] py-14 sm:py-16 lg:py-20"
    >
      <div className="mx-auto w-full max-w-[1440px] px-6 sm:px-10 lg:px-12">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Guided Controls (5 cols — clear 3-step flow anyone understands instantly) */}
          <div className="lg:col-span-5">
            <Reveal>
              <span className="inline-flex items-center rounded-full bg-[#D9F056] px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#0F1412]">
                Simulador · Viseu
              </span>
              <h2 className="mt-3.5 text-3xl font-medium tracking-tight text-[#0F1412] sm:text-[2.6rem] leading-[1.06]">
                Calcule em 10 segundos quanto pode poupar por ano.
              </h2>
            </Reveal>

            {/* Step 1: Property Profile */}
            <div className="mt-6">
              <div className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#5B6B62]">
                1. Tipo de consumo
              </div>
              <div className="mt-2 inline-flex rounded-full border border-[#E5DDD2] bg-[#F4ECE2] p-1">
                {(['Habitação', 'Empresa'] as const).map((item) => {
                  const active = profile === item;
                  const Icon = item === 'Habitação' ? HouseLine : Buildings;
                  return (
                    <button
                      key={item}
                      type="button"
                      onClick={() => handleProfileChange(item)}
                      className={cn(
                        'relative flex items-center gap-2 rounded-full px-4 py-2 text-[13px] font-medium transition-colors',
                        active
                          ? 'text-[#0F1412]'
                          : 'text-[#5A6A61] hover:text-[#0F1412]'
                      )}
                    >
                      {active && (
                        <motion.span
                          layoutId="sim-profile-pill"
                          transition={{
                            type: 'spring',
                            duration: 0.45,
                            bounce: 0.16,
                          }}
                          className="absolute inset-0 rounded-full bg-white shadow-[inset_0_1px_0_rgba(255,255,255,1),0_3px_10px_-3px_rgba(15,20,18,0.14)]"
                        />
                      )}
                      <Icon weight="fill" className="relative z-10 h-4 w-4" />
                      <span className="relative z-10">{item}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Step 2: Monthly Electricity Bill Slider */}
            <div className="mt-5 rounded-[20px] border border-[#E5DDD2] bg-white p-5 shadow-[0_14px_34px_-26px_rgba(15,20,18,0.14)]">
              <div className="flex items-baseline justify-between gap-2">
                <div>
                  <label
                    htmlFor="monthly-bill-slider"
                    className="block text-[11px] font-semibold uppercase tracking-[0.12em] text-[#5B6B62]"
                  >
                    2. Fatura mensal atual
                  </label>
                  <p className="mt-0.5 text-xs text-[#6B7A71]">
                    Arraste para o valor médio que paga hoje à comercializadora
                  </p>
                </div>
                <span className="shrink-0 font-mono text-2xl font-semibold text-[#0F1412] tabular-nums sm:text-3xl">
                  €{monthlyBill}
                  <span className="text-xs font-normal text-[#6B7A71]">
                    /mês
                  </span>
                </span>
              </div>

              <div className="relative mt-5 flex h-7 items-center">
                {/* Soft-3D Recessed Groove Track */}
                <div className="pointer-events-none absolute inset-x-0 top-1/2 h-3.5 -translate-y-1/2 overflow-hidden rounded-full border border-[#DDD2C4] bg-[#EAE0D4] shadow-[inset_0_2px_4px_rgba(15,20,18,0.16),inset_0_-1px_0_rgba(255,255,255,0.92),0_1px_0_rgba(255,255,255,0.85)]">
                  {/* Beveled #D9F056 Active 3D Fill */}
                  <div
                    className="h-full rounded-full bg-[#D9F056] shadow-[inset_0_2px_0_rgba(255,255,255,0.72),inset_0_-2px_0_rgba(15,20,18,0.16)]"
                    style={{ width: `${sliderProgress}%` }}
                  />
                </div>
                <input
                  id="monthly-bill-slider"
                  type="range"
                  min={0}
                  max={STEPS}
                  step={1}
                  value={billStep}
                  onChange={(e) => setBillStep(Number(e.target.value))}
                  className="solar-slider relative z-10 w-full"
                />
              </div>

              <div className="mt-2 flex justify-between font-mono text-[11px] text-[#7D8C83] tabular-nums">
                <span>€{minBill}/mês</span>
                <span>€{Math.round((minBill + maxBill) / 2)}/mês</span>
                <span>€{maxBill}/mês</span>
              </div>
            </div>

            {/* Step 3: Clear, Self-Explanatory Lithium Battery Card */}
            <button
              type="button"
              role="switch"
              aria-checked={withBattery}
              onClick={() => setWithBattery((prev) => !prev)}
              className={cn(
                'mt-4 w-full rounded-[20px] border p-4.5 text-left transition-[background-color,border-color,box-shadow] duration-200',
                withBattery
                  ? 'border-[#0F1412]/16 bg-white shadow-[0_14px_34px_-24px_rgba(15,20,18,0.16)]'
                  : 'border-[#E5DDD2] bg-[#F4ECE2]/70 hover:bg-white'
              )}
            >
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-start gap-3.5">
                  <span
                    className={cn(
                      'mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl transition-colors',
                      withBattery
                        ? 'bg-[#D9F056] text-[#0F1412] shadow-[inset_0_1.5px_0_rgba(255,255,255,0.72),inset_0_-1.5px_0_rgba(15,20,18,0.14)]'
                        : 'bg-[#E8DFD3] text-[#4C5B53]'
                    )}
                  >
                    {withBattery ? (
                      <BatteryCharging weight="fill" className="h-5 w-5" />
                    ) : (
                      <Sun weight="fill" className="h-5 w-5" />
                    )}
                  </span>

                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#5B6B62]">
                        3. Bateria de Lítio ({calc.suggestedBatteryKwh} kWh)
                      </span>
                      <span
                        className={cn(
                          'rounded-full px-2 py-0.5 font-mono text-[10.5px] font-semibold',
                          withBattery
                            ? 'bg-[#D9F056] text-[#0F1412]'
                            : 'bg-[#E8DFD3] text-[#4C5B53]'
                        )}
                      >
                        {withBattery ? 'Dia + Noite' : 'Apenas Dia'}
                      </span>
                    </div>

                    <p className="mt-1.5 text-[13px] leading-relaxed text-[#3F4E46]">
                      {withBattery
                        ? `Armazena a energia solar que sobra durante o dia para alimentar a casa à noite — aumenta a poupança de ${calc.noBatteryPercent}% para ${calc.withBatteryPercent}%.`
                        : `Sem bateria aproveita energia solar apenas nas horas de sol (~${calc.noBatteryPercent}%). Ative para guardar o excedente e poupar também à noite (${calc.withBatteryPercent}%).`}
                    </p>
                  </div>
                </div>

                {/* Tactile Toggle Switch */}
                <span
                  aria-hidden="true"
                  className={cn(
                    'mt-1 flex h-6 w-11 shrink-0 items-center rounded-full p-0.5 transition-colors duration-200 shadow-[inset_0_1.5px_2px_rgba(15,20,18,0.16)]',
                    withBattery ? 'bg-[#D9F056]' : 'bg-[#D6CDC1]'
                  )}
                >
                  <motion.span
                    layout
                    transition={{ type: 'spring', stiffness: 500, damping: 32 }}
                    className={cn(
                      'h-5 w-5 rounded-full bg-[#0F1412]',
                      withBattery ? 'ml-auto' : 'ml-0'
                    )}
                  />
                </span>
              </div>
            </button>
          </div>

          {/* Right Beige (#F4ECE2) & #9DF241 Green MarketCard + Intuitive Before/After Summary (7 cols) */}
          <div className="lg:col-span-7">
            <div className="w-full aspect-[499/206] min-h-[250px] sm:min-h-[325px]">
              <MarketCard
                theme="light"
                data={calc.series}
                index={billStep + 1}
                interactive={false}
                format={(v) => `€${Math.round(v).toLocaleString('pt-PT')}`}
                label={`Poupança Anual Estimada · Fatura €${monthlyBill}/mês`}
                deltaOverride={`-${calc.coveragePercent}%`}
                deltaLabel="na fatura anual de eletricidade."
                accent="#9DF241"
                cardColor="#F4ECE2"
                textColor="#0F1412"
                lineColor="#23390B"
                upColor="#9DF241"
                downColor="#FF7A00"
                background="transparent"
                fill={1}
                font='"Host Grotesk Variable", "Inter Variable", system-ui, sans-serif'
              />
            </div>

            {/* Crystal-Clear Before/After & System Breakdown Bar */}
            <div className="mt-4 grid grid-cols-1 gap-3 rounded-[20px] border border-[#E5DDD2] bg-white p-4 sm:grid-cols-3 sm:divide-x sm:divide-[#EFE7DC] sm:p-5">
              <div className="sm:pr-4">
                <div className="text-[11px] font-semibold uppercase tracking-[0.1em] text-[#65766C]">
                  Fatura mensal estimada
                </div>
                <div className="mt-1.5 flex items-center gap-2 font-mono text-base font-semibold tabular-nums">
                  <span className="text-[#87948C] line-through">
                    €{monthlyBill}
                  </span>
                  <ArrowRight weight="bold" className="h-3.5 w-3.5 text-[#3B5E0E]" />
                  <span className="rounded-md bg-[#D9F056] px-2 py-0.5 text-[#0F1412]">
                    ~€{calc.estimatedNewMonthlyBill}/mês
                  </span>
                </div>
              </div>

              <div className="border-t border-[#EFE7DC] pt-3 sm:border-t-0 sm:px-4 sm:pt-0">
                <div className="text-[11px] font-semibold uppercase tracking-[0.1em] text-[#65766C]">
                  Sistema sugerido
                </div>
                <div className="mt-1.5 font-mono text-[15px] font-semibold text-[#0F1412] tabular-nums">
                  {calc.recommendedKwp.toFixed(1).replace('.', ',')} kWp{' '}
                  <span className="text-xs font-normal text-[#5B6B62]">
                    (~{calc.panelsCount} painéis)
                  </span>
                </div>
                <div className="mt-0.5 text-xs text-[#65766C]">
                  {withBattery
                    ? `+ Bateria ${calc.batteryKwh} kWh incluída`
                    : 'Inversor preparado para bateria futura'}
                </div>
              </div>

              <div className="border-t border-[#EFE7DC] pt-3 sm:border-t-0 sm:pl-4 sm:pt-0">
                <div className="text-[11px] font-semibold uppercase tracking-[0.1em] text-[#65766C]">
                  Retorno &amp; Impacto
                </div>
                <div className="mt-1.5 font-mono text-[15px] font-semibold text-[#0F1412] tabular-nums">
                  ~{calc.paybackYears.toFixed(1).replace('.', ',')} anos
                </div>
                <div className="mt-0.5 text-xs text-[#65766C]">
                  {calc.co2Tons.toFixed(1).replace('.', ',')} t CO₂ evitadas/ano
                </div>
              </div>
            </div>

            <div className="mt-4 flex flex-col gap-3 px-1 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-xs text-[#65766C]">
                Valores indicativos para a irradiação de Viseu — confirmados em
                auditoria técnica gratuita.
              </p>

              <PrimaryCta
                label={COMPANY.ctaPrimary}
                href="#contacto"
                variant="dark"
                size="md"
                onClick={() =>
                  onApplySimulation({
                    profile,
                    monthlyBill,
                    withBattery,
                    recommendedKwp: calc.recommendedKwp,
                    annualSavings: calc.annualSavings,
                  })
                }
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
