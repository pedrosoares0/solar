import { useMemo, useState } from 'react';
import { motion } from 'motion/react';
import { BatteryCharging, Buildings, HouseLine } from '@phosphor-icons/react';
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

const STEPS = 12; // 13 inner points (indices 1..13) + lead-in (0) & lead-out (14)

export function SavingsSimulator({ onApplySimulation }: SavingsSimulatorProps) {
  const [profile, setProfile] = useState<'Habitação' | 'Empresa'>('Habitação');
  const [billStep, setBillStep] = useState<number>(4); // Controlled 0..STEPS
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
    const coverageRatio =
      profile === 'Habitação'
        ? withBattery
          ? 0.74
          : 0.48
        : withBattery
        ? 0.72
        : 0.56;

    const savingsForBill = (bill: number) =>
      Math.round(bill * 12 * coverageRatio);

    // Build curve directly mapped to the Monthly Bill Slider steps (0..STEPS)
    // so dragging the slider glides the MarketCard marker, green glow & odometer 1:1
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
  }, [maxBill, minBill, monthlyBill, profile, withBattery]);

  const sliderProgress = (billStep / STEPS) * 100;

  return (
    <section
      id="simulador"
      className="flex min-h-[88dvh] flex-col justify-center border-y border-[#E6DACB] bg-[#FCF7F2] py-14 sm:py-16 lg:py-20"
    >
      <div className="mx-auto w-full max-w-[1440px] px-6 sm:px-10 lg:px-12">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
          {/* Left Unified Interactive Controls (5 cols) */}
          <div className="lg:col-span-5">
            <Reveal>
              <span className="inline-flex items-center rounded-full bg-[#D9F056] px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#0F1412]">
                Simulador · Viseu
              </span>
              <h2 className="mt-4 text-3xl font-medium tracking-tight text-[#0F1412] sm:text-[2.75rem] leading-[1.06]">
                Veja a sua poupança anual acompanhar a sua fatura.
              </h2>
              <p className="mt-3 text-[15px] leading-relaxed text-[#4C5B53] max-w-[44ch]">
                Deslize a barra de fatura mensal e observe em tempo real o
                retorno estimado para a exposição solar de Viseu.
              </p>
            </Reveal>

            {/* Profile Toggle + Battery Pill in one clean row */}
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <div className="inline-flex rounded-full border border-[#E5DDD2] bg-[#F5EFE7] p-1">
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
                          className="absolute inset-0 rounded-full bg-white shadow-[inset_0_1px_0_rgba(255,255,255,1),0_3px_10px_-3px_rgba(15,20,18,0.16)]"
                        />
                      )}
                      <Icon weight="fill" className="relative z-10 h-4 w-4" />
                      <span className="relative z-10">{item}</span>
                    </button>
                  );
                })}
              </div>

              <button
                type="button"
                role="switch"
                aria-checked={withBattery}
                onClick={() => setWithBattery((prev) => !prev)}
                className={cn(
                  'inline-flex items-center gap-2 rounded-full border px-4 py-2.5 text-[13px] font-medium transition-[background-color,border-color,transform,box-shadow] duration-200 active:scale-[0.98]',
                  withBattery
                    ? 'border-[#0F1412]/12 bg-[#D9F056] text-[#0F1412] shadow-[inset_0_1.5px_0_rgba(255,255,255,0.65),inset_0_-1.5px_0_rgba(15,20,18,0.14)]'
                    : 'border-[#E5DDD2] bg-white text-[#4C5B53] hover:text-[#0F1412]'
                )}
              >
                <BatteryCharging weight="fill" className="h-4 w-4" />
                <span>Com Bateria ({calc.batteryKwh || 5} kWh)</span>
              </button>
            </div>

            {/* Primary Interactive Driver: Monthly Bill Slider */}
            <div className="mt-7 rounded-[22px] border border-[#E5DDD2] bg-white p-5 shadow-[0_14px_34px_-24px_rgba(15,20,18,0.14)]">
              <div className="flex items-baseline justify-between">
                <label
                  htmlFor="monthly-bill-slider"
                  className="text-xs font-semibold uppercase tracking-[0.12em] text-[#5B6B62]"
                >
                  Fatura mensal média
                </label>
                <span className="font-mono text-3xl font-semibold text-[#0F1412] tabular-nums">
                  €{monthlyBill}
                  <span className="text-xs font-normal text-[#6B7A71]">
                    /mês
                  </span>
                </span>
              </div>

              <div className="relative mt-4">
                <div
                  className="pointer-events-none absolute top-1/2 left-0 h-1.5 -translate-y-1/2 rounded-full bg-[#D9F056]"
                  style={{ width: `${sliderProgress}%` }}
                />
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

            {/* Clean Hairline Specs */}
            <div className="mt-6 grid grid-cols-3 gap-4 border-t border-[#E5DDD2] pt-5">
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
                <div className="text-[11px] text-[#7D8C83]">Energia limpa</div>
              </div>
            </div>
          </div>

          {/* Right White & #D9F056 Green MarketCard — 100% Synced to the Bill Slider (7 cols) */}
          <div className="lg:col-span-7">
            <div className="w-full aspect-[499/210] min-h-[260px] sm:min-h-[340px]">
              <MarketCard
                theme="light"
                data={calc.series}
                index={billStep + 1}
                interactive={false}
                format={(v) => `€${Math.round(v).toLocaleString('pt-PT')}`}
                label={`Poupança Anual · Fatura €${monthlyBill}/mês`}
                deltaOverride={`-${calc.coveragePercent}%`}
                deltaLabel="na fatura anual estimada."
                accent="#D9F056"
                cardColor="#FFFFFF"
                textColor="#0F1412"
                lineColor="#2E4009"
                upColor="#D9F056"
                downColor="#FF7A00"
                background="transparent"
                fill={1}
                font='"Host Grotesk Variable", "Inter Variable", system-ui, sans-serif'
              />
            </div>

            <div className="mt-5 flex flex-col gap-3 px-1 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-xs text-[#65766C]">
                Estimativa indicativa para o distrito de Viseu — sujeita a
                auditoria técnica no local.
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
