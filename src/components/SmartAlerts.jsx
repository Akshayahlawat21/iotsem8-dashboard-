import { motion } from 'framer-motion';

const alerts = [
  {
    type: 'warning',
    title: 'Peak Consumption Alert',
    message: 'Power consumption exceeded 2000W threshold at 8:42 PM.',
    time: '2 min ago',
  },
  {
    type: 'info',
    title: 'Bill Forecast Updated',
    message: 'Predicted monthly bill revised to ₹1,847 based on last 7 days usage.',
    time: '15 min ago',
  },
  {
    type: 'success',
    title: 'Anomaly Check Passed',
    message: 'No irregular consumption patterns detected in the last 24 hours.',
    time: '1 hr ago',
  },
  {
    type: 'warning',
    title: 'Voltage Fluctuation',
    message: 'Minor voltage sag detected (218V). Grid stabilized within 3 seconds.',
    time: '3 hr ago',
  },
];

const typeStyles = {
  warning: {
    bg: '#f59e0b10',
    border: '#f59e0b20',
    dot: '#f59e0b',
    icon: (
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#f59e0b" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z" />
        <line x1="12" y1="9" x2="12" y2="13" />
        <line x1="12" y1="17" x2="12.01" y2="17" />
      </svg>
    ),
  },
  info: {
    bg: '#3b82f610',
    border: '#3b82f620',
    dot: '#3b82f6',
    icon: (
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#3b82f6" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="10" />
        <line x1="12" y1="16" x2="12" y2="12" />
        <line x1="12" y1="8" x2="12.01" y2="8" />
      </svg>
    ),
  },
  success: {
    bg: '#10b98110',
    border: '#10b98120',
    dot: '#10b981',
    icon: (
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#10b981" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
        <polyline points="22 4 12 14.01 9 11.01" />
      </svg>
    ),
  },
};

export default function SmartAlerts() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.45 }}
      className="card p-4"
    >
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-sm font-semibold" style={{ color: 'var(--text-primary)' }}>
          Smart Alerts
        </h3>
        <span className="text-[10px] px-2 py-0.5 rounded-full"
              style={{ background: 'rgba(255,255,255,0.06)', color: 'var(--text-muted)' }}>
          {alerts.length} alerts
        </span>
      </div>

      <div className="flex flex-col gap-2">
        {alerts.map((alert, i) => {
          const style = typeStyles[alert.type];
          return (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -8 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.5 + i * 0.08 }}
              className="flex items-start gap-3 p-3 rounded-lg"
              style={{ background: style.bg, border: `1px solid ${style.border}` }}
            >
              <div className="mt-0.5 shrink-0">{style.icon}</div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between gap-2 mb-0.5">
                  <span className="text-xs font-medium" style={{ color: 'var(--text-primary)' }}>
                    {alert.title}
                  </span>
                  <span className="text-[10px] shrink-0" style={{ color: 'var(--text-muted)' }}>
                    {alert.time}
                  </span>
                </div>
                <p className="text-[11px] leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                  {alert.message}
                </p>
              </div>
            </motion.div>
          );
        })}
      </div>
    </motion.div>
  );
}
