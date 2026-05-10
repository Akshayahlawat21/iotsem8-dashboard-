import { motion } from 'framer-motion';

const events = [
  {
    time: 'Just now',
    action: 'Telemetry data received',
    detail: 'All 6 parameters updated successfully',
    type: 'data',
  },
  {
    time: '30 sec ago',
    action: 'AI prediction refreshed',
    detail: 'Monthly bill estimate recalculated',
    type: 'ai',
  },
  {
    time: '2 min ago',
    action: 'Peak load detected',
    detail: 'Power consumption spike — 1,842W',
    type: 'alert',
  },
  {
    time: '5 min ago',
    action: 'Device health check',
    detail: 'ESP32 module — all systems normal',
    type: 'system',
  },
  {
    time: '12 min ago',
    action: 'Cloud sync completed',
    detail: 'Blynk server — 48 data points uploaded',
    type: 'data',
  },
  {
    time: '30 min ago',
    action: 'Anomaly scan complete',
    detail: 'No irregular patterns found in voltage or current',
    type: 'ai',
  },
  {
    time: '1 hr ago',
    action: 'Session started',
    detail: 'Dashboard monitoring initialized',
    type: 'system',
  },
];

const typeColors = {
  data: '#3b82f6',
  ai: '#8b5cf6',
  alert: '#f59e0b',
  system: '#10b981',
};

export default function ActivityTimeline() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.5 }}
      className="card p-4"
    >
      <h3 className="text-sm font-semibold mb-4" style={{ color: 'var(--text-primary)' }}>
        Activity Log
      </h3>

      <div className="relative pl-8">
        {/* Vertical line */}
        <div className="timeline-line" />

        <div className="flex flex-col gap-4">
          {events.map((event, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -8 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.55 + i * 0.06 }}
              className="relative"
            >
              {/* Dot */}
              <div
                className="absolute -left-8 top-1 w-[10px] h-[10px] rounded-full border-2"
                style={{
                  borderColor: typeColors[event.type],
                  background: i === 0 ? typeColors[event.type] : 'var(--bg-card)',
                }}
              />

              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-xs font-medium" style={{ color: 'var(--text-primary)' }}>
                    {event.action}
                  </p>
                  <p className="text-[11px]" style={{ color: 'var(--text-muted)' }}>
                    {event.detail}
                  </p>
                </div>
                <span className="text-[10px] shrink-0 mt-0.5" style={{ color: 'var(--text-muted)' }}>
                  {event.time}
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.div>
  );
}
