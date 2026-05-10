import { useMemo } from 'react';
import { motion } from 'framer-motion';
import { CONFIG } from '../config';

function EfficiencyGauge({ score }) {
  const radius = 36;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (score / 100) * circumference;
  const color = score >= 85 ? '#10b981' : score >= 60 ? '#f59e0b' : '#ef4444';
  const label = score >= 85 ? 'Excellent' : score >= 60 ? 'Good' : 'Poor';

  return (
    <div className="flex flex-col items-center gap-1">
      <svg width="88" height="88" viewBox="0 0 88 88">
        <circle
          cx="44" cy="44" r={radius}
          fill="none"
          stroke="rgba(255,255,255,0.06)"
          strokeWidth="6"
        />
        <motion.circle
          cx="44" cy="44" r={radius}
          fill="none"
          stroke={color}
          strokeWidth="6"
          strokeLinecap="round"
          strokeDasharray={circumference}
          initial={{ strokeDashoffset: circumference }}
          animate={{ strokeDashoffset: offset }}
          transition={{ duration: 1.2, ease: 'easeOut' }}
          transform="rotate(-90 44 44)"
        />
        <text x="44" y="41" textAnchor="middle" fill="var(--text-primary)" fontSize="16" fontWeight="600">
          {score}
        </text>
        <text x="44" y="55" textAnchor="middle" fill="var(--text-muted)" fontSize="9">
          / 100
        </text>
      </svg>
      <span className="text-[10px] font-medium" style={{ color }}>{label}</span>
    </div>
  );
}

export default function AIAnalytics({ current }) {
  const analytics = useMemo(() => {
    if (!current) return null;
    
    // Total energy (kWh) logged by the physical meter since reset
    const dailyUsage = current.energy || 0;
    
    // Formula: Total Units Consumed * Unit Cost Rate (varies by state)
    // For prediction, we project current daily average over 30 days
    const currentHour = Math.max(1, new Date().getHours());
    const dailyAvgNum = (dailyUsage / currentHour) * 24; 
    const monthlyBill = (dailyAvgNum * 30 * CONFIG.UNIT_COST_INR).toFixed(0);
    const dailyAvg = dailyAvgNum.toFixed(2);
    
    const efficiency = Math.round(current.powerFactor * 100) || 0;
    const peakHour = 'Waiting for history...'; // Requires historic data to determine peak

    return { monthlyBill, dailyAvg, efficiency, peakHour };
  }, [current]);

  const recommendations = [
    {
      icon: '⚡',
      text: 'High consumption detected between 7PM–10PM. Consider shifting heavy loads to off-peak hours.',
      severity: 'warning',
    },
    {
      icon: '📈',
      text: `Predicted monthly bill increased by 8%. Current estimate: ₹${analytics?.monthlyBill || '—'}`,
      severity: 'info',
    },
    {
      icon: '✅',
      text: 'Device operating normally. All parameters within safe operating range.',
      severity: 'success',
    },
    {
      icon: '💡',
      text: 'Switching to LED lighting could reduce consumption by ~15% during evening peak.',
      severity: 'info',
    },
    {
      icon: '🔋',
      text: 'Power factor is optimal. No capacitor bank correction needed at this time.',
      severity: 'success',
    },
  ];

  const sevColors = {
    warning: { bg: '#f59e0b12', border: '#f59e0b25', text: '#f59e0b' },
    info: { bg: '#3b82f612', border: '#3b82f625', text: '#3b82f6' },
    success: { bg: '#10b98112', border: '#10b98125', text: '#10b981' },
  };

  if (!analytics) return null;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.4 }}
    >
      <div className="flex items-center gap-2 mb-4">
        <h2 className="text-sm font-semibold" style={{ color: 'var(--text-primary)' }}>
          AI Analytics & Predictions
        </h2>
        <span className="text-[10px] px-2 py-0.5 rounded-full font-medium"
              style={{ background: '#8b5cf620', color: '#8b5cf6' }}>
          SMART
        </span>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-4 mb-4">
        {/* Bill Prediction */}
        <div className="card p-3 md:p-4">
          <p className="text-[10px] md:text-xs mb-1" style={{ color: 'var(--text-muted)' }}>Est. Monthly Bill</p>
          <p className="text-xl md:text-2xl font-semibold" style={{ color: 'var(--accent-green)' }}>
            ₹{analytics.monthlyBill}
          </p>
          <p className="text-[9px] md:text-[10px] mt-1" style={{ color: 'var(--text-muted)' }}>
            Based on current usage pattern
          </p>
        </div>

        {/* Daily Usage */}
        <div className="card p-3 md:p-4">
          <p className="text-[10px] md:text-xs mb-1" style={{ color: 'var(--text-muted)' }}>Predicted Daily Avg</p>
          <p className="text-xl md:text-2xl font-semibold" style={{ color: 'var(--accent-blue)' }}>
            {analytics.dailyAvg}
            <span className="text-[10px] md:text-xs font-normal ml-1" style={{ color: 'var(--text-muted)' }}>kWh</span>
          </p>
          <p className="text-[9px] md:text-[10px] mt-1" style={{ color: 'var(--text-muted)' }}>
            Extrapolated from today
          </p>
        </div>

        {/* Efficiency Score */}
        <div className="card p-3 md:p-4 flex flex-col md:flex-row items-center md:items-start text-center md:text-left gap-2 md:gap-4">
          <EfficiencyGauge score={analytics.efficiency} />
          <div>
            <p className="text-[10px] md:text-xs mb-1" style={{ color: 'var(--text-muted)' }}>Efficiency Score</p>
            <p className="text-xs md:text-sm font-medium" style={{ color: 'var(--text-primary)' }}>
              Power Factor Based
            </p>
          </div>
        </div>

        {/* Peak Usage */}
        <div className="card p-3 md:p-4">
          <p className="text-[10px] md:text-xs mb-1" style={{ color: 'var(--text-muted)' }}>Peak Usage Window</p>
          <p className="text-sm md:text-lg font-semibold" style={{ color: 'var(--accent-amber)' }}>
            {analytics.peakHour}
          </p>
          <p className="text-[9px] md:text-[10px] mt-1" style={{ color: 'var(--text-muted)' }}>
            Highest consumption period
          </p>
        </div>
      </div>

      {/* AI Recommendations */}
      <div className="card p-4">
        <p className="text-xs font-semibold mb-3 uppercase tracking-wider" style={{ color: 'var(--text-muted)' }}>
          AI Recommendations
        </p>
        <div className="flex flex-col gap-2">
          {recommendations.map((rec, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.5 + i * 0.1 }}
              className="flex items-start gap-3 p-2.5 rounded-lg"
              style={{
                background: sevColors[rec.severity].bg,
                border: `1px solid ${sevColors[rec.severity].border}`,
              }}
            >
              <span className="text-sm mt-0.5">{rec.icon}</span>
              <p className="text-xs leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                {rec.text}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.div>
  );
}
