import Card from '../common/Card';
import ToggleSwitch from '../common/ToggleSwitch';
import { Droplets, Wind, Lightbulb } from 'lucide-react';
import type { Device } from '../../types';

interface DeviceControlCardProps {
  devices: Device[];
  onToggle: (id: string) => void;
  loading: string | null;
}

const deviceIcons: Record<string, React.ReactNode> = {
  'Máy bơm nước': <Droplets size={18} className="text-blue-500" />,
  'Quạt thông gió': <Wind size={18} className="text-gray-500" />,
  'Đèn quang hợp': <Lightbulb size={18} className="text-amber-500" />,
};

export default function DeviceControlCard({ devices, onToggle, loading }: DeviceControlCardProps) {
  const actuators = devices.filter((d) => d.type === 'actuator');

  return (
    <Card>
      <h3 className="text-base font-bold text-gray-900 mb-5">Thiết bị ngoại vi</h3>
      <div className="space-y-4">
        {actuators.map((device) => (
          <div key={device.id} className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-gray-50 flex items-center justify-center">
                {deviceIcons[device.name] || <Droplets size={18} className="text-gray-400" />}
              </div>
              <span className="text-sm font-medium text-gray-700">{device.name}</span>
            </div>
            <ToggleSwitch
              isOn={device.isOn}
              onToggle={() => onToggle(device.id)}
              disabled={loading === device.id}
            />
          </div>
        ))}
      </div>
    </Card>
  );
}
