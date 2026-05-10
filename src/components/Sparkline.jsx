import { LineChart, Line, ResponsiveContainer } from 'recharts';

export default function Sparkline({ data, dataKey, color = '#3b82f6', height = 32 }) {
  if (!data || data.length < 2) return null;

  // Use last 30 data points for sparkline
  const sliced = data.slice(-30);

  return (
    <ResponsiveContainer width="100%" height={height}>
      <LineChart data={sliced}>
        <Line
          type="monotone"
          dataKey={dataKey}
          stroke={color}
          strokeWidth={1.5}
          dot={false}
          isAnimationActive={false}
        />
      </LineChart>
    </ResponsiveContainer>
  );
}
