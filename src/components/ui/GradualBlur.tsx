import { useEffect, useMemo, useState, type CSSProperties } from 'react';
import { cn } from '../../lib/cn';

// Component inspired by Ansh - github.com/ansh-dhanani (React Bits GradualBlur)

export type BlurPosition = 'top' | 'bottom' | 'left' | 'right';
export type BlurCurve = 'linear' | 'bezier' | 'ease-in' | 'ease-out' | 'ease-in-out';

export interface GradualBlurProps {
  position?: BlurPosition;
  target?: 'parent' | 'page';
  height?: string;
  width?: string;
  strength?: number;
  layers?: number;
  divCount?: number;
  curve?: BlurCurve;
  exponential?: boolean;
  opacity?: number;
  tint?: string;
  autoHide?: boolean;
  zIndex?: number;
  className?: string;
  style?: CSSProperties;
}

const CURVE_FUNCTIONS: Record<BlurCurve, (p: number) => number> = {
  linear: (p) => p,
  bezier: (p) => p * p * (3 - 2 * p),
  'ease-in': (p) => p * p,
  'ease-out': (p) => 1 - Math.pow(1 - p, 2),
  'ease-in-out': (p) => (p < 0.5 ? 2 * p * p : 1 - Math.pow(-2 * p + 2, 2) / 2),
};

const DIRECTION_MAP: Record<BlurPosition, string> = {
  top: 'to top',
  bottom: 'to bottom',
  left: 'to left',
  right: 'to right',
};

export default function GradualBlur({
  position = 'bottom',
  target = 'page',
  height = '6rem',
  width,
  strength = 2,
  layers,
  divCount = 8,
  curve = 'linear',
  exponential = false,
  opacity = 1,
  tint,
  autoHide = false,
  zIndex = 40,
  className,
  style,
}: GradualBlurProps) {
  const layerCount = layers ?? divCount;
  const [hidden, setHidden] = useState(false);

  // Auto-hide smoothly when reaching the end of the page (for bottom) or top (for top)
  useEffect(() => {
    if (!autoHide || target !== 'page') {
      setHidden(false);
      return;
    }

    const checkScroll = () => {
      if (position === 'bottom') {
        const remaining =
          document.documentElement.scrollHeight -
          (window.scrollY + window.innerHeight);
        setHidden(remaining <= 24);
      } else if (position === 'top') {
        setHidden(window.scrollY <= 16);
      }
    };

    checkScroll();
    window.addEventListener('scroll', checkScroll, { passive: true });
    window.addEventListener('resize', checkScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', checkScroll);
      window.removeEventListener('resize', checkScroll);
    };
  }, [autoHide, position, target]);

  const blurLayers = useMemo(() => {
    const items: Array<{ index: number; style: CSSProperties }> = [];
    const increment = 100 / layerCount;
    const curveFn = CURVE_FUNCTIONS[curve] ?? CURVE_FUNCTIONS.linear;
    const direction = DIRECTION_MAP[position];

    for (let i = 1; i <= layerCount; i++) {
      let progress = i / layerCount;
      progress = curveFn(progress);

      const blurValue = exponential
        ? Math.pow(2, progress * 4) * 0.0625 * strength
        : 0.0625 * (progress * layerCount + 1) * strength;

      const p1 = Math.round((increment * i - increment) * 10) / 10;
      const p2 = Math.round(increment * i * 10) / 10;
      const p3 = Math.round((increment * i + increment) * 10) / 10;
      const p4 = Math.round((increment * i + increment * 2) * 10) / 10;

      let maskStops = `transparent ${p1}%, black ${p2}%`;
      if (p3 <= 100) maskStops += `, black ${p3}%`;
      if (p4 <= 100) maskStops += `, transparent ${p4}%`;

      const mask = `linear-gradient(${direction}, ${maskStops})`;

      items.push({
        index: i,
        style: {
          position: 'absolute',
          inset: 0,
          maskImage: mask,
          WebkitMaskImage: mask,
          backdropFilter: `blur(${blurValue.toFixed(3)}rem)`,
          WebkitBackdropFilter: `blur(${blurValue.toFixed(3)}rem)`,
          opacity,
          pointerEvents: 'none',
        },
      });
    }

    return items;
  }, [curve, exponential, layerCount, opacity, position, strength]);

  const isVertical = position === 'top' || position === 'bottom';
  const containerStyle: CSSProperties = {
    position: target === 'page' ? 'fixed' : 'absolute',
    pointerEvents: 'none',
    zIndex,
    opacity: hidden ? 0 : 1,
    transition: 'opacity 320ms cubic-bezier(0.23, 1, 0.32, 1)',
    ...(isVertical
      ? {
          height,
          width: width ?? '100%',
          left: 0,
          right: 0,
          [position]: 0,
        }
      : {
          width: width ?? height,
          height: '100%',
          top: 0,
          bottom: 0,
          [position]: 0,
        }),
    ...style,
  };

  // Optional subtle progressive tint overlay using alpha mask
  const tintOverlayStyle: CSSProperties | undefined = tint
    ? {
        position: 'absolute',
        inset: 0,
        backgroundColor: tint,
        maskImage: `linear-gradient(${DIRECTION_MAP[position]}, transparent 0%, rgba(0,0,0,0.22) 55%, black 100%)`,
        WebkitMaskImage: `linear-gradient(${DIRECTION_MAP[position]}, transparent 0%, rgba(0,0,0,0.22) 55%, black 100%)`,
        pointerEvents: 'none',
      }
    : undefined;

  return (
    <div
      aria-hidden="true"
      className={cn('isolate overflow-hidden', className)}
      style={containerStyle}
    >
      <div className="relative h-full w-full">
        {blurLayers.map((layer) => (
          <div key={layer.index} style={layer.style} />
        ))}
        {tintOverlayStyle && <div style={tintOverlayStyle} />}
      </div>
    </div>
  );
}
