import { motion } from 'framer-motion';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const CustomTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null;
  return (
    <div style={{
      background: '#1c1f2e',
      border: '1px solid rgba(255,255,255,0.1)',
      borderRadius: 8,
      padding: '8px 12px',
      fontSize: 12,
    }}>
      <p style={{ color: '#8b8fa3', marginBottom: 2 }}>
        {new Date(label).toLocaleTimeString()}
      </p>
      <p style={{ color: '#f59e0b', fontWeight: 600 }}>
        {payload[0].value.toFixed(2)} A
      </p>
    </div>
  );
};

export default function CurrentChart({ data }) {
  const chartData = data.slice(-60).map((d) => ({
    time: d.timestamp,
    current: d.current,
  }));

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.15 }}
      className="chart-container"
    >
      <div className="flex items-center justify-between mb-4">
        <div>
          <h3 className="text-sm font-semibold" style={{ color: 'var(--text-primary)' }}>
            Current Monitor
          </h3>
          <p className="text-xs" style={{ color: 'var(--text-muted)' }}>Amperage tracking</p>
        </div>
        <span className="text-xs px-2 py-1 rounded-md font-medium"
              style={{ background: '#f59e0b15', color: '#f59e0b' }}>
          LIVE
        </span>
      </div>
      <ResponsiveContainer width="100%" height={200}>
        <LineChart data={chartData}>
          <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" />
          <XAxis
            dataKey="time"
            tickFormatter={(t) => new Date(t).toLocaleTimeString([], { minute: '2-digit', second: '2-digit' })}
            tick={{ fontSize: 10, fill: '#5c6078' }}
            axisLine={{ stroke: 'rgba(255,255,255,0.06)' }}
            tickLine={false}
            interval="preserveStartEnd"
          />
          <YAxis
            domain={[0, 'dataMax + 2']}
            tick={{ fontSize: 10, fill: '#5c6078' }}
            axisLine={false}
            tickLine={false}
            width={35}
          />
          <Tooltip content={<CustomTooltip />} />
          <Line
            type="monotone"
            dataKey="current"
            stroke="#f59e0b"
            strokeWidth={2}
            dot={false}
            activeDot={{ r: 4, fill: '#f59e0b', stroke: '#1c1f2e', strokeWidth: 2 }}
            isAnimationActive={false}
          />
        </LineChart>
      </ResponsiveContainer>
    </motion.div>
  );
}
