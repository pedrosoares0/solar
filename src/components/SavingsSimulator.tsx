import { useMemo, useState } from 'react';
import { motion } from 'motion/react';
import {
  BatteryCharging,
  Buildings,
  HandPointing,
  HouseLine,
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

// Monthly Viseu solar irradiance weights (12 months + lead-in & lead-out for MarketCard curve)
const VISEU_WEIGHTS = [
  0.045, 0.058, 0.078, 0.092, 0.112, 0.122, 0.128, 0.118, 0.095, 0.072, 0.048,
  0.032,
];

const POINT_MONTHS = [
  'Início',
  'Jan',
  'Fev',
  'Mar',
  'Abr',
  'Mai',
  'Jun',
  'Jul',
  'Ago',
  'Set',
  'Out',
  'Nov',
  'Dez',
  'Ano 2',
];

export function SavingsSimulator({ onApplySimulation }: SavingsSimulatorProps) {
  const [profile, setProfile] = useState<'Habitação' | 'Empresa'>('Habitação');
  const [monthlyBill, setMonthlyBill] = useState<number>(150);
  const [withBattery, setWithBattery] = useState<boolean>(true);
  const [activePoint, setActivePoint] = useState<number>(10);

  const minBill = profile === 'Habitação' ? 60 : 250;
  const maxBill = profile === 'Habitação' ? 450 : 2200;

  const handleProfileChange = (next: 'Habitação' | 'Empresa') => {
    setProfile(next);
    setMonthlyBill(next === 'Habitação' ? 150 : 680);
  };

  const calc = useMemo(() => {
    const annualSpend = monthlyBill * 12;
    const coverageRatio =
      profile === 'Habitação'
        ? withBattery
          ? 0.74
          : 0.48
        : withBattery
        ? 0.72
        : 0.56;

    const annualSavings = Math.round(annualSpend * coverageRatio);
    const annualKwhOffset = annualSavings / 0.22;
    const recommendedKwp = Math.max(
      2.2,
      Math.round((annualKwhOffset / 1480) * 2) / 2
    );
    const panelsCount = Math.max(4, Math.ceil((recommendedKwp * 1000) / 550));
    const batteryKwh = withBattery
      ? profile === 'Habitação'
        ? recommendedKwp > 5
          ? 10
          : 5
        : Math.round(recommendedKwp * 1.2)
      : 0;

    const estimatedCost =
      recommendedKwp * (profile === 'Habitação' ? 1150 : 920) +
      batteryKwh * 480;
    const paybackYears = Math.max(
      2.8,
      Math.min(7.5, Math.round((estimatedCost / annualSavings) * 10) / 10)
    );
    const co2Tons = Math.round((annualKwhOffset * 0.26) / 100) / 10;

    // Build smooth 14-point cumulative savings series (lead-in + Jan..Dec + lead-out)
    let running = Math.round(annualSavings * 0.03);
    const series: number[] = [running];
    for (let m = 0; m < 12; m++) {
      running += annualSavings * VISEU_WEIGHTS[m];
      series.push(Math.round(running));
    }
    series.push(Math.round(running * 1.045));

    return {
      coveragePercent: Math.round(coverageRatio * 100),
      annualSavings,
      recommendedKwp,
      panelsCount,
      batteryKwh,
      paybackYears,
      co2Tons,
      series,
    };
  }, [monthlyBill, profile, withBattery]);

  const sliderProgress = ((monthlyBill - minBill) / (maxBill - minBill)) * 100;
  const activeMonthLabel = POINT_MONTHS[activePoint] ?? 'Out';

  return (
    <section
      id="simulador"
      className="border-y border-[#E6DACB] bg-[#FCF7F2] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-6">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-12">
          {/* Left Editorial Controls (5 cols — airy light canvas, zero heavy black boxes) */}
          <div className="lg:col-span-5">
            <Reveal>
              <span className="inline-flex items-center gap-2 rounded-full bg-[#D9F056] px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#0F1412]">
                Simulador · Viseu
              </span>
              <h2 className="mt-4 text-3xl font-medium tracking-tight text-[#0F1412] sm:text-[2.6rem] leading-[1.06]">
                Veja a sua poupança crescer ao longo do ano.
              </h2>
              <p className="mt-3 text-[15px] leading-relaxed text-[#4C5B53] max-w-[42ch]">
                Ajuste a fatura elétrica e explore no gráfico a evolução
                acumulada com a irradiação real da região de Viseu.
              </p>
            </Reveal>

            {/* Minimal Segmented Profile Selector */}
            <div className="mt-7 inline-flex rounded-full border border-[#E5DDD2] bg-[#F5EFE7] p-1">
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
                        className="absolute inset-0 rounded-full bg-white shadow-[0_2px_10px_-3px_rgba(15,20,18,0.14)]"
                      />
                    )}
                    <Icon weight="fill" className="relative z-10 h-4 w-4" />
                    <span className="relative z-10">{item}</span>
                  </button>
                );
              })}
            </div>

            {/* Clean Monthly Bill Range Slider */}
            <div className="mt-7">
              <div className="flex items-baseline justify-between">
                <label
                  htmlFor="monthly-bill-slider"
                  className="text-sm font-medium text-[#2A3730]"
                >
                  Fatura mensal média
                </label>
                <span className="font-mono text-2xl font-semibold text-[#0F1412] tabular-nums">
                  €{monthlyBill}
                  <span className="text-xs font-normal text-[#6B7A71]">
                    /mês
                  </span>
                </span>
              </div>

              <div className="relative mt-3.5">
                <div
                  className="pointer-events-none absolute top-1/2 left-0 h-1.5 -translate-y-1/2 rounded-full bg-[#0F1412]"
                  style={{ width: `${sliderProgress}%` }}
                />
                <input
                  id="monthly-bill-slider"
                  type="range"
                  min={minBill}
                  max={maxBill}
                  step={profile === 'Habitação' ? 5 : 25}
                  value={monthlyBill}
                  onChange={(e) => setMonthlyBill(Number(e.target.value))}
                  className="solar-slider relative z-10 w-full"
                />
              </div>
              <div className="mt-1.5 flex justify-between font-mono text-[11px] text-[#7D8C83] tabular-nums">
                <span>€{minBill}</span>
                <span>€{maxBill}</span>
              </div>
            </div>

            {/* Clean Light Battery Toggle */}
            <button
              type="button"
              role="switch"
              aria-checked={withBattery}
              onClick={() => setWithBattery((prev) => !prev)}
              className={cn(
                'mt-6 flex w-full items-center justify-between gap-4 rounded-2xl border px-4 py-3.5 text-left transition-colors duration-200',
                withBattery
                  ? 'border-[#0F1412]/18 bg-white shadow-[0_10px_28px_-20px_rgba(15,20,18,0.18)]'
                  : 'border-[#E5DDD2] bg-[#F6F1EA]/70 hover:bg-white'
              )}
            >
              <div className="flex items-center gap-3">
                <div
                  className={cn(
                    'flex h-9 w-9 shrink-0 items-center justify-center rounded-xl transition-colors',
                    withBattery
                      ? 'bg-[#D9F056] text-[#0F1412]'
                      : 'bg-[#ECE4D8] text-[#5B6B62]'
                  )}
                >
                  <BatteryCharging weight="fill" className="h-4.5 w-4.5" />
                </div>
                <div>
                  <div className="text-sm font-medium text-[#0F1412]">
                    Armazenamento com Bateria
                  </div>
                  <div className="text-xs text-[#65766C]">
                    {withBattery
                      ? `${calc.batteryKwh} kWh · até ${calc.coveragePercent}% menos fatura`
                      : 'Ative para usar energia solar à noite'}
                  </div>
                </div>
              </div>

              <div
                className={cn(
                  'flex h-6 w-11 shrink-0 items-center rounded-full p-0.5 transition-colors duration-200',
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
              </div>
            </button>

            {/* Hairline Technical Specs (No heavy dashboard boxes) */}
            <div className="mt-7 grid grid-cols-3 gap-4 border-t border-[#E5DDD2] pt-5">
              <div>
                <div className="text-[11px] uppercase tracking-wider text-[#6D7D74]">
                  Potência
                </div>
                <div className="mt-1 font-mono text-base font-semibold text-[#0F1412] tabular-nums">
                  {calc.recommendedKwp.toFixed(1).replace('.', ',')} kWp
                </div>
                <div className="text-[11px] text-[#7D8C83]">
                  ~{calc.panelsCount} painéis
                </div>
              </div>
              <div>
                <div className="text-[11px] uppercase tracking-wider text-[#6D7D74]">
                  Retorno
                </div>
                <div className="mt-1 font-mono text-base font-semibold text-[#0F1412] tabular-nums">
                  ~{calc.paybackYears.toFixed(1).replace('.', ',')} anos
                </div>
                <div className="text-[11px] text-[#7D8C83]">
                  25 anos garantia
                </div>
              </div>
              <div>
                <div className="text-[11px] uppercase tracking-wider text-[#6D7D74]">
                  CO₂ evitado
                </div>
                <div className="mt-1 font-mono text-base font-semibold text-[#0F1412] tabular-nums">
                  {calc.co2Tons.toFixed(1).replace('.', ',')} t/ano
                </div>
                <div className="text-[11px] text-[#7D8C83]">
                  Energia limpa
                </div>
              </div>
            </div>
          </div>

          {/* Right Interactive MarketCard Showcase (7 cols) */}
          <div className="lg:col-span-7">
            <div className="w-full aspect-[499/215] min-h-[260px] sm:min-h-[300px]">
              <MarketCard
                data={calc.series}
                format={(v) => `€${Math.round(v).toLocaleString('pt-PT')}`}
                label={`Poupança Acumulada · ${activeMonthLabel}`}
                deltaLabel="face ao mês anterior."
                deltaWords={{
                  up: 'a mais',
                  down: 'variação',
                  flat: 'estável',
                }}
                defaultIndex={10}
                onIndexChange={(idx) => setActivePoint(idx)}
                onHoverChange={(idx) => {
                  if (idx !== null) setActivePoint(idx);
                }}
                accent="#1674B8"
                cardColor="#16222B"
                textColor="#FCF7F2"
                lineColor="#FCF7F2"
                upColor="#D9F056"
                downColor="#FF7A00"
                background="transparent"
                grid={false}
                fill={1}
                menu={false}
                font='"Host Grotesk Variable", "Inter Variable", system-ui, sans-serif'
              />
            </div>

            {/* Subtle interaction cue & primary CTA anchored cleanly beneath the card */}
            <div className="mt-5 flex flex-col gap-4 px-1 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-center gap-2 text-xs text-[#5E6E65]">
                <HandPointing
                  weight="regular"
                  className="h-4 w-4 text-[#0F1412]"
                />
                <span>
                  Passe o cursor ou arraste sobre a curva para ver a poupança
                  mês a mês.
                </span>
              </div>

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
