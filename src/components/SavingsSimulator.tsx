import { useMemo, useState } from 'react';
import { motion } from 'motion/react';
import {
  ArrowRight,
  BatteryCharging,
  Buildings,
  HouseLine,
  Sun,
} from '@phosphor-icons/react';
import { COMPANY } from '../data/solarecocharge';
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
      Math.round((annualKwhOffset / 1420) * 2) / 2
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
      className="flex flex-col justify-center border-y border-[#E6DACB] bg-[#FCF7F2] py-12 sm:py-16 lg:min-h-[88dvh] lg:py-20"
    >
      <div className="mx-auto w-full max-w-[1440px] px-5 sm:px-10 lg:px-12">
        {/*
          Mobile order: Header+Profile -> MarketCard (Poupança Anual) -> Slider -> Compact Battery -> Summary+CTA
          Desktop (lg) 12-col grid: Left (Header+Profile / Slider / Battery) | Right (MarketCard / Summary+CTA)
        */}
        <div className="grid grid-cols-1 gap-3.5 sm:gap-5 lg:grid-cols-12 lg:gap-x-12 lg:gap-y-4">
          {/* 1. Header + Profile Selector */}
          <div className="order-1 lg:order-none lg:col-span-5 lg:col-start-1 lg:row-start-1">
            <Reveal>
              <span className="inline-flex items-center rounded-full bg-[#F57A23] px-3 py-1 text-[10.5px] font-semibold uppercase tracking-[0.14em] text-white sm:text-[11px]">
                Simulador · Solar, Baterias &amp; V.E.
              </span>
              <h2 className="mt-3 text-[1.75rem] font-medium tracking-tight text-[#0F1412] leading-[1.08] sm:text-[2.55rem]">
                Calcule em 10 segundos quanto pode poupar por ano.
              </h2>
            </Reveal>

            <div className="mt-4 flex flex-wrap items-center justify-between gap-2.5 lg:mt-5 lg:block">
              <div className="text-[10.5px] font-semibold uppercase tracking-[0.12em] text-[#5B6B62] sm:text-[11px]">
                1. Tipo de consumo
              </div>
              <div className="inline-flex rounded-full border border-[#E5DDD2] bg-[#F4ECE2] p-1 lg:mt-2">
                {(['Habitação', 'Empresa'] as const).map((item) => {
                  const active = profile === item;
                  const Icon = item === 'Habitação' ? HouseLine : Buildings;
                  return (
                    <button
                      key={item}
                      type="button"
                      onClick={() => handleProfileChange(item)}
                      className={cn(
                        'relative flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-[12.5px] font-medium transition-colors sm:gap-2 sm:px-4 sm:py-2 sm:text-[13px]',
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
                      <Icon weight="fill" className="relative z-10 h-3.5 w-3.5 sm:h-4 sm:w-4" />
                      <span className="relative z-10">{item}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* 2. Poupança Anual MarketCard — RIGHT ABOVE slider on mobile, top-right on desktop */}
          <div className="order-2 lg:order-none lg:col-span-7 lg:col-start-6 lg:row-span-2 lg:row-start-1 lg:self-end">
            <div className="w-full aspect-[499/212] sm:aspect-[499/206] sm:min-h-[270px] lg:min-h-[325px]">
              <MarketCard
                theme="light"
                data={calc.series}
                index={billStep + 1}
                interactive={false}
                format={(v) => `€${Math.round(v).toLocaleString('pt-PT')}`}
                label={`Poupança Anual Estimada · Fatura €${monthlyBill}/mês`}
                deltaOverride={`-${calc.coveragePercent}%`}
                deltaLabel="na fatura anual de eletricidade."
                accent="#F57A23"
                cardColor="#F4ECE2"
                textColor="#0F1412"
                lineColor="#F7401B"
                upColor="#F57A23"
                downColor="#F7401B"
                background="transparent"
                fill={1}
                font='"Host Grotesk Variable", "Inter Variable", system-ui, sans-serif'
              />
            </div>
          </div>

          {/* 3. Monthly Electricity Bill Slider — right beneath Poupança Anual on mobile */}
          <div className="order-3 rounded-[18px] border border-[#E5DDD2] bg-white p-4 shadow-[0_14px_34px_-26px_rgba(15,20,18,0.14)] sm:rounded-[20px] sm:p-5 lg:order-none lg:col-span-5 lg:col-start-1 lg:row-start-2 lg:self-end">
            <div className="flex items-baseline justify-between gap-2">
              <div>
                <label
                  htmlFor="monthly-bill-slider"
                  className="block text-[10.5px] font-semibold uppercase tracking-[0.12em] text-[#5B6B62] sm:text-[11px]"
                >
                  2. Fatura mensal atual
                </label>
                <p className="mt-0.5 hidden text-xs text-[#6B7A71] sm:block">
                  Arraste para o valor médio que paga hoje à comercializadora
                </p>
              </div>
              <span className="shrink-0 font-mono text-2xl font-semibold text-[#0F1412] tabular-nums sm:text-3xl">
                €{monthlyBill}
                <span className="text-xs font-normal text-[#6B7A71]">/mês</span>
              </span>
            </div>

            <div className="relative mt-3.5 flex h-7 items-center sm:mt-4">
              {/* Soft-3D Recessed Groove Track */}
              <div className="pointer-events-none absolute inset-x-0 top-1/2 h-3.5 -translate-y-1/2 overflow-hidden rounded-full border border-[#DDD2C4] bg-[#EAE0D4] shadow-[inset_0_2px_4px_rgba(15,20,18,0.16),inset_0_-1px_0_rgba(255,255,255,0.92),0_1px_0_rgba(255,255,255,0.85)]">
                {/* Beveled #F57A23 Active 3D Fill */}
                <div
                  className="h-full rounded-full bg-[#F57A23] shadow-[inset_0_2px_0_rgba(255,255,255,0.45),inset_0_-2px_0_rgba(15,20,18,0.18)]"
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

            <div className="mt-1.5 flex justify-between font-mono text-[10.5px] text-[#7D8C83] tabular-nums sm:mt-2 sm:text-[11px]">
              <span>€{minBill}/mês</span>
              <span>€{Math.round((minBill + maxBill) / 2)}/mês</span>
              <span>€{maxBill}/mês</span>
            </div>
          </div>

          {/* 4. Simplified, Compact Lithium Battery Toggle */}
          <div className="order-4 lg:order-none lg:col-span-5 lg:col-start-1 lg:row-start-3 lg:self-start">
            <button
              type="button"
              role="switch"
              aria-checked={withBattery}
              onClick={() => setWithBattery((prev) => !prev)}
              className={cn(
                'flex w-full items-center justify-between gap-3 rounded-[16px] border px-3.5 py-3 text-left transition-[background-color,border-color,box-shadow] duration-200 sm:rounded-[18px] sm:px-4 sm:py-3.5',
                withBattery
                  ? 'border-[#0F1412]/14 bg-white shadow-[0_10px_26px_-22px_rgba(15,20,18,0.18)]'
                  : 'border-[#E5DDD2] bg-[#F4ECE2]/75 hover:bg-white'
              )}
            >
              <div className="flex min-w-0 items-center gap-3">
                <span
                  className={cn(
                    'flex h-9 w-9 shrink-0 items-center justify-center rounded-xl transition-colors',
                    withBattery
                      ? 'bg-[#F57A23] text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.4)]'
                      : 'bg-[#E8DFD3] text-[#4C5B53]'
                  )}
                >
                  {withBattery ? (
                    <BatteryCharging weight="fill" className="h-4.5 w-4.5" />
                  ) : (
                    <Sun weight="fill" className="h-4.5 w-4.5" />
                  )}
                </span>

                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-1.5">
                    <span className="text-[12.5px] font-semibold text-[#0F1412] sm:text-[13px]">
                      Bateria de Lítio ({calc.suggestedBatteryKwh} kWh)
                    </span>
                    <span
                      className={cn(
                        'rounded-full px-2 py-0.5 font-mono text-[10px] font-semibold',
                        withBattery
                          ? 'bg-[#F57A23] text-white'
                          : 'bg-[#E8DFD3] text-[#4C5B53]'
                      )}
                    >
                      {withBattery ? 'Dia + Noite' : 'Só Dia'}
                    </span>
                  </div>
                  <p className="mt-0.5 text-[11.5px] leading-snug text-[#5B6B62] sm:text-[12px]">
                    {withBattery
                      ? `Guarda energia solar para a noite (${calc.noBatteryPercent}% → ${calc.withBatteryPercent}% poupança).`
                      : `Ative para armazenar excedente noturno (+${calc.withBatteryPercent - calc.noBatteryPercent}% poupança).`}
                  </p>
                </div>
              </div>

              {/* Tactile Toggle Switch */}
              <span
                aria-hidden="true"
                className={cn(
                  'flex h-6 w-10 shrink-0 items-center rounded-full p-0.5 shadow-[inset_0_1.5px_2px_rgba(15,20,18,0.16)] transition-colors duration-200',
                  withBattery ? 'bg-[#F57A23]' : 'bg-[#D6CDC1]'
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
            </button>
          </div>

          {/* 5. Compact Before/After Breakdown + CTA */}
          <div className="order-5 lg:order-none lg:col-span-7 lg:col-start-6 lg:row-start-3 lg:self-start">
            <div className="grid grid-cols-2 gap-3 rounded-[18px] border border-[#E5DDD2] bg-white p-4 sm:grid-cols-3 sm:divide-x sm:divide-[#EFE7DC] sm:rounded-[20px] sm:p-5">
              {/* Full-width top strip on mobile for instant before->after clarity */}
              <div className="col-span-2 flex items-center justify-between gap-2 border-b border-[#EFE7DC] pb-3 sm:col-span-1 sm:block sm:border-b-0 sm:pr-4 sm:pb-0">
                <div className="text-[10.5px] font-semibold uppercase tracking-[0.1em] text-[#65766C] sm:text-[11px]">
                  Fatura estimada
                </div>
                <div className="flex items-center gap-1.5 font-mono text-[14.5px] font-semibold tabular-nums sm:mt-1.5 sm:gap-2 sm:text-base">
                  <span className="text-[#87948C] line-through">
                    €{monthlyBill}
                  </span>
                  <ArrowRight
                    weight="bold"
                    className="h-3.5 w-3.5 text-[#F7401B]"
                  />
                  <span className="rounded-md bg-[#F57A23] px-2 py-0.5 text-white">
                    ~€{calc.estimatedNewMonthlyBill}/mês
                  </span>
                </div>
              </div>

              <div className="sm:px-4">
                <div className="text-[10.5px] font-semibold uppercase tracking-[0.1em] text-[#65766C] sm:text-[11px]">
                  Sistema sugerido
                </div>
                <div className="mt-1 font-mono text-[14px] font-semibold text-[#0F1412] tabular-nums sm:mt-1.5 sm:text-[15px]">
                  {calc.recommendedKwp.toFixed(1).replace('.', ',')} kWp{' '}
                  <span className="text-[11px] font-normal text-[#5B6B62] sm:text-xs">
                    (~{calc.panelsCount} painéis)
                  </span>
                </div>
                <div className="mt-0.5 text-[11.5px] text-[#65766C] sm:text-xs">
                  {withBattery
                    ? `+ Bateria ${calc.batteryKwh} kWh · Pronto p/ V.E.`
                    : 'Preparado p/ bateria e V.E.'}
                </div>
              </div>

              <div className="border-l border-[#EFE7DC] pl-3 sm:border-l-0 sm:pl-4">
                <div className="text-[10.5px] font-semibold uppercase tracking-[0.1em] text-[#65766C] sm:text-[11px]">
                  Retorno &amp; CO₂
                </div>
                <div className="mt-1 font-mono text-[14px] font-semibold text-[#0F1412] tabular-nums sm:mt-1.5 sm:text-[15px]">
                  ~{calc.paybackYears.toFixed(1).replace('.', ',')} anos
                </div>
                <div className="mt-0.5 text-[11.5px] text-[#65766C] sm:text-xs">
                  {calc.co2Tons.toFixed(1).replace('.', ',')} t CO₂/ano
                </div>
              </div>
            </div>

            <div className="mt-3.5 flex flex-col gap-3 px-0.5 sm:mt-4 sm:flex-row sm:items-center sm:justify-between sm:px-1">
              <p className="text-[11.5px] text-[#65766C] sm:text-xs">
                Valores indicativos para a irradiação de Braga e Minho —
                confirmados em estudo técnico gratuito.
              </p>

              <PrimaryCta
                label={COMPANY.ctaPrimary}
                href="#contacto"
                variant="dark"
                size="md"
                className="w-full sm:w-auto"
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
