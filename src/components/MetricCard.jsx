import { motion, useSpring, useTransform } from 'framer-motion';
import { useEffect, useRef } from 'react';
import Sparkline from './Sparkline';

function AnimatedNumber({ value, decimals = 1 }) {
  const spring = useSpring(0, { stiffness: 80, damping: 20 });
  const display = useTransform(spring, (v) => v.toFixed(decimals));
  const ref = useRef(null);

  useEffect(() => {
    spring.set(value);
  }, [value, spring]);

  useEffect(() => {
    const unsubscribe = display.on('change', (v) => {
      if (ref.current) ref.current.textContent = v;
    });
    return unsubscribe;
  }, [display]);

  return <span ref={ref} className="animate-number">{value.toFixed(decimals)}</span>;
}

const iconPaths = {
  voltage: 'M13 2L3 14h9l-1 8 10-12h-9l1-8z',
  current: 'M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6',
  power: 'M18.36 6.64A9 9 0 1 1 5.64 6.64M12 2v10',
  energy: 'M12 2a10 10 0 1 0 10 10H12V2z',
  frequency: 'M22 12h-4l-3 9L9 3l-3 9H2',
  powerFactor: 'M22 12A10 10 0 1 1 12 2v10z',
};

export default function MetricCard({ label, value, unit, icon, color, glowClass, history, dataKey, index }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.08 }}
      whileHover={{ y: -2, transition: { duration: 0.2 } }}
      className={`card metric-glow ${glowClass} p-4 flex flex-col justify-between`}
      style={{ minHeight: 140 }}
    >
      {/* Top Row */}
      <div className="flex items-center justify-between mb-2">
        <span className="text-xs font-medium uppercase tracking-wider" style={{ color: 'var(--text-muted)' }}>
          {label}
        </span>
        <div className="w-7 h-7 rounded-md flex items-center justify-center" style={{ background: `${color}15` }}>
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d={iconPaths[icon]} />
          </svg>
        </div>
      </div>

      {/* Value */}
      <div className="flex items-baseline gap-1.5 mb-2">
        <span className="text-2xl md:text-3xl font-semibold tracking-tight" style={{ color: 'var(--text-primary)' }}>
          <AnimatedNumber value={value} decimals={unit === 'kWh' ? 3 : unit === 'A' ? 2 : 1} />
        </span>
        <span className="text-xs font-medium" style={{ color: 'var(--text-muted)' }}>{unit}</span>
      </div>

      {/* Sparkline */}
      <Sparkline data={history} dataKey={dataKey} color={color} height={28} />
    </motion.div>
  );
}
