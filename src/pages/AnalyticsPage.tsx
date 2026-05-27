import { useState } from 'react';
import { Thermometer, Droplets, Zap, TrendingDown } from 'lucide-react';
import Card from '../components/common/Card';
import SensorChart from '../components/charts/SensorChart';
import { mockWeeklyData, mockSensorHistory } from '../lib/mockData';

type TimeFilter = '24h' | '7d' | '30d';

export default function AnalyticsPage() {
  const [timeFilter, setTimeFilter] = useState<TimeFilter>('7d');

  // Calculate averages from mock data
  const avgTemp = (mockWeeklyData.reduce((sum, d) => sum + d.temp, 0) / mockWeeklyData.length).toFixed(1);
  const avgHumidity = (mockWeeklyData.reduce((sum, d) => sum + d.humidity, 0) / mockWeeklyData.length).toFixed(0);

  const stats = [
    {
      label: 'Nhiệt độ trung bình',
      value: `${avgTemp}°C`,
      icon: <Thermometer size={18} className="text-rose-500" />,
      bg: 'bg-rose-50',
    },
    {
      label: 'Độ ẩm đất trung bình',
      value: `${avgHumidity}%`,
      icon: <Droplets size={18} className="text-blue-500" />,
      bg: 'bg-blue-50',
    },
    {
      label: 'Số lần tưới tự động',
      value: '12 lần',
      icon: <Zap size={18} className="text-amber-500" />,
      bg: 'bg-amber-50',
    },
    {
      label: 'Tiết kiệm nước',
      value: '~38%',
      icon: <TrendingDown size={18} className="text-emerald-500" />,
      bg: 'bg-emerald-50',
    },
  ];

  return (
    <div className="space-y-6 fade-in">
      {/* Time Filter */}
      <div className="flex gap-2">
        {[
          { key: '24h' as TimeFilter, label: '24 giờ' },
          { key: '7d' as TimeFilter, label: '7 ngày' },
          { key: '30d' as TimeFilter, label: '30 ngày' },
        ].map((f) => (
          <button
            key={f.key}
            onClick={() => setTimeFilter(f.key)}
            className={`px-4 py-2 rounded-xl text-sm font-semibold transition-all duration-200 ${
              timeFilter === f.key
                ? 'bg-emerald-500 text-white shadow-md shadow-emerald-200'
                : 'bg-white text-gray-500 border border-gray-200 hover:border-emerald-300'
            }`}
          >
            {f.label}
          </button>
        ))}
      </div>

      {/* Chart */}
      <Card>
        <h3 className="text-base font-bold text-gray-900 mb-5">
          Biểu đồ biến thiên Nhiệt độ & Độ ẩm ({timeFilter === '24h' ? '24 giờ qua' : timeFilter === '7d' ? '7 ngày qua' : '30 ngày qua'})
        </h3>
        <SensorChart data={mockWeeklyData} />
      </Card>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat, i) => (
          <Card key={i}>
            <div className="flex items-center gap-3">
              <div className={`w-10 h-10 ${stat.bg} rounded-xl flex items-center justify-center flex-shrink-0`}>
                {stat.icon}
              </div>
              <div>
                <p className="text-xs text-gray-400 font-medium">{stat.label}</p>
                <p className="text-lg font-bold text-gray-900">{stat.value}</p>
              </div>
            </div>
          </Card>
        ))}
      </div>

      {/* Sensor History Table */}
      <Card>
        <h3 className="text-base font-bold text-gray-900 mb-4">Lịch sử dữ liệu cảm biến</h3>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-gray-100">
                <th className="text-left py-3 px-3 text-xs font-semibold text-gray-400 uppercase tracking-wider">Thời gian</th>
                <th className="text-left py-3 px-3 text-xs font-semibold text-gray-400 uppercase tracking-wider">Khu vực</th>
                <th className="text-left py-3 px-3 text-xs font-semibold text-gray-400 uppercase tracking-wider">Nhiệt độ</th>
                <th className="text-left py-3 px-3 text-xs font-semibold text-gray-400 uppercase tracking-wider">Độ ẩm đất</th>
                <th className="text-left py-3 px-3 text-xs font-semibold text-gray-400 uppercase tracking-wider">Ánh sáng</th>
                <th className="text-left py-3 px-3 text-xs font-semibold text-gray-400 uppercase tracking-wider">Trạng thái</th>
              </tr>
            </thead>
            <tbody>
              {mockSensorHistory.map((row, i) => (
                <tr key={i} className="border-b border-gray-50 hover:bg-gray-50/50 transition-colors">
                  <td className="py-3 px-3 font-medium text-gray-700">{row.time}</td>
                  <td className="py-3 px-3 text-gray-600">{row.area}</td>
                  <td className="py-3 px-3 text-gray-600">{row.temperature}°C</td>
                  <td className="py-3 px-3 text-gray-600">{row.soilMoisture}%</td>
                  <td className="py-3 px-3 text-gray-600">{row.light} Lux</td>
                  <td className="py-3 px-3">
                    <span
                      className={`inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-semibold ${
                        row.status === 'Bình thường'
                          ? 'bg-emerald-50 text-emerald-700'
                          : 'bg-amber-50 text-amber-700'
                      }`}
                    >
                      {row.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}
