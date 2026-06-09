import { useEffect, useState } from 'react';
import { Thermometer, Droplets, Sun, Wind, Sparkles } from 'lucide-react';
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
import MetricCard from '../components/common/MetricCard';
import DeviceControlCard from '../components/dashboard/DeviceControlCard';
import Card from '../components/common/Card';
import ToastContainer from '../components/common/ToastContainer';
import { useRealtimeSensors } from '../hooks/useRealtimeSensors';
import { useDeviceControl } from '../hooks/useDeviceControl';
import { useToast } from '../hooks/useToast';
import supabase from '../lib/supabase';
import type { GardenLog, WeeklyData } from '../types';

const DEVICE_ID = 'garden_esp32_01';

function formatTime(value: string) {
  return new Date(value).toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit' });
}

function chartFromLogs(logs: GardenLog[]): WeeklyData[] {
  return logs
    .slice()
    .reverse()
    .map((log) => ({
      day: formatTime(log.created_at),
      humidity: Number(log.soil_percent ?? 0),
      temp: Number(log.temperature ?? 0),
      airHumidity: Number(log.humidity ?? 0),
    }));
}

export default function OverviewPage() {
  const { sensors } = useRealtimeSensors();
  const { devices, toggleDevice, loading } = useDeviceControl();
  const { toasts, addToast, removeToast } = useToast();
  const [chartData, setChartData] = useState<WeeklyData[]>([]);

  useEffect(() => {
    const startDate = new Date();
    startDate.setHours(startDate.getHours() - 24);

    supabase
      .from('garden_logs')
      .select('*')
      .eq('device_id', DEVICE_ID)
      .gte('created_at', startDate.toISOString())
      .order('created_at', { ascending: false })
      .limit(48)
      .then(({ data, error }) => {
        if (error) {
          console.warn('Unable to load chart data:', error);
          return;
        }
        setChartData(chartFromLogs((data ?? []) as GardenLog[]));
      });
  }, []);

  const temp = sensors.find((s) => s.type === 'temperature');
  const moisture = sensors.find((s) => s.type === 'soil_moisture');
  const light = sensors.find((s) => s.type === 'light');
  const airHumidity = sensors.find((s) => s.type === 'air_humidity');

  const moistureValue = moisture?.value ?? 0;
  const tempValue = temp?.value ?? 0;
  const lightValue = light?.value ?? 0;
  const airHumidityValue = airHumidity?.value ?? 0;

  const recommendation = [
    moistureValue < 35 ? 'Độ ẩm đất thấp, nên bật bơm hoặc kiểm tra hệ thống tưới.' : 'Độ ẩm đất đang trong ngưỡng an toàn.',
    tempValue > 32 ? 'Nhiệt độ cao, cần tăng thông gió cho khu vực trồng.' : 'Nhiệt độ môi trường phù hợp cho cây trồng Khu A.',
    lightValue < 40 ? 'Ánh sáng thấp, có thể bật đèn hỗ trợ.' : 'Ánh sáng hiện tại đủ cho khu vực cảm biến.',
  ].join(' ');

  const handleToggle = async (id: string) => {
    const device = devices.find((d) => d.id === id);
    if (device) {
      await toggleDevice(id);
      addToast(
        `${device.name} đã ${device.isOn ? 'tắt' : 'bật'}`,
        'success'
      );
    }
  };

  return (
    <div className="space-y-6 fade-in">
      <ToastContainer toasts={toasts} onRemove={removeToast} />

      {/* Metric Cards — 4 thông số */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-5">
        <MetricCard
          title="Nhiệt độ môi trường"
          value={temp?.value ?? 28.5}
          unit="°C"
          icon={<Thermometer size={22} className="text-rose-500" />}
          iconBgColor="#fce4ec"
        />
        <MetricCard
          title="Độ ẩm đất (Khu A)"
          value={moisture?.value ?? 65}
          unit="%"
          icon={<Droplets size={22} className="text-blue-500" />}
          iconBgColor="#e3f2fd"
        />
        <MetricCard
          title="Độ ẩm không khí"
          value={airHumidity?.value ?? 60}
          unit="%"
          icon={<Wind size={22} className="text-violet-500" />}
          iconBgColor="#ede9fe"
        />
        <MetricCard
          title="Cường độ ánh sáng"
          value={light?.value ?? 850}
          unit="%"
          icon={<Sun size={22} className="text-amber-500" />}
          iconBgColor="#fff8e1"
        />
      </div>

      {/* Two columns: Devices & Chart */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 lg:gap-5">
        <DeviceControlCard
          devices={devices}
          onToggle={handleToggle}
          loading={loading}
        />

        {/* Mini Sensor Chart */}
        <Card>
          <h3 className="text-base font-bold text-gray-900 mb-4">Biểu đồ biến thiên (24 giờ)</h3>
          {chartData.length > 0 ? (
            <ResponsiveContainer width="100%" height={220}>
              <ComposedChart data={chartData} margin={{ top: 5, right: 5, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="soilGradOv" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.15} />
                    <stop offset="95%" stopColor="#3b82f6" stopOpacity={0.01} />
                  </linearGradient>
                  <linearGradient id="airGradOv" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#8b5cf6" stopOpacity={0.12} />
                    <stop offset="95%" stopColor="#8b5cf6" stopOpacity={0.01} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" vertical={false} />
                <XAxis
                  dataKey="day"
                  axisLine={false}
                  tickLine={false}
                  tick={{ fill: '#9ca3af', fontSize: 11 }}
                  dy={8}
                  interval="preserveStartEnd"
                />
                <YAxis
                  axisLine={false}
                  tickLine={false}
                  tick={{ fill: '#9ca3af', fontSize: 11 }}
                  domain={[0, 100]}
                  width={30}
                />
                <Tooltip
                  contentStyle={{
                    background: '#fff',
                    border: '1px solid #e5e7eb',
                    borderRadius: '10px',
                    boxShadow: '0 4px 12px rgba(0,0,0,0.08)',
                    padding: '8px 12px',
                    fontSize: '12px',
                  }}
                  formatter={(value, name) => {
                    const v = Number(value ?? 0);
                    if (name === 'humidity') return [`${v}%`, 'Độ ẩm đất'];
                    if (name === 'airHumidity') return [`${v}%`, 'Độ ẩm KK'];
                    return [`${v}°C`, 'Nhiệt độ'];
                  }}
                />
                <Legend
                  verticalAlign="bottom"
                  iconType="plainline"
                  iconSize={14}
                  formatter={(value: string) => (
                    <span style={{ fontSize: '11px', color: '#6b7280' }}>
                      {value === 'humidity' ? 'Đ.ẩm đất (%)' : value === 'airHumidity' ? 'Đ.ẩm KK (%)' : 'Nhiệt độ (°C)'}
                    </span>
                  )}
                />
                <Area
                  type="monotone"
                  dataKey="humidity"
                  stroke="#3b82f6"
                  strokeWidth={2}
                  fill="url(#soilGradOv)"
                  dot={false}
                  activeDot={{ r: 5 }}
                />
                <Area
                  type="monotone"
                  dataKey="airHumidity"
                  stroke="#8b5cf6"
                  strokeWidth={2}
                  fill="url(#airGradOv)"
                  dot={false}
                  activeDot={{ r: 5 }}
                />
                <Line
                  type="monotone"
                  dataKey="temp"
                  stroke="#f59e0b"
                  strokeWidth={2}
                  strokeDasharray="5 3"
                  dot={false}
                  activeDot={{ r: 4 }}
                />
              </ComposedChart>
            </ResponsiveContainer>
          ) : (
            <div className="flex items-center justify-center h-[220px] text-sm text-gray-400">
              Chưa có dữ liệu lịch sử cảm biến.
            </div>
          )}
        </Card>
      </div>

      {/* AI Recommendation */}
      <Card>
        <div className="flex items-start gap-4">
          <div className="w-10 h-10 bg-violet-50 rounded-xl flex items-center justify-center flex-shrink-0">
            <Sparkles size={20} className="text-violet-500" />
          </div>
          <div>
            <h3 className="text-sm font-bold text-gray-900 mb-1">Khuyến nghị theo cảm biến</h3>
            <p className="text-sm text-gray-500 leading-relaxed">
              Dữ liệu hiện tại: <strong className="text-gray-700">{moistureValue}% độ ẩm đất</strong>,{' '}
              <strong className="text-gray-700">{airHumidityValue}% độ ẩm không khí</strong>,{' '}
              <strong className="text-gray-700">{tempValue}°C</strong>,{' '}
              <strong className="text-gray-700">{lightValue}% ánh sáng</strong>. {recommendation}
            </p>
          </div>
        </div>
      </Card>
    </div>
  );
}
