import { useMemo, useState } from 'react';
import { motion } from 'motion/react';
import {
  ArrowRight,
  BatteryCharging,
  Buildings,
  HouseLine,
  Sun,
} from '@phosphor-icons/react';
import { COMPANY } from '../data/starlux';
import { PrimaryCta, Reveal } from './ui/Primitives';
import MarketCard from './ui/MarketCard';
import { cn } from '../lib/cn';

export interface SimulationSummary {
  profile: 'Residência' | 'Empresa';
  monthlyBill: number;
  withBattery: boolean;
  recommendedKwp: number;
  annualSavings: number;
}

interface SavingsSimulatorProps {
  onApplySimulation: (summary: SimulationSummary) => void;
}

const STEPS = 12;

const formatBRL = (value: number) =>
  `R$ ${Math.round(value).toLocaleString('pt-BR')}`;

export function SavingsSimulator({ onApplySimulation }: SavingsSimulatorProps) {
  const [profile, setProfile] = useState<'Residência' | 'Empresa'>('Residência');
  const [billStep, setBillStep] = useState<number>(4);
  const [withBattery, setWithBattery] = useState<boolean>(false);

  const minBill = profile === 'Residência' ? 300 : 1500;
  const maxBill = profile === 'Residência' ? 1800 : 12000;

  const monthlyBill = useMemo(() => {
    const raw = minBill + ((maxBill - minBill) * billStep) / STEPS;
    const roundUnit = profile === 'Residência' ? 25 : 50;
    return Math.round(raw / roundUnit) * roundUnit;
  }, [billStep, minBill, maxBill, profile]);

  const handleProfileChange = (next: 'Residência' | 'Empresa') => {
    setProfile(next);
    setBillStep(4);
  };

  const calc = useMemo(() => {
    const noBatteryRatio = profile === 'Residência' ? 0.8 : 0.82;
    const withBatteryRatio = profile === 'Residência' ? 0.9 : 0.88;
    const coverageRatio = withBattery ? withBatteryRatio : noBatteryRatio;

    const monthlySavingsForBill = (bill: number) =>
      Math.round(bill * coverageRatio);
    const annualSavingsForBill = (bill: number) =>
      Math.round(bill * 12 * coverageRatio);

    const monthlySeries: number[] = [];
    const annualSeries: number[] = [];
    const leadInBill = Math.max(150, minBill - (maxBill - minBill) / STEPS);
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
      55,
      Math.round(monthlyBill * (1 - coverageRatio))
    );
    // Average RS tariff (~R$ 0.88/kWh) and Rio Grande do Sul generation (~1.440 kWh/kWp/ano)
    const annualKwhOffset = annualSavings / 0.88;
    const recommendedKwp = Math.max(
      2.5,
      Math.round((annualKwhOffset / 1440) * 2) / 2
    );
    const panelsCount = Math.max(5, Math.ceil((recommendedKwp * 1000) / 575));
    const suggestedBatteryKwh =
      profile === 'Residência'
        ? recommendedKwp > 7
          ? 10
          : 5
        : Math.max(10, Math.round(recommendedKwp * 0.8));
    const batteryKwh = withBattery ? suggestedBatteryKwh : 0;

    const estimatedCost =
      recommendedKwp * (profile === 'Residência' ? 2850 : 2450) +
      batteryKwh * 2300;
    const paybackYears = Math.max(
      2.6,
      Math.min(6.5, Math.round((estimatedCost / annualSavings) * 10) / 10)
    );
    const co2Tons = Math.round((annualKwhOffset * 0.14) / 100) / 10;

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
      className="flex flex-col justify-center border-y border-[#E6DACB] bg-[#FCF7F2] py-12 sm:py-16 lg:min-h-[88dvh] lg:py-20"
    >
      <div className="mx-auto w-full max-w-[1440px] px-5 sm:px-10 lg:px-12">
        <div className="grid grid-cols-1 gap-3.5 sm:gap-5 lg:grid-cols-12 lg:gap-x-12 lg:gap-y-4">
          {/* 1. Header + Profile Selector */}
          <div className="order-1 lg:order-none lg:col-span-5 lg:col-start-1 lg:row-start-1">
            <Reveal>
              <h2 className="text-[1.75rem] font-medium tracking-tight text-[#0F1412] leading-[1.08] sm:text-[2.55rem]">
                Calcule em 10 segundos quanto você pode economizar.
              </h2>
            </Reveal>

            <div className="mt-4 flex flex-wrap items-center justify-between gap-2.5 lg:mt-5 lg:block">
              <div className="text-[10.5px] font-semibold uppercase tracking-[0.12em] text-[#5B6B62] sm:text-[11px]">
                1. Tipo de imóvel
              </div>
              <div className="inline-flex rounded-full border border-[#E5DDD2] bg-[#F4ECE2] p-1 lg:mt-2">
                {(['Residência', 'Empresa'] as const).map((item) => {
                  const active = profile === item;
                  const Icon = item === 'Residência' ? HouseLine : Buildings;
                  return (
                    <button
                      key={item}
                      type="button"
                      onClick={() => handleProfileChange(item)}
                      className={cn(
                        'relative flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-[12.5px] font-medium transition-colors sm:gap-2 sm:px-4 sm:py-2 sm:text-[13px]',
                        active
                          ? 'text-[#042A47]'
                          : 'text-[#5A6A61] hover:text-[#042A47]'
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
                          className="absolute inset-0 rounded-full bg-white shadow-[inset_0_1px_0_rgba(255,255,255,1),0_3px_10px_-3px_rgba(4,42,71,0.14)]"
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

          {/* 2. Economia Mensal + Anual MarketCards — RIGHT ABOVE slider on mobile, side-by-side on desktop */}
          <div className="order-2 lg:order-none lg:col-span-7 lg:col-start-6 lg:row-span-2 lg:row-start-1 lg:self-end">
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-3.5">
              <div className="w-full aspect-[499/212]">
                <MarketCard
                  theme="light"
                  data={calc.monthlySeries}
                  index={billStep + 1}
                  interactive={false}
                  format={(v) => formatBRL(v)}
                  label="Economia Mensal Estimada"
                  deltaOverride={`-${calc.coveragePercent}%`}
                  deltaLabel="por mês na conta de luz."
                  accent="#F5AE00"
                  cardColor="#F4ECE2"
                  textColor="#042A47"
                  lineColor="#D48400"
                  upColor="#F5AE00"
                  downColor="#D48400"
                  background="transparent"
                  fill={1}
                  font='"Host Grotesk Variable", "Inter Variable", system-ui, sans-serif'
                />
              </div>

              <div className="w-full aspect-[499/212]">
                <MarketCard
                  theme="light"
                  data={calc.annualSeries}
                  index={billStep + 1}
                  interactive={false}
                  format={(v) => formatBRL(v)}
                  label="Economia Anual Estimada"
                  deltaOverride={`-${calc.coveragePercent}%`}
                  deltaLabel="acumulados em 12 meses."
                  accent="#F5AE00"
                  cardColor="#F4ECE2"
                  textColor="#042A47"
                  lineColor="#042A47"
                  upColor="#F5AE00"
                  downColor="#D48400"
                  background="transparent"
                  fill={1}
                  font='"Host Grotesk Variable", "Inter Variable", system-ui, sans-serif'
                />
              </div>
            </div>
          </div>

          {/* 3. Monthly Electricity Bill Slider */}
          <div className="order-3 rounded-[18px] border border-[#E5DDD2] bg-white p-4 shadow-[0_14px_34px_-26px_rgba(4,42,71,0.14)] sm:rounded-[20px] sm:p-5 lg:order-none lg:col-span-5 lg:col-start-1 lg:row-start-2 lg:self-end">
            <div className="flex items-baseline justify-between gap-2">
              <div>
                <label
                  htmlFor="monthly-bill-slider"
                  className="block text-[10.5px] font-semibold uppercase tracking-[0.12em] text-[#5B6B62] sm:text-[11px]"
                >
                  2. Valor médio da conta de luz
                </label>
                <p className="mt-0.5 hidden text-xs text-[#6B7A71] sm:block">
                  Arraste para o valor que você paga hoje à concessionária
                </p>
              </div>
              <span className="shrink-0 font-mono text-2xl font-semibold text-[#042A47] tabular-nums sm:text-3xl">
                {formatBRL(monthlyBill)}
                <span className="text-xs font-normal text-[#6B7A71]">/mês</span>
              </span>
            </div>

            <div className="relative mt-3.5 flex h-7 items-center sm:mt-4">
              {/* Soft-3D Recessed Groove Track */}
              <div className="pointer-events-none absolute inset-x-0 top-1/2 h-3.5 -translate-y-1/2 overflow-hidden rounded-full border border-[#DDD2C4] bg-[#EAE0D4] shadow-[inset_0_2px_4px_rgba(15,20,18,0.16),inset_0_-1px_0_rgba(255,255,255,0.92),0_1px_0_rgba(255,255,255,0.85)]">
                {/* Beveled #F5AE00 Active 3D Fill */}
                <div
                  className="h-full rounded-full bg-[#F5AE00] shadow-[inset_0_2px_0_rgba(255,255,255,0.55),inset_0_-2px_0_rgba(150,90,0,0.22)]"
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
              <span>{formatBRL(minBill)}/mês</span>
              <span>{formatBRL(Math.round((minBill + maxBill) / 2))}/mês</span>
              <span>{formatBRL(maxBill)}/mês</span>
            </div>
          </div>

          {/* 4. Optional Hybrid Battery Backup Toggle */}
          <div className="order-4 lg:order-none lg:col-span-5 lg:col-start-1 lg:row-start-3 lg:self-start">
            <button
              type="button"
              role="switch"
              aria-checked={withBattery}
              onClick={() => setWithBattery((prev) => !prev)}
              className={cn(
                'flex w-full items-center justify-between gap-3 rounded-[16px] border px-3.5 py-3 text-left transition-[background-color,border-color,box-shadow] duration-200 sm:rounded-[18px] sm:px-4 sm:py-3.5',
                withBattery
                  ? 'border-[#042A47]/16 bg-white shadow-[0_10px_26px_-22px_rgba(4,42,71,0.18)]'
                  : 'border-[#E5DDD2] bg-[#F4ECE2]/75 hover:bg-white'
              )}
            >
              <div className="flex min-w-0 items-center gap-3">
                <span
                  className={cn(
                    'flex h-9 w-9 shrink-0 items-center justify-center rounded-xl transition-colors',
                    withBattery
                      ? 'bg-[#F5AE00] text-[#042A47] shadow-[inset_0_1px_0_rgba(255,255,255,0.55)]'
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
                      Sistema Híbrido + Bateria ({calc.suggestedBatteryKwh} kWh)
                    </span>
                    <span
                      className={cn(
                        'rounded-full px-2 py-0.5 font-mono text-[10px] font-semibold',
                        withBattery
                          ? 'bg-[#F5AE00] text-[#042A47]'
                          : 'bg-[#E8DFD3] text-[#4C5B53]'
                      )}
                    >
                      {withBattery ? 'Com Backup' : 'On-Grid'}
                    </span>
                  </div>
                  <p className="mt-0.5 text-[11.5px] leading-snug text-[#5B6B62] sm:text-[12px]">
                    {withBattery
                      ? `Energia garantida em quedas de luz e até ${calc.withBatteryPercent}% de economia.`
                      : `Ative para incluir reserva de energia em quedas da rede (${calc.noBatteryPercent}% → ${calc.withBatteryPercent}%).`}
                  </p>
                </div>
              </div>

              {/* Tactile Toggle Switch */}
              <span
                aria-hidden="true"
                className={cn(
                  'flex h-6 w-10 shrink-0 items-center rounded-full p-0.5 shadow-[inset_0_1.5px_2px_rgba(15,20,18,0.16)] transition-colors duration-200',
                  withBattery ? 'bg-[#F5AE00]' : 'bg-[#D6CDC1]'
                )}
              >
                <motion.span
                  layout
                  transition={{ type: 'spring', stiffness: 500, damping: 32 }}
                  className={cn(
                    'h-5 w-5 rounded-full bg-[#042A47]',
                    withBattery ? 'ml-auto' : 'ml-0'
                  )}
                />
              </span>
            </button>
          </div>

          {/* 5. Compact Before/After Breakdown + CTA */}
          <div className="order-5 lg:order-none lg:col-span-7 lg:col-start-6 lg:row-start-3 lg:self-start">
            <div className="grid grid-cols-2 gap-3 rounded-[18px] border border-[#E5DDD2] bg-white p-4 sm:grid-cols-3 sm:divide-x sm:divide-[#EFE7DC] sm:rounded-[20px] sm:p-5">
              {/* Full-width top strip on mobile */}
              <div className="col-span-2 flex items-center justify-between gap-2 border-b border-[#EFE7DC] pb-3 sm:col-span-1 sm:block sm:border-b-0 sm:pr-4 sm:pb-0">
                <div className="text-[10.5px] font-semibold uppercase tracking-[0.1em] text-[#65766C] sm:text-[11px]">
                  Conta estimada
                </div>
                <div className="flex items-center gap-1.5 font-mono text-[14px] font-semibold tabular-nums sm:mt-1.5 sm:gap-2 sm:text-[15px]">
                  <span className="text-[#87948C] line-through">
                    {formatBRL(monthlyBill)}
                  </span>
                  <ArrowRight
                    weight="bold"
                    className="h-3.5 w-3.5 text-[#D48400]"
                  />
                  <span className="rounded-md bg-[#F5AE00] px-2 py-0.5 text-[#042A47]">
                    ~{formatBRL(calc.estimatedNewMonthlyBill)}
                  </span>
                </div>
              </div>

              <div className="sm:px-4">
                <div className="text-[10.5px] font-semibold uppercase tracking-[0.1em] text-[#65766C] sm:text-[11px]">
                  Sistema estimado
                </div>
                <div className="mt-1 font-mono text-[14px] font-semibold text-[#042A47] tabular-nums sm:mt-1.5 sm:text-[15px]">
                  {calc.recommendedKwp.toFixed(1).replace('.', ',')} kWp{' '}
                  <span className="text-[11px] font-normal text-[#5B6B62] sm:text-xs">
                    (~{calc.panelsCount} módulos)
                  </span>
                </div>
                <div className="mt-0.5 text-[11.5px] text-[#65766C] sm:text-xs">
                  {withBattery
                    ? `+ Bateria ${calc.batteryKwh} kWh`
                    : 'Conectado à rede (On-Grid)'}
                </div>
              </div>

              <div className="border-l border-[#EFE7DC] pl-3 sm:border-l-0 sm:pl-4">
                <div className="text-[10.5px] font-semibold uppercase tracking-[0.1em] text-[#65766C] sm:text-[11px]">
                  Retorno &amp; CO₂
                </div>
                <div className="mt-1 font-mono text-[14px] font-semibold text-[#042A47] tabular-nums sm:mt-1.5 sm:text-[15px]">
                  ~{calc.paybackYears.toFixed(1).replace('.', ',')} anos
                </div>
                <div className="mt-0.5 text-[11.5px] text-[#65766C] sm:text-xs">
                  {calc.co2Tons.toFixed(1).replace('.', ',')} t CO₂/ano
                </div>
              </div>
            </div>

            <div className="mt-3.5 flex flex-col gap-3 px-0.5 sm:mt-4 sm:flex-row sm:items-center sm:justify-between sm:px-1">
              <p className="text-[11.5px] text-[#65766C] sm:text-xs">
                Estimativa para irradiação solar no Rio Grande do Sul —
                confirmada pela engenharia Starlux sem compromisso.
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
