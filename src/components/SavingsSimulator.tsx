import { useMemo, useState } from 'react';
import { motion } from 'motion/react';
import {
  ArrowRight,
  BatteryCharging,
  Buildings,
  HouseLine,
  Sun,
} from '@phosphor-icons/react';
import { COMPANY } from '../data/bestsol';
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

const formatEUR = (value: number) =>
  `€${Math.round(value).toLocaleString('pt-PT')}`;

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

    const monthlySavingsForBill = (bill: number) =>
      Math.round(bill * coverageRatio);
    const annualSavingsForBill = (bill: number) =>
      Math.round(bill * 12 * coverageRatio);

    const monthlySeries: number[] = [];
    const annualSeries: number[] = [];
    const leadInBill = Math.max(30, minBill - (maxBill - minBill) / STEPS);
    monthlySeries.push(monthlySavingsForBill(leadInBill));
    annualSeries.push(annualSavingsForBill(leadInBill));
    for (let i = 0; i <= STEPS; i++) {
      const b = minBill + ((maxBill - minBill) * i) / STEPS;
      monthlySeries.push(monthlySavingsForBill(b));
      annualSeries.push(annualSavingsForBill(b));
    }
    const leadOutBill = maxBill + (maxBill - minBill) / STEPS;
    monthlySeries.push(monthlySavingsForBill(leadOutBill));
    annualSeries.push(annualSavingsForBill(leadOutBill));

    const monthlySavings = monthlySavingsForBill(monthlyBill);
    const annualSavings = annualSavingsForBill(monthlyBill);
    const estimatedNewMonthlyBill = Math.max(
      12,
      Math.round(monthlyBill * (1 - coverageRatio))
    );
    const annualKwhOffset = annualSavings / 0.22;
    const recommendedKwp = Math.max(
      2.2,
      Math.round((annualKwhOffset / 1460) * 2) / 2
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
      monthlySavings,
      annualSavings,
      estimatedNewMonthlyBill,
      recommendedKwp,
      panelsCount,
      suggestedBatteryKwh,
      batteryKwh,
      paybackYears,
      co2Tons,
      monthlySeries,
      annualSeries,
    };
  }, [maxBill, minBill, monthlyBill, profile, withBattery]);

  const sliderProgress = (billStep / STEPS) * 100;

  return (
    <section
      id="simulador"
      className="flex flex-col justify-center border-y border-white/[0.07] bg-[#151614] py-12 text-[#F5F2EB] sm:py-16 lg:py-20"
    >
      <div className="mx-auto w-full max-w-[1440px] px-5 sm:px-10 lg:px-12">
        {/* Clean Full-Width Header Row */}
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <Reveal className="max-w-2xl">
            <h2 className="text-[1.75rem] font-medium tracking-tight text-[#F5F2EB] leading-[1.08] sm:text-[2.55rem]">
              Calcule em 10 segundos quanto pode poupar.
            </h2>
          </Reveal>

          <div className="flex flex-wrap items-center justify-between gap-2.5 sm:flex-col sm:items-end sm:gap-1.5">
            <div className="text-[10.5px] font-semibold uppercase tracking-[0.12em] text-[#9EA39B] sm:text-[11px]">
              1. Tipo de consumo
            </div>
            <div className="inline-flex rounded-full border border-white/10 bg-[#1E201D] p-1">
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
                        ? 'text-[#111311]'
                        : 'text-[#A6ABA3] hover:text-[#F5F2EB]'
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
                        className="absolute inset-0 rounded-full bg-[#F2CE00] shadow-[inset_0_1px_0_rgba(255,255,255,0.55),0_4px_12px_-3px_rgba(242,206,0,0.35)]"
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

        {/* Balanced 2-Column Dark Graphite Dashboard */}
        <div className="mt-6 grid grid-cols-1 gap-4 sm:mt-8 lg:grid-cols-12 lg:items-stretch lg:gap-6">
          {/* Right Column on Desktop / Top on Mobile: Dark Mode Glowing Yellow MarketCards */}
          <div className="order-1 flex flex-col justify-between gap-3.5 sm:gap-4 lg:order-2 lg:col-span-6">
            <div className="w-full aspect-[499/206]">
              <MarketCard
                theme="dark"
                data={calc.monthlySeries}
                index={billStep + 1}
                interactive={false}
                format={(v) => formatEUR(v)}
                label={`Poupança Mensal Estimada · Fatura ${formatEUR(monthlyBill)}/mês`}
                prefixLabel="poupança de"
                deltaOverride={`-${calc.coveragePercent}%`}
                deltaLabel="por mês na fatura elétrica."
                accent="#F2CE00"
                cardColor="#1D1F1C"
                textColor="#F5F2EB"
                lineColor="#F2CE00"
                upColor="#F2CE00"
                downColor="#E0B600"
                background="transparent"
                fill={1}
                font='"Host Grotesk Variable", "Inter Variable", system-ui, sans-serif'
              />
            </div>

            <div className="w-full aspect-[499/206]">
              <MarketCard
                theme="dark"
                data={calc.annualSeries}
                index={billStep + 1}
                interactive={false}
                format={(v) => formatEUR(v)}
                label="Poupança Anual Estimada · 12 meses"
                prefixLabel="poupança de"
                deltaOverride={`-${calc.coveragePercent}%`}
                deltaLabel="acumulados em 1 ano."
                accent="#E5BE00"
                cardColor="#1D1F1C"
                textColor="#F5F2EB"
                lineColor="#FFE15A"
                upColor="#F2CE00"
                downColor="#E0B600"
                background="transparent"
                fill={1}
                font='"Host Grotesk Variable", "Inter Variable", system-ui, sans-serif'
              />
            </div>
          </div>

          {/* Left Column on Desktop / Below Cards on Mobile: Elevated Dark Controls + Summary + CTA */}
          <div className="order-2 flex flex-col justify-between gap-3.5 sm:gap-4 lg:order-1 lg:col-span-6">
            {/* Monthly Electricity Bill Slider */}
            <div className="rounded-[20px] border border-white/[0.09] bg-[#1D1F1C] p-4 shadow-[0_18px_40px_-28px_rgba(0,0,0,0.65)] sm:p-6">
              <div className="flex items-baseline justify-between gap-2">
                <div>
                  <label
                    htmlFor="monthly-bill-slider"
                    className="block text-[10.5px] font-semibold uppercase tracking-[0.12em] text-[#A4A9A1] sm:text-[11px]"
                  >
                    2. Fatura mensal atual
                  </label>
                  <p className="mt-0.5 hidden text-xs text-[#8D928A] sm:block">
                    Arraste para o valor médio que paga hoje à comercializadora
                  </p>
                </div>
                <span className="shrink-0 font-mono text-2xl font-semibold text-[#F5F2EB] tabular-nums sm:text-3xl">
                  {formatEUR(monthlyBill)}
                  <span className="text-xs font-normal text-[#9EA39B]">/mês</span>
                </span>
              </div>

              <div className="relative mt-4 flex h-7 items-center sm:mt-5">
                <div className="pointer-events-none absolute inset-x-0 top-1/2 h-3.5 -translate-y-1/2 overflow-hidden rounded-full border border-white/[0.09] bg-[#121311] shadow-[inset_0_2px_4px_rgba(0,0,0,0.65)]">
                  <div
                    className="h-full rounded-full bg-[#F2CE00] shadow-[inset_0_1.5px_0_rgba(255,255,255,0.55),0_0_14px_rgba(242,206,0,0.35)]"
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

              <div className="mt-2 flex justify-between font-mono text-[10.5px] text-[#8D928A] tabular-nums sm:text-[11px]">
                <span>{formatEUR(minBill)}/mês</span>
                <span>{formatEUR(Math.round((minBill + maxBill) / 2))}/mês</span>
                <span>{formatEUR(maxBill)}/mês</span>
              </div>
            </div>

            {/* Lithium Battery Toggle */}
            <button
              type="button"
              role="switch"
              aria-checked={withBattery}
              onClick={() => setWithBattery((prev) => !prev)}
              className={cn(
                'flex w-full items-center justify-between gap-3 rounded-[18px] border px-4 py-3.5 text-left transition-[background-color,border-color,box-shadow] duration-200 sm:px-5 sm:py-4',
                withBattery
                  ? 'border-[#F2CE00]/35 bg-[#1F211E] shadow-[0_14px_30px_-22px_rgba(0,0,0,0.65)]'
                  : 'border-white/[0.08] bg-[#1A1C19] hover:bg-[#1F211E]'
              )}
            >
              <div className="flex min-w-0 items-center gap-3">
                <span
                  className={cn(
                    'flex h-10 w-10 shrink-0 items-center justify-center rounded-xl transition-colors',
                    withBattery
                      ? 'bg-[#F2CE00] text-[#111311] shadow-[inset_0_1px_0_rgba(255,255,255,0.6)]'
                      : 'bg-white/[0.08] text-[#B4B9B1]'
                  )}
                >
                  {withBattery ? (
                    <BatteryCharging weight="fill" className="h-5 w-5" />
                  ) : (
                    <Sun weight="fill" className="h-5 w-5" />
                  )}
                </span>

                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-1.5">
                    <span className="text-[13px] font-semibold text-[#F5F2EB] sm:text-[13.5px]">
                      Bateria de Lítio ({calc.suggestedBatteryKwh} kWh)
                    </span>
                    <span
                      className={cn(
                        'rounded-full px-2 py-0.5 font-mono text-[10px] font-semibold',
                        withBattery
                          ? 'bg-[#F2CE00] text-[#111311]'
                          : 'bg-white/[0.09] text-[#B4B9B1]'
                      )}
                    >
                      {withBattery ? 'Dia + Noite' : 'Só Dia'}
                    </span>
                  </div>
                  <p className="mt-0.5 text-[11.5px] leading-snug text-[#9EA39B] sm:text-[12.5px]">
                    {withBattery
                      ? `Guarda energia solar para a noite (${calc.noBatteryPercent}% → ${calc.withBatteryPercent}% poupança).`
                      : `Ative para armazenar excedente noturno (+${calc.withBatteryPercent - calc.noBatteryPercent}% poupança).`}
                  </p>
                </div>
              </div>

              <span
                aria-hidden="true"
                className={cn(
                  'flex h-6 w-10 shrink-0 items-center rounded-full p-0.5 shadow-[inset_0_1.5px_2px_rgba(0,0,0,0.45)] transition-colors duration-200',
                  withBattery ? 'bg-[#F2CE00]' : 'bg-white/15'
                )}
              >
                <motion.span
                  layout
                  transition={{ type: 'spring', stiffness: 500, damping: 32 }}
                  className={cn(
                    'h-5 w-5 rounded-full bg-[#111311]',
                    withBattery ? 'ml-auto' : 'ml-0'
                  )}
                />
              </span>
            </button>

            {/* Compact Before/After Breakdown */}
            <div className="grid grid-cols-2 gap-3 rounded-[20px] border border-white/[0.09] bg-[#1D1F1C] p-4 sm:grid-cols-3 sm:divide-x sm:divide-white/[0.08] sm:p-5">
              <div className="col-span-2 flex items-center justify-between gap-2 border-b border-white/[0.08] pb-3 sm:col-span-1 sm:block sm:border-b-0 sm:pr-4 sm:pb-0">
                <div className="text-[10.5px] font-semibold uppercase tracking-[0.1em] text-[#9EA39B] sm:text-[11px]">
                  Fatura estimada
                </div>
                <div className="flex items-center gap-1.5 font-mono text-[14px] font-semibold tabular-nums sm:mt-1.5 sm:gap-2 sm:text-[15px]">
                  <span className="text-[#7D827A] line-through">
                    {formatEUR(monthlyBill)}
                  </span>
                  <ArrowRight
                    weight="bold"
                    className="h-3.5 w-3.5 text-[#F2CE00]"
                  />
                  <span className="rounded-md bg-[#F2CE00] px-2 py-0.5 text-[#111311]">
                    ~{formatEUR(calc.estimatedNewMonthlyBill)}/mês
                  </span>
                </div>
              </div>

              <div className="sm:px-4">
                <div className="text-[10.5px] font-semibold uppercase tracking-[0.1em] text-[#9EA39B] sm:text-[11px]">
                  Sistema sugerido
                </div>
                <div className="mt-1 font-mono text-[14px] font-semibold text-[#F5F2EB] tabular-nums sm:mt-1.5 sm:text-[15px]">
                  {calc.recommendedKwp.toFixed(1).replace('.', ',')} kWp{' '}
                  <span className="text-[11px] font-normal text-[#9EA39B] sm:text-xs">
                    (~{calc.panelsCount} painéis)
                  </span>
                </div>
                <div className="mt-0.5 text-[11.5px] text-[#8D928A] sm:text-xs">
                  {withBattery
                    ? `+ Bateria ${calc.batteryKwh} kWh`
                    : 'Preparado p/ bateria'}
                </div>
              </div>

              <div className="border-l border-white/[0.08] pl-3 sm:border-l-0 sm:pl-4">
                <div className="text-[10.5px] font-semibold uppercase tracking-[0.1em] text-[#9EA39B] sm:text-[11px]">
                  Retorno &amp; CO₂
                </div>
                <div className="mt-1 font-mono text-[14px] font-semibold text-[#F5F2EB] tabular-nums sm:mt-1.5 sm:text-[15px]">
                  ~{calc.paybackYears.toFixed(1).replace('.', ',')} anos
                </div>
                <div className="mt-0.5 text-[11.5px] text-[#8D928A] sm:text-xs">
                  {calc.co2Tons.toFixed(1).replace('.', ',')} t CO₂/ano
                </div>
              </div>
            </div>

            {/* Disclaimer + Bright Solar CTA */}
            <div className="flex flex-col gap-3 px-0.5 sm:flex-row sm:items-center sm:justify-between sm:px-1">
              <p className="text-[11.5px] text-[#9EA39B] sm:max-w-[34ch] sm:text-xs">
                Valores indicativos para Portugal Continental — confirmados em
                estudo técnico gratuito.
              </p>

              <PrimaryCta
                label={COMPANY.ctaPrimary}
                href="#contacto"
                variant="solar"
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
