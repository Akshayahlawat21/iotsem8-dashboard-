import { useMemo } from 'react';
import { motion } from 'framer-motion';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { generateDailyEnergy } from '../../utils/simulator';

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
      <p style={{ color: '#8b8fa3', marginBottom: 2 }}>{label}</p>
      <p style={{ color: '#8b5cf6', fontWeight: 600 }}>
        {payload[0].value.toFixed(1)} kWh
      </p>
      <p style={{ color: '#5c6078', fontSize: 11 }}>
        ₹{(payload[0].value * 7.5).toFixed(0)}
      </p>
    </div>
  );
};

export default function EnergyBarChart() {
  const data = useMemo(() => generateDailyEnergy(), []);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.25 }}
      className="chart-container"
    >
      <div className="flex items-center justify-between mb-4">
        <div>
          <h3 className="text-sm font-semibold" style={{ color: 'var(--text-primary)' }}>
            Daily Energy Usage
          </h3>
          <p className="text-xs" style={{ color: 'var(--text-muted)' }}>Last 7 days — kWh</p>
        </div>
      </div>
      <ResponsiveContainer width="100%" height={200}>
        <BarChart data={data} barCategoryGap="25%">
          <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" vertical={false} />
          <XAxis
            dataKey="day"
            tick={{ fontSize: 11, fill: '#5c6078' }}
            axisLine={{ stroke: 'rgba(255,255,255,0.06)' }}
            tickLine={false}
          />
          <YAxis
            tick={{ fontSize: 10, fill: '#5c6078' }}
            axisLine={false}
            tickLine={false}
            width={35}
          />
          <Tooltip content={<CustomTooltip />} cursor={{ fill: 'rgba(255,255,255,0.03)' }} />
          <Bar
            dataKey="energy"
            fill="#8b5cf6"
            radius={[4, 4, 0, 0]}
            maxBarSize={32}
          />
        </BarChart>
      </ResponsiveContainer>
    </motion.div>
  );
}
