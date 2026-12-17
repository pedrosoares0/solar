import { useEffect, useRef, useState } from 'react';
import { motion, useInView } from 'motion/react';
import { IMPACT_METRICS, MARQUEE_ITEMS } from '../data/energicoimbra';
import { SNAPPY_EASE } from './ui/Primitives';

function AnimatedCounter({ value, suffix }: { value: number; suffix: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.5 });
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const duration = 1100;
    const start = performance.now();

    let rafId = 0;
    const step = (now: number) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay(Math.round(eased * value));
      if (progress < 1) {
        rafId = requestAnimationFrame(step);
      }
    };

    rafId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafId);
  }, [inView, value]);

  return (
    <span ref={ref} className="font-display tabular-nums">
      {display}
      {suffix}
    </span>
  );
}

export function ImpactRibbon() {
  const ticker = [...MARQUEE_ITEMS, ...MARQUEE_ITEMS];

  return (
    <section
      aria-label="Indicadores EnergiCoimbra"
      className="relative border-y border-[#E5B83B]/20 bg-[#0B0C0B]"
    >
      {/* Kinetic Brushed-Gold Ticker Ribbon */}
      <div
        aria-hidden="true"
        className="overflow-hidden border-b border-[#E5B83B]/15 bg-[#111210] py-3"
      >
        <div className="animate-marquee flex items-center gap-8">
          {ticker.map((item, idx) => (
            <span
              key={`${item}-${idx}`}
              className="inline-flex shrink-0 items-center gap-8 font-display text-[11.5px] font-semibold uppercase tracking-[0.22em] text-[#E5B83B]/90"
            >
              <span>{item}</span>
              <span className="h-1.5 w-1.5 rotate-45 bg-[#E5B83B]" />
            </span>
          ))}
        </div>
      </div>

      <div className="mx-auto max-w-[1440px] px-6 py-10 sm:px-10 lg:px-12 lg:py-12">
        <div className="grid grid-cols-2 gap-y-8 gap-x-6 lg:grid-cols-4 lg:gap-0 lg:divide-x lg:divide-[#E5B83B]/15">
          {IMPACT_METRICS.map((metric, idx) => (
            <motion.div
              key={metric.label}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.55, delay: idx * 0.08, ease: SNAPPY_EASE }}
              className="lg:px-8 lg:first:pl-0 lg:last:pr-0"
            >
              <div className="bg-gradient-to-r from-[#FCE08B] via-[#E5B83B] to-[#C69214] bg-clip-text text-3xl font-bold tracking-tight text-transparent sm:text-4xl">
                <AnimatedCounter value={metric.value} suffix={metric.suffix} />
              </div>
              <div className="mt-1 font-display text-[13.5px] font-semibold text-[#F5F2EB] sm:mt-1.5 sm:text-sm">
                {metric.label}
              </div>
              <p className="mt-1 hidden text-[13px] leading-snug text-[#969B93] sm:block">
                {metric.detail}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
