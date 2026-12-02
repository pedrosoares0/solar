import { useEffect, useRef, useState } from 'react';
import { motion, useInView } from 'motion/react';
import { IMPACT_METRICS } from '../data/geosolar';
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
      // Cubic ease-out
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
  return (
    <section
      aria-label="Indicadores GeoSolar"
      className="relative border-b border-[#E6DACB] bg-[#FCF7F2]"
    >
      {/* Signature solid #D9F056 hairline accent */}
      <motion.div
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.9, ease: SNAPPY_EASE }}
        className="h-[2px] w-full origin-left bg-[#D9F056]"
      />

      <div className="mx-auto max-w-[1440px] px-6 py-10 sm:px-10 lg:px-12 lg:py-12">
        <div className="grid grid-cols-2 gap-y-8 gap-x-6 lg:grid-cols-4 lg:gap-0 lg:divide-x lg:divide-[#E6DACB]">
          {IMPACT_METRICS.map((metric, idx) => (
            <motion.div
              key={metric.label}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.55, delay: idx * 0.08, ease: SNAPPY_EASE }}
              className="lg:px-8 lg:first:pl-0 lg:last:pr-0"
            >
              <div className="text-3xl font-semibold tracking-tight text-[#0E1A14] sm:text-4xl">
                <AnimatedCounter value={metric.value} suffix={metric.suffix} />
              </div>
              <div className="mt-1.5 text-sm font-semibold text-[#1B3126]">
                {metric.label}
              </div>
              <p className="mt-1 text-[13px] leading-snug text-[#65766C]">
                {metric.detail}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
