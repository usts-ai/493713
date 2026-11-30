import React, { useEffect, useState } from 'react';
import { motion, useSpring, useTransform, useMotionValueEvent } from 'framer-motion';

interface ProgressGaugeProps {
  target?: number;
  size?: number;
  stroke?: number;
  label?: string;
}

const ProgressGauge: React.FC<ProgressGaugeProps> = ({
  target = 72,
  size = 220,
  stroke = 14,
  label = 'Progression',
}) => {
  const [display, setDisplay] = useState(0);
  const spring = useSpring(0, { stiffness: 40, damping: 20 });
  const rounded = useTransform(spring, (v) => Math.round(v));

  useMotionValueEvent(rounded, 'change', (v) => setDisplay(v));

  useEffect(() => {
    const t = setTimeout(() => spring.set(target), 400);
    return () => clearTimeout(t);
  }, [target, spring]);

  const r = (size - stroke) / 2;
  const circ = 2 * Math.PI * r;
  const offset = circ - (display / 100) * circ;

  return (
    <div className="relative flex flex-col items-center" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="rotate-[-90deg]">
        <defs>
          <linearGradient id={`gaugeGrad-${size}`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#00C9FF" />
            <stop offset="50%" stopColor="#7B1FA2" />
            <stop offset="100%" stopColor="#92FE9D" />
          </linearGradient>
          <filter id={`glow-${size}`}>
            <feGaussianBlur stdDeviation="3.5" result="coloredBlur" />
            <feMerge>
              <feMergeNode in="coloredBlur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>
        <circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          fill="none"
          stroke="rgba(255,255,255,0.06)"
          strokeWidth={stroke}
        />
        <motion.circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          fill="none"
          stroke={`url(#gaugeGrad-${size})`}
          strokeWidth={stroke}
          strokeLinecap="round"
          strokeDasharray={circ}
          animate={{ strokeDashoffset: offset }}
          transition={{ duration: 0.35, ease: 'easeOut' }}
          filter={`url(#glow-${size})`}
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className="text-4xl sm:text-5xl font-bold text-white font-[Syne] tabular-nums">
          {display}%
        </span>
        <span className="text-white/40 text-xs sm:text-sm mt-1 tracking-wide uppercase">
          {label}
        </span>
      </div>
    </div>
  );
};

export default ProgressGauge;
