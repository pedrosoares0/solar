import { useMemo, useState } from 'react';
import { motion } from 'motion/react';
import {
  ArrowRight,
  BatteryCharging,
  Buildings,
  HouseLine,
  Sun,
} from '@phosphor-icons/react';
import { COMPANY } from '../data/sunnyclouds';
import { PrimaryCta, Reveal } from './ui/Primitives';
import MarketCard from './ui/MarketCard';
import { cn } from '../lib/cn';

export interface SimulationSummary {
  profile: 'Moradia' | 'Empresa';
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
  `${Math.round(value).toLocaleString('pt-PT')} €`;

export function SavingsSimulator({ onApplySimulation }: SavingsSimulatorProps) {
  const [profile, setProfile] = useState<'Moradia' | 'Empresa'>('Moradia');
  const [billStep, setBillStep] = useState<number>(4);
  const [withBattery, setWithBattery] = useState<boolean>(false);

  const minBill = profile === 'Moradia' ? 70 : 350;
  const maxBill = profile === 'Moradia' ? 450 : 3500;

  const monthlyBill = useMemo(() => {
    const raw = minBill + ((maxBill - minBill) * billStep) / STEPS;
    const roundUnit = profile === 'Moradia' ? 10 : 50;
    return Math.round(raw / roundUnit) * roundUnit;
  }, [billStep, minBill, maxBill, profile]);

  const handleProfileChange = (next: 'Moradia' | 'Empresa') => {
    setProfile(next);
    setBillStep(4);
  };

  const calc = useMemo(() => {
    const noBatteryRatio = profile === 'Moradia' ? 0.65 : 0.72;
    const withBatteryRatio = profile === 'Moradia' ? 0.88 : 0.86;
    const coverageRatio = withBattery ? withBatteryRatio : noBatteryRatio;

    const monthlySavingsForBill = (bill: number) =>
      Math.round(bill * coverageRatio);
    const annualSavingsForBill = (bill: number) =>
      Math.round(bill * 12 * coverageRatio);

    const monthlySeries: number[] = [];
    const annualSeries: number[] = [];
    const leadInBill = Math.max(40, minBill - (maxBill - minBill) / STEPS);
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
      profile === 'Moradia' ? 18 : 65,
      Math.round(monthlyBill * (1 - coverageRatio))
    );
    // Tarifa média em Portugal (~0,22 €/kWh) e rendimento solar em Almada / Setúbal (~1.650 kWh/kWp/ano)
    const annualKwhOffset = annualSavings / 0.22;
    const recommendedKwp = Math.max(
      2.0,
      Math.round((annualKwhOffset / 1650) * 2) / 2
    );
    const panelsCount = Math.max(4, Math.ceil((recommendedKwp * 1000) / 550));
    const suggestedBatteryKwh =
      profile === 'Moradia'
        ? recommendedKwp > 5
          ? 10
          : 5
        : Math.max(10, Math.round(recommendedKwp * 0.75));
    const batteryKwh = withBattery ? suggestedBatteryKwh : 0;

    const estimatedCost =
      recommendedKwp * (profile === 'Moradia' ? 1250 : 980) +
      batteryKwh * 480;
    const paybackYears = Math.max(
      2.8,
      Math.min(6.5, Math.round((estimatedCost / annualSavings) * 10) / 10)
    );
    const co2Tons = Math.round((annualKwhOffset * 0.16) / 100) / 10;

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
      className="navy-grid-bg flex flex-col justify-center bg-[#0A1628] py-12 text-white sm:py-16 lg:py-20"
    >
      <div className="mx-auto w-full max-w-[1440px] px-5 sm:px-10 lg:px-12">
        {/* Clean Full-Width Header Row: Headline left, Profile selector right */}
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <Reveal className="max-w-2xl">
            <h2 className="text-[1.75rem] font-bold tracking-tight text-white leading-[1.06] sm:text-[2.6rem]">
              Calcule em 10 segundos quanto pode{' '}
              <span className="text-[#F2B705]">poupar.</span>
            </h2>
          </Reveal>

          <div className="flex flex-wrap items-center justify-between gap-2.5 sm:flex-col sm:items-end sm:gap-1.5">
            <div className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.14em] text-[#94A6BF] sm:text-[11px]">
              1. Tipo de imóvel
            </div>
            <div className="inline-flex rounded-[12px] border border-white/12 bg-[#11223B] p-1">
              {(['Moradia', 'Empresa'] as const).map((item) => {
                const active = profile === item;
                const Icon = item === 'Moradia' ? HouseLine : Buildings;
                return (
                  <button
                    key={item}
                    type="button"
                    onClick={() => handleProfileChange(item)}
                    className={cn(
                      'relative flex items-center gap-1.5 rounded-[9px] px-3.5 py-1.5 text-[12.5px] font-semibold transition-colors sm:gap-2 sm:px-4 sm:py-2 sm:text-[13px]',
                      active
                        ? 'text-[#0A1628]'
                        : 'text-[#B6C4D8] hover:text-white'
                    )}
                  >
                    {active && (
                      <motion.span
                        layoutId="sim-profile-tab"
                        transition={{
                          type: 'spring',
                          duration: 0.45,
                          bounce: 0.14,
                        }}
                        className="absolute inset-0 rounded-[9px] bg-[#F2B705]"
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

        {/* Balanced 2-Column Dashboard */}
        <div className="mt-6 grid grid-cols-1 gap-4 sm:mt-8 lg:grid-cols-12 lg:items-stretch lg:gap-6">
          {/* Right Column on Desktop / Top on Mobile: Poupança Mensal stacked over Poupança Anual */}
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
                accent="#F2B705"
                cardColor="#11223B"
                textColor="#FFFFFF"
                lineColor="#F2B705"
                upColor="#F2B705"
                downColor="#D9A100"
                background="transparent"
                fill={1}
                font='"Space Grotesk", "Inter Variable", system-ui, sans-serif'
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
                deltaLabel="acumulados num ano."
                accent="#D9A100"
                cardColor="#11223B"
                textColor="#FFFFFF"
                lineColor="#F2B705"
                upColor="#F2B705"
                downColor="#D9A100"
                background="transparent"
                fill={1}
                font='"Space Grotesk", "Inter Variable", system-ui, sans-serif'
              />
            </div>
          </div>

          {/* Left Column on Desktop / Below Cards on Mobile: Controls + Summary + CTA */}
          <div className="order-2 flex flex-col justify-between gap-3.5 sm:gap-4 lg:order-1 lg:col-span-6">
            {/* Monthly Electricity Bill Slider */}
            <div className="rounded-[20px] border border-white/10 bg-[#11223B] p-4 sm:p-6">
              <div className="flex items-baseline justify-between gap-2">
                <div>
                  <label
                    htmlFor="monthly-bill-slider"
                    className="block font-mono text-[10.5px] font-semibold uppercase tracking-[0.14em] text-[#94A6BF] sm:text-[11px]"
                  >
                    2. Valor médio da fatura elétrica
                  </label>
                  <p className="mt-0.5 hidden text-xs text-[#94A6BF] sm:block">
                    Deslize para o valor médio que paga mensalmente ao seu comercializador
                  </p>
                </div>
                <span className="shrink-0 font-mono text-2xl font-bold text-[#F2B705] tabular-nums sm:text-3xl">
                  {formatEUR(monthlyBill)}
                  <span className="text-xs font-normal text-[#94A6BF]">/mês</span>
                </span>
              </div>

              <div className="relative mt-4 flex h-7 items-center sm:mt-5">
                {/* Recessed Deep Navy Track */}
                <div className="pointer-events-none absolute inset-x-0 top-1/2 h-3.5 -translate-y-1/2 overflow-hidden rounded-full border border-white/10 bg-[#0A1628]">
                  {/* Crisp Solid Gold Active Fill */}
                  <div
                    className="h-full rounded-full bg-[#F2B705]"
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

              <div className="mt-2 flex justify-between font-mono text-[10.5px] text-[#94A6BF] tabular-nums sm:text-[11px]">
                <span>{formatEUR(minBill)}/mês</span>
                <span>{formatEUR(Math.round((minBill + maxBill) / 2))}/mês</span>
                <span>{formatEUR(maxBill)}/mês</span>
              </div>
            </div>

            {/* Optional Hybrid Battery Toggle */}
            <button
              type="button"
              role="switch"
              aria-checked={withBattery}
              onClick={() => setWithBattery((prev) => !prev)}
              className={cn(
                'flex w-full items-center justify-between gap-3 rounded-[18px] border px-4 py-3.5 text-left transition-[background-color,border-color] duration-200 sm:px-5 sm:py-4',
                withBattery
                  ? 'border-[#F2B705] bg-[#142947]'
                  : 'border-white/10 bg-[#11223B] hover:border-white/25'
              )}
            >
              <div className="flex min-w-0 items-center gap-3">
                <span
                  className={cn(
                    'flex h-10 w-10 shrink-0 items-center justify-center rounded-xl transition-colors',
                    withBattery
                      ? 'bg-[#F2B705] text-[#0A1628]'
                      : 'bg-white/[0.08] text-white'
                  )}
                >
                  {withBattery ? (
                    <BatteryCharging weight="fill" className="h-5 w-5" />
                  ) : (
                    <Sun weight="fill" className="h-5 w-5" />
                  )}
                </span>

                <div className="min-w-0">
                  <div className="text-[13px] font-semibold text-white sm:text-[13.5px]">
                    Incluir Bateria Híbrida ({calc.suggestedBatteryKwh} kWh)
                  </div>
                  <p className="mt-0.5 text-[11.5px] leading-snug text-[#94A6BF] sm:text-[12.5px]">
                    {withBattery
                      ? `Armazena o excedente diurno para consumo noturno e eleva a poupança até ${calc.withBatteryPercent}%.`
                      : `Ative para armazenar energia solar para a noite (${calc.noBatteryPercent}% → ${calc.withBatteryPercent}%).`}
                  </p>
                </div>
              </div>

              <span
                aria-hidden="true"
                className={cn(
                  'flex h-6 w-10 shrink-0 items-center rounded-full p-0.5 transition-colors duration-200',
                  withBattery ? 'bg-[#F2B705]' : 'bg-white/20'
                )}
              >
                <motion.span
                  layout
                  transition={{ type: 'spring', stiffness: 500, damping: 32 }}
                  className={cn(
                    'h-5 w-5 rounded-full',
                    withBattery ? 'ml-auto bg-[#0A1628]' : 'ml-0 bg-white'
                  )}
                />
              </span>
            </button>

            {/* Compact Before/After Breakdown */}
            <div className="grid grid-cols-2 gap-3 rounded-[20px] border border-white/10 bg-[#11223B] p-4 sm:grid-cols-3 sm:divide-x sm:divide-white/10 sm:p-5">
              <div className="col-span-2 flex items-center justify-between gap-2 border-b border-white/10 pb-3 sm:col-span-1 sm:block sm:border-b-0 sm:pr-4 sm:pb-0">
                <div className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.1em] text-[#94A6BF] sm:text-[11px]">
                  Fatura estimada
                </div>
                <div className="flex items-center gap-1.5 font-mono text-[14px] font-semibold tabular-nums sm:mt-1.5 sm:gap-2 sm:text-[15px]">
                  <span className="text-[#94A6BF] line-through">
                    {formatEUR(monthlyBill)}
                  </span>
                  <ArrowRight
                    weight="bold"
                    className="h-3.5 w-3.5 text-[#F2B705]"
                  />
                  <span className="rounded-md bg-[#F2B705] px-2 py-0.5 font-bold text-[#0A1628]">
                    ~{formatEUR(calc.estimatedNewMonthlyBill)}
                  </span>
                </div>
              </div>

              <div className="sm:px-4">
                <div className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.1em] text-[#94A6BF] sm:text-[11px]">
                  Sistema estimado
                </div>
                <div className="mt-1 font-mono text-[14px] font-semibold text-white tabular-nums sm:mt-1.5 sm:text-[15px]">
                  {calc.recommendedKwp.toFixed(1).replace('.', ',')} kWp{' '}
                  <span className="text-[11px] font-normal text-[#94A6BF] sm:text-xs">
                    (~{calc.panelsCount} painéis)
                  </span>
                </div>
                <div className="mt-0.5 text-[11.5px] text-[#94A6BF] sm:text-xs">
                  {withBattery
                    ? `+ Bateria ${calc.batteryKwh} kWh`
                    : 'Autoconsumo direto UPAC'}
                </div>
              </div>

              <div className="border-l border-white/10 pl-3 sm:border-l-0 sm:pl-4">
                <div className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.1em] text-[#94A6BF] sm:text-[11px]">
                  Retorno &amp; CO₂
                </div>
                <div className="mt-1 font-mono text-[14px] font-semibold text-[#F2B705] tabular-nums sm:mt-1.5 sm:text-[15px]">
                  ~{calc.paybackYears.toFixed(1).replace('.', ',')} anos
                </div>
                <div className="mt-0.5 text-[11.5px] text-[#94A6BF] sm:text-xs">
                  {calc.co2Tons.toFixed(1).replace('.', ',')} t CO₂/ano
                </div>
              </div>
            </div>

            {/* Disclaimer + CTA */}
            <div className="flex flex-col gap-3 px-0.5 sm:flex-row sm:items-center sm:justify-between sm:px-1">
              <p className="text-[11.5px] text-[#94A6BF] sm:max-w-[36ch] sm:text-xs">
                Estimativa para Almada, Setúbal e Grande Lisboa (0,22 €/kWh ·
                1.650 kWh/kWp/ano) — confirmada no estudo técnico gratuito.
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
