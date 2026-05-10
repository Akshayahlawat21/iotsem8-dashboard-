import { motion, AnimatePresence } from 'framer-motion';
import useTelemetry from './hooks/useTelemetry';
import Header from './components/Header';
import MetricCard from './components/MetricCard';
import ExportControls from './components/ExportControls';
import VoltageChart from './components/charts/VoltageChart';
import CurrentChart from './components/charts/CurrentChart';
import PowerChart from './components/charts/PowerChart';
import EnergyBarChart from './components/charts/EnergyBarChart';
import WeeklyChart from './components/charts/WeeklyChart';
import BillPredictionChart from './components/charts/BillPredictionChart';
import AIAnalytics from './components/AIAnalytics';
import SmartAlerts from './components/SmartAlerts';
import ActivityTimeline from './components/ActivityTimeline';

const metrics = [
  { key: 'voltage', label: 'Voltage', unit: 'V', icon: 'voltage', color: '#3b82f6', glow: 'metric-glow--blue', dataKey: 'voltage' },
  { key: 'current', label: 'Current', unit: 'A', icon: 'current', color: '#f59e0b', glow: 'metric-glow--amber', dataKey: 'current' },
  { key: 'power', label: 'Power', unit: 'W', icon: 'power', color: '#10b981', glow: 'metric-glow--green', dataKey: 'power' },
  { key: 'energy', label: 'Energy', unit: 'kWh', icon: 'energy', color: '#8b5cf6', glow: 'metric-glow--purple', dataKey: 'energy' },
  { key: 'frequency', label: 'Frequency', unit: 'Hz', icon: 'frequency', color: '#ef4444', glow: 'metric-glow--red', dataKey: 'frequency' },
  { key: 'powerFactor', label: 'Power Factor', unit: '', icon: 'powerFactor', color: '#06b6d4', glow: 'metric-glow--cyan', dataKey: 'powerFactor' },
];

function LoadingScreen() {
  return (
    <div className="fixed inset-0 flex flex-col items-center justify-center" style={{ background: 'var(--bg-primary)' }}>
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
        className="flex flex-col items-center gap-4"
      >
        <div className="w-12 h-12 rounded-xl flex items-center justify-center"
             style={{ background: 'linear-gradient(135deg, #3b82f6, #06b6d4)' }}>
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" />
          </svg>
        </div>
        <p className="text-sm font-medium" style={{ color: 'var(--text-secondary)' }}>
          Initializing telemetry…
        </p>
        <motion.div
          className="w-32 h-1 rounded-full overflow-hidden"
          style={{ background: 'rgba(255,255,255,0.06)' }}
        >
          <motion.div
            className="h-full rounded-full"
            style={{ background: 'linear-gradient(90deg, #3b82f6, #06b6d4)' }}
            initial={{ width: '0%' }}
            animate={{ width: '100%' }}
            transition={{ duration: 1.5, ease: 'easeInOut' }}
          />
        </motion.div>
      </motion.div>
    </div>
  );
}

export default function App() {
  const { current, history, isOnline, isLoading, lastUpdated } = useTelemetry();

  if (isLoading || !current) {
    return <LoadingScreen />;
  }

  return (
    <AnimatePresence>
      <div className="min-h-screen w-full" style={{ background: 'var(--bg-primary)' }}>
        <div className="w-full h-full px-3 sm:px-4 md:px-6 lg:px-8 py-4 md:py-6">

          {/* ═══ Section 1: Header ═══ */}
          <Header isOnline={isOnline} lastUpdated={lastUpdated} />

          {/* ═══ Section 1.5: Export Controls ═══ */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 mb-5">
            <div className="flex items-center gap-2">
              <span className="text-xs" style={{ color: 'var(--text-muted)' }}>
                Last updated: {lastUpdated?.toLocaleTimeString() || '—'}
              </span>
            </div>
            <ExportControls current={current} history={history} />
          </div>

          {/* ═══ Section 2: Metric Cards ═══ */}
          <div className="dashboard-grid mb-6">
            {metrics.map((m, i) => (
              <MetricCard
                key={m.key}
                label={m.label}
                value={current[m.key]}
                unit={m.unit}
                icon={m.icon}
                color={m.color}
                glowClass={m.glow}
                history={history}
                dataKey={m.dataKey}
                index={i}
              />
            ))}
          </div>

          {/* ═══ Section 3: Real-time Charts ═══ */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="mb-6"
          >
            <h2 className="text-sm font-semibold mb-4" style={{ color: 'var(--text-primary)' }}>
              Real-time Monitoring
            </h2>
            <div className="charts-grid">
              <VoltageChart data={history} />
              <CurrentChart data={history} />
              <PowerChart data={history} />
              <EnergyBarChart />
              <WeeklyChart />
              <BillPredictionChart />
            </div>
          </motion.div>

          {/* ═══ Section 4: AI Analytics ═══ */}
          <div className="mb-6">
            <AIAnalytics current={current} />
          </div>

          {/* ═══ Section 5: Alerts & Activity ═══ */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 mb-8">
            <SmartAlerts />
            <ActivityTimeline />
          </div>

          {/* ═══ Footer ═══ */}
          <motion.footer
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
            className="text-center py-6 border-t"
            style={{ borderColor: 'var(--border-subtle)' }}
          >
            <p className="text-xs" style={{ color: 'var(--text-muted)' }}>
              AI-Powered Smart Energy Monitoring & Bill Prediction System
            </p>
            <p className="text-[10px] mt-1" style={{ color: 'var(--text-muted)' }}>
              Final Year Major Project • {new Date().getFullYear()}
            </p>
          </motion.footer>

        </div>
      </div>
    </AnimatePresence>
  );
}
