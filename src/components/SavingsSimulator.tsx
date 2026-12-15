import { useMemo, useState } from 'react';
import { motion } from 'motion/react';
import {
  ArrowRight,
  BatteryCharging,
  Buildings,
  HouseLine,
  Sun,
} from '@phosphor-icons/react';
import { COMPANY } from '../data/upperenergy';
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
    // Média tarifária RS (~R$ 0,88/kWh) e geração na Costa Doce / RS (~1.440 kWh/kWp/ano)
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
      className="flex flex-col justify-center border-y border-[#E5B83B]/15 bg-[#10110F] py-12 text-[#F5F2EB] sm:py-16 lg:py-20"
    >
      <div className="mx-auto w-full max-w-[1440px] px-5 sm:px-10 lg:px-12">
        {/* Clean Full-Width Header Row: Headline left, Profile selector right */}
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <Reveal className="max-w-2xl">
            <h2 className="text-[1.75rem] font-bold tracking-tight text-[#F5F2EB] leading-[1.06] sm:text-[2.6rem]">
              Calcule em 10 segundos quanto você pode{' '}
              <span className="bg-gradient-to-r from-[#FCE08B] via-[#E5B83B] to-[#C69214] bg-clip-text text-transparent">
                economizar.
              </span>
            </h2>
          </Reveal>

          <div className="flex flex-wrap items-center justify-between gap-2.5 sm:flex-col sm:items-end sm:gap-1.5">
            <div className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.14em] text-[#9FA49C] sm:text-[11px]">
              1. Tipo de imóvel
            </div>
            <div className="inline-flex rounded-full border border-[#E5B83B]/20 bg-[#161715] p-1">
              {(['Residência', 'Empresa'] as const).map((item) => {
                const active = profile === item;
                const Icon = item === 'Residência' ? HouseLine : Buildings;
                return (
                  <button
                    key={item}
                    type="button"
                    onClick={() => handleProfileChange(item)}
                    className={cn(
                      'relative flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-[12.5px] font-semibold transition-colors sm:gap-2 sm:px-4 sm:py-2 sm:text-[13px]',
                      active
                        ? 'text-[#0B0C0B]'
                        : 'text-[#A3A8A0] hover:text-[#FCE08B]'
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
                        className="absolute inset-0 rounded-full bg-gradient-to-br from-[#FCE08B] via-[#E5B83B] to-[#C69214] shadow-[0_6px_18px_-4px_rgba(229,184,59,0.45)]"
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

        {/* Balanced 2-Column Dashboard:
            Mobile: Mensal+Anual cards -> Slider -> Battery -> Breakdown+CTA
            Desktop (lg): Left 6 cols (Slider + Battery + Breakdown + CTA) | Right 6 cols (Mensal over Anual) */}
        <div className="mt-6 grid grid-cols-1 gap-4 sm:mt-8 lg:grid-cols-12 lg:items-stretch lg:gap-6">
          {/* Right Column on Desktop / Top on Mobile: Economia Mensal stacked over Economia Anual */}
          <div className="order-1 flex flex-col justify-between gap-3.5 sm:gap-4 lg:order-2 lg:col-span-6">
            <div className="w-full aspect-[499/206] overflow-hidden rounded-[22px] border border-[#E5B83B]/25 shadow-[0_22px_50px_-28px_rgba(0,0,0,0.9)]">
              <MarketCard
                theme="dark"
                data={calc.monthlySeries}
                index={billStep + 1}
                interactive={false}
                format={(v) => formatBRL(v)}
                label={`Economia Mensal Estimada · Conta ${formatBRL(monthlyBill)}/mês`}
                prefixLabel="economia de"
                deltaOverride={`-${calc.coveragePercent}%`}
                deltaLabel="por mês na conta de luz."
                accent="#E5B83B"
                cardColor="#161815"
                textColor="#F5F2EB"
                lineColor="#E5B83B"
                upColor="#E5B83B"
                downColor="#C69214"
                background="transparent"
                fill={1}
                font='"Space Grotesk", "Inter Variable", system-ui, sans-serif'
              />
            </div>

            <div className="w-full aspect-[499/206] overflow-hidden rounded-[22px] border border-[#E5B83B]/20 shadow-[0_22px_50px_-28px_rgba(0,0,0,0.9)]">
              <MarketCard
                theme="dark"
                data={calc.annualSeries}
                index={billStep + 1}
                interactive={false}
                format={(v) => formatBRL(v)}
                label="Economia Anual Estimada · 12 meses"
                prefixLabel="economia de"
                deltaOverride={`-${calc.coveragePercent}%`}
                deltaLabel="acumulados em 1 ano."
                accent="#FCE08B"
                cardColor="#161815"
                textColor="#F5F2EB"
                lineColor="#FCE08B"
                upColor="#E5B83B"
                downColor="#C69214"
                background="transparent"
                fill={1}
                font='"Space Grotesk", "Inter Variable", system-ui, sans-serif'
              />
            </div>
          </div>

          {/* Left Column on Desktop / Below Cards on Mobile: Controls + Summary + CTA */}
          <div className="order-2 flex flex-col justify-between gap-3.5 sm:gap-4 lg:order-1 lg:col-span-6">
            {/* Monthly Electricity Bill Slider */}
            <div className="rounded-[20px] border border-[#E5B83B]/18 bg-[#161715] p-4 shadow-[0_18px_40px_-28px_rgba(0,0,0,0.8)] sm:p-6">
              <div className="flex items-baseline justify-between gap-2">
                <div>
                  <label
                    htmlFor="monthly-bill-slider"
                    className="block font-mono text-[10.5px] font-semibold uppercase tracking-[0.14em] text-[#9FA49C] sm:text-[11px]"
                  >
                    2. Valor médio da conta de luz
                  </label>
                  <p className="mt-0.5 hidden text-xs text-[#8D928A] sm:block">
                    Arraste para o valor que você paga hoje à concessionária
                  </p>
                </div>
                <span className="shrink-0 font-mono text-2xl font-bold text-[#FCE08B] tabular-nums sm:text-3xl">
                  {formatBRL(monthlyBill)}
                  <span className="text-xs font-normal text-[#8D928A]">/mês</span>
                </span>
              </div>

              <div className="relative mt-4 flex h-7 items-center sm:mt-5">
                {/* Dark Recessed Groove Track */}
                <div className="pointer-events-none absolute inset-x-0 top-1/2 h-3.5 -translate-y-1/2 overflow-hidden rounded-full border border-white/10 bg-[#0B0C0B] shadow-[inset_0_2px_5px_rgba(0,0,0,0.75)]">
                  {/* Metallic Gold Active 3D Fill */}
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-[#C69214] via-[#E5B83B] to-[#FCE08B] shadow-[inset_0_1.5px_0_rgba(255,255,255,0.45),0_0_14px_rgba(229,184,59,0.45)]"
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
                <span>{formatBRL(minBill)}/mês</span>
                <span>{formatBRL(Math.round((minBill + maxBill) / 2))}/mês</span>
                <span>{formatBRL(maxBill)}/mês</span>
              </div>
            </div>

            {/* Optional Hybrid Backup / Generator Toggle */}
            <button
              type="button"
              role="switch"
              aria-checked={withBattery}
              onClick={() => setWithBattery((prev) => !prev)}
              className={cn(
                'flex w-full items-center justify-between gap-3 rounded-[18px] border px-4 py-3.5 text-left transition-[background-color,border-color,box-shadow] duration-200 sm:px-5 sm:py-4',
                withBattery
                  ? 'border-[#E5B83B]/45 bg-[#1B1D19] shadow-[0_14px_32px_-22px_rgba(229,184,59,0.3)]'
                  : 'border-white/[0.08] bg-[#161715] hover:border-[#E5B83B]/25 hover:bg-[#191B17]'
              )}
            >
              <div className="flex min-w-0 items-center gap-3">
                <span
                  className={cn(
                    'flex h-10 w-10 shrink-0 items-center justify-center rounded-xl transition-colors',
                    withBattery
                      ? 'bg-gradient-to-br from-[#FCE08B] to-[#C69214] text-[#0B0C0B] shadow-[0_0_16px_rgba(229,184,59,0.35)]'
                      : 'bg-white/[0.06] text-[#D8DCD5]'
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
                      Backup Híbrido / Gerador ({calc.suggestedBatteryKwh} kWh)
                    </span>
                    <span
                      className={cn(
                        'rounded-full px-2 py-0.5 font-mono text-[10px] font-bold',
                        withBattery
                          ? 'bg-[#E5B83B] text-[#0B0C0B]'
                          : 'bg-white/[0.08] text-[#B3B8B0]'
                      )}
                    >
                      {withBattery ? 'Com Autonomia' : 'On-Grid'}
                    </span>
                  </div>
                  <p className="mt-0.5 text-[11.5px] leading-snug text-[#9FA49C] sm:text-[12.5px]">
                    {withBattery
                      ? `Energia contínua mesmo em quedas da rede e até ${calc.withBatteryPercent}% de economia.`
                      : `Ative para incluir reserva contra quedas da rede (${calc.noBatteryPercent}% → ${calc.withBatteryPercent}%).`}
                  </p>
                </div>
              </div>

              <span
                aria-hidden="true"
                className={cn(
                  'flex h-6 w-10 shrink-0 items-center rounded-full p-0.5 shadow-[inset_0_1.5px_3px_rgba(0,0,0,0.5)] transition-colors duration-200',
                  withBattery ? 'bg-[#E5B83B]' : 'bg-white/15'
                )}
              >
                <motion.span
                  layout
                  transition={{ type: 'spring', stiffness: 500, damping: 32 }}
                  className={cn(
                    'h-5 w-5 rounded-full',
                    withBattery ? 'ml-auto bg-[#0B0C0B]' : 'ml-0 bg-[#F5F2EB]'
                  )}
                />
              </span>
            </button>

            {/* Compact Before/After Breakdown */}
            <div className="grid grid-cols-2 gap-3 rounded-[20px] border border-[#E5B83B]/18 bg-[#161715] p-4 sm:grid-cols-3 sm:divide-x sm:divide-white/[0.08] sm:p-5">
              <div className="col-span-2 flex items-center justify-between gap-2 border-b border-white/[0.08] pb-3 sm:col-span-1 sm:block sm:border-b-0 sm:pr-4 sm:pb-0">
                <div className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.1em] text-[#9FA49C] sm:text-[11px]">
                  Conta estimada
                </div>
                <div className="flex items-center gap-1.5 font-mono text-[14px] font-semibold tabular-nums sm:mt-1.5 sm:gap-2 sm:text-[15px]">
                  <span className="text-[#7C827A] line-through">
                    {formatBRL(monthlyBill)}
                  </span>
                  <ArrowRight
                    weight="bold"
                    className="h-3.5 w-3.5 text-[#E5B83B]"
                  />
                  <span className="rounded-md bg-gradient-to-br from-[#FCE08B] to-[#C69214] px-2 py-0.5 font-bold text-[#0B0C0B]">
                    ~{formatBRL(calc.estimatedNewMonthlyBill)}
                  </span>
                </div>
              </div>

              <div className="sm:px-4">
                <div className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.1em] text-[#9FA49C] sm:text-[11px]">
                  Sistema estimado
                </div>
                <div className="mt-1 font-mono text-[14px] font-semibold text-[#F5F2EB] tabular-nums sm:mt-1.5 sm:text-[15px]">
                  {calc.recommendedKwp.toFixed(1).replace('.', ',')} kWp{' '}
                  <span className="text-[11px] font-normal text-[#9FA49C] sm:text-xs">
                    (~{calc.panelsCount} módulos)
                  </span>
                </div>
                <div className="mt-0.5 text-[11.5px] text-[#9FA49C] sm:text-xs">
                  {withBattery
                    ? `+ Reserva ${calc.batteryKwh} kWh`
                    : 'Conectado à rede (On-Grid)'}
                </div>
              </div>

              <div className="border-l border-white/[0.08] pl-3 sm:border-l-0 sm:pl-4">
                <div className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.1em] text-[#9FA49C] sm:text-[11px]">
                  Retorno &amp; CO₂
                </div>
                <div className="mt-1 font-mono text-[14px] font-semibold text-[#FCE08B] tabular-nums sm:mt-1.5 sm:text-[15px]">
                  ~{calc.paybackYears.toFixed(1).replace('.', ',')} anos
                </div>
                <div className="mt-0.5 text-[11.5px] text-[#9FA49C] sm:text-xs">
                  {calc.co2Tons.toFixed(1).replace('.', ',')} t CO₂/ano
                </div>
              </div>
            </div>

            {/* Disclaimer + CTA */}
            <div className="flex flex-col gap-3 px-0.5 sm:flex-row sm:items-center sm:justify-between sm:px-1">
              <p className="text-[11.5px] text-[#9FA49C] sm:max-w-[34ch] sm:text-xs">
                Estimativa para Camaquã e Rio Grande do Sul — confirmada pela
                engenharia W Upper Energy sem compromisso.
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
