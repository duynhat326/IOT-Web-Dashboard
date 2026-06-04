import { Thermometer, Droplets, Sun, Sparkles } from 'lucide-react';
import MetricCard from '../components/common/MetricCard';
import DeviceControlCard from '../components/dashboard/DeviceControlCard';
import CameraCard from '../components/dashboard/CameraCard';
import Card from '../components/common/Card';
import ToastContainer from '../components/common/ToastContainer';
import { useRealtimeSensors } from '../hooks/useRealtimeSensors';
import { useDeviceControl } from '../hooks/useDeviceControl';
import { useToast } from '../hooks/useToast';

export default function OverviewPage() {
  const { sensors } = useRealtimeSensors();
  const { devices, toggleDevice, loading } = useDeviceControl();
  const { toasts, addToast, removeToast } = useToast();

  const temp = sensors.find((s) => s.type === 'temperature');
  const moisture = sensors.find((s) => s.type === 'soil_moisture');
  const light = sensors.find((s) => s.type === 'light');

  const moistureValue = moisture?.value ?? 0;
  const tempValue = temp?.value ?? 0;
  const lightValue = light?.value ?? 0;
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

      {/* Metric Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-5">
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
          title="Cường độ ánh sáng"
          value={light?.value ?? 850}
          unit="%"
          icon={<Sun size={22} className="text-amber-500" />}
          iconBgColor="#fff8e1"
        />
      </div>

      {/* Two columns: Devices & Camera */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 lg:gap-5">
        <DeviceControlCard
          devices={devices}
          onToggle={handleToggle}
          loading={loading}
        />
        <CameraCard />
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
              <strong className="text-gray-700">{tempValue}°C</strong>,{' '}
              <strong className="text-gray-700">{lightValue}% ánh sáng</strong>. {recommendation}
            </p>
          </div>
        </div>
      </Card>
    </div>
  );
}
