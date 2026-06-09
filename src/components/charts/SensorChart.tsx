import {
  ResponsiveContainer,
  ComposedChart,
  Area,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
} from 'recharts';
import type { WeeklyData } from '../../types';

interface SensorChartProps {
  data: WeeklyData[];
}

export default function SensorChart({ data }: SensorChartProps) {
  return (
    <ResponsiveContainer width="100%" height={320}>
      <ComposedChart data={data} margin={{ top: 10, right: 10, left: -10, bottom: 0 }}>
        <defs>
          <linearGradient id="humidityGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.15} />
            <stop offset="95%" stopColor="#3b82f6" stopOpacity={0.01} />
          </linearGradient>
          <linearGradient id="airHumidityGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="5%" stopColor="#8b5cf6" stopOpacity={0.12} />
            <stop offset="95%" stopColor="#8b5cf6" stopOpacity={0.01} />
          </linearGradient>
        </defs>
        <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" vertical={false} />
        <XAxis
          dataKey="day"
          axisLine={false}
          tickLine={false}
          tick={{ fill: '#9ca3af', fontSize: 13, fontWeight: 500 }}
          dy={10}
        />
        <YAxis
          axisLine={false}
          tickLine={false}
          tick={{ fill: '#9ca3af', fontSize: 12 }}
          domain={[0, 100]}
        />
        <Tooltip
          contentStyle={{
            background: '#fff',
            border: '1px solid #e5e7eb',
            borderRadius: '12px',
            boxShadow: '0 4px 12px rgba(0,0,0,0.08)',
            padding: '10px 14px',
          }}
          labelStyle={{ fontWeight: 600, color: '#374151', marginBottom: 4 }}
          formatter={(value, name) => {
            const numericValue = Number(value ?? 0);
            if (name === 'humidity') return [`${numericValue} %`, 'Độ ẩm đất'];
            if (name === 'airHumidity') return [`${numericValue} %`, 'Độ ẩm không khí'];
            return [`${numericValue} °C`, 'Nhiệt độ'];
          }}
        />
        <Legend
          verticalAlign="bottom"
          iconType="plainline"
          formatter={(value: string) => (
            <span className="text-xs text-gray-500 font-medium">
              {value === 'humidity'
                ? 'Độ ẩm đất (%)'
                : value === 'airHumidity'
                ? 'Độ ẩm không khí (%)'
                : 'Nhiệt độ (°C)'}
            </span>
          )}
        />
        <Area
          type="monotone"
          dataKey="humidity"
          stroke="#3b82f6"
          strokeWidth={2.5}
          fill="url(#humidityGrad)"
          dot={{ r: 4, fill: '#3b82f6', stroke: '#fff', strokeWidth: 2 }}
          activeDot={{ r: 6 }}
        />
        <Area
          type="monotone"
          dataKey="airHumidity"
          stroke="#8b5cf6"
          strokeWidth={2.5}
          fill="url(#airHumidityGrad)"
          dot={{ r: 4, fill: '#8b5cf6', stroke: '#fff', strokeWidth: 2 }}
          activeDot={{ r: 6 }}
        />
        <Line
          type="monotone"
          dataKey="temp"
          stroke="#f59e0b"
          strokeWidth={2}
          strokeDasharray="6 4"
          dot={{ r: 3, fill: '#f59e0b', stroke: '#fff', strokeWidth: 2 }}
          activeDot={{ r: 5 }}
        />
      </ComposedChart>
    </ResponsiveContainer>
  );
}
