import { useEffect, useState } from 'react';
import {
  Cpu,
  Thermometer,
  Droplets,
  Sun,
  Zap,
  Lightbulb,
  Wifi,
  WifiOff,
  Settings2,
} from 'lucide-react';
import Card from '../components/common/Card';
import StatusBadge from '../components/common/StatusBadge';
import ToggleSwitch from '../components/common/ToggleSwitch';
import ToastContainer from '../components/common/ToastContainer';
import { useDeviceControl } from '../hooks/useDeviceControl';
import { useToast } from '../hooks/useToast';
import supabase from '../lib/supabase';
import type { ThresholdConfig, IrrigationMode, GardenConfig } from '../types';

const DEVICE_ID = 'garden_esp32_01';

const deviceIcons: Record<string, React.ReactNode> = {
  'ESP32 Gateway': <Cpu size={20} className="text-emerald-600" />,
  'Cảm biến DHT22': <Thermometer size={20} className="text-rose-500" />,
  'Cảm biến độ ẩm đất': <Droplets size={20} className="text-blue-500" />,
  'Cảm biến ánh sáng GL5528': <Sun size={20} className="text-amber-500" />,
  'Máy bơm nước': <Zap size={20} className="text-blue-600" />,
  'Đèn quang hợp': <Lightbulb size={20} className="text-amber-600" />,
};

function configToThresholds(config: GardenConfig): ThresholdConfig {
  return {
    pumpOnBelow: config.pump_on_below,
    pumpOffAbove: config.pump_off_above,
  };
}

export default function DevicesPage() {
  const { devices, toggleDevice, loading } = useDeviceControl();
  const { toasts, addToast, removeToast } = useToast();

  const [irrigationModes, setIrrigationModes] = useState<IrrigationMode[]>([
    { id: 'manual', name: 'Manual', description: 'Điều khiển thủ công bằng tay', active: false },
    { id: 'auto', name: 'Auto', description: 'Tự động theo ngưỡng độ ẩm', active: true },
  ]);

  const [thresholds, setThresholds] = useState<ThresholdConfig>({
    pumpOnBelow: 35,
    pumpOffAbove: 65,
  });
  const [savingConfig, setSavingConfig] = useState(false);

  useEffect(() => {
    let active = true;

    supabase
      .from('garden_config')
      .select('*')
      .eq('device_id', DEVICE_ID)
      .maybeSingle()
      .then(({ data, error }) => {
        if (!active) return;

        if (error) {
          console.warn('Unable to load garden config:', error);
          addToast('Không thể tải cấu hình tưới.', 'error');
          return;
        }

        if (data) {
          const config = data as GardenConfig;
          setThresholds(configToThresholds(config));
          setIrrigationModes((prev) =>
            prev.map((mode) => ({ ...mode, active: mode.id === config.irrigation_mode }))
          );
        }
      });

    return () => {
      active = false;
    };
  }, [addToast]);

  const saveGardenConfig = async (modeId: string, nextThresholds: ThresholdConfig) => {
    setSavingConfig(true);

    const { error } = await supabase.from('garden_config').upsert({
      device_id: DEVICE_ID,
      irrigation_mode: modeId,
      pump_on_below: nextThresholds.pumpOnBelow,
      pump_off_above: nextThresholds.pumpOffAbove,
      updated_at: new Date().toISOString(),
    });

    setSavingConfig(false);

    if (error) {
      console.warn('Unable to save garden config:', error);
      addToast('Không thể lưu cấu hình tưới.', 'error');
      return false;
    }

    return true;
  };

  const activeModeId = irrigationModes.find((mode) => mode.active)?.id ?? 'auto';

  const handleToggle = async (id: string) => {
    const device = devices.find((d) => d.id === id);
    if (!device) return;

    if (activeModeId !== 'manual') {
      addToast('Chuyển sang chế độ Manual để điều khiển thiết bị.', 'info');
      return;
    }

    await toggleDevice(id);
    addToast(`${device.name} đã ${device.isOn ? 'tắt' : 'bật'}`, 'success');
  };

  const handleModeChange = async (modeId: string) => {
    const previousModeId = activeModeId;

    setIrrigationModes((prev) => prev.map((mode) => ({ ...mode, active: mode.id === modeId })));

    const saved = await saveGardenConfig(modeId, thresholds);
    if (!saved) {
      setIrrigationModes((prev) => prev.map((mode) => ({ ...mode, active: mode.id === previousModeId })));
      return;
    }

    const mode = irrigationModes.find((m) => m.id === modeId);
    addToast(`Đã chuyển sang chế độ ${mode?.name}`, 'info');
  };

  const handleThresholdInput = (key: keyof ThresholdConfig, value: number) => {
    setThresholds((prev) => ({ ...prev, [key]: value }));
  };

  const handleThresholdSave = async () => {
    await saveGardenConfig(activeModeId, thresholds);
  };

  return (
    <div className="space-y-6 fade-in">
      <ToastContainer toasts={toasts} onRemove={removeToast} />

      {/* Device Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        {devices.map((device) => (
          <Card key={device.id}>
            <div className="flex items-start justify-between mb-3">
              <div className="w-10 h-10 bg-gray-50 rounded-xl flex items-center justify-center">
                {deviceIcons[device.name] || <Cpu size={20} className="text-gray-400" />}
              </div>
              <StatusBadge status={device.status} />
            </div>
            <h3 className="text-sm font-bold text-gray-900 mb-0.5">{device.name}</h3>
            <p className="text-xs text-gray-400 mb-3 capitalize">{device.type === 'actuator' ? 'Thiết bị điều khiển' : device.type === 'sensor' ? 'Cảm biến' : 'Gateway'}</p>
            <div className="flex items-center justify-between pt-3 border-t border-gray-100">
              <div className="flex items-center gap-1.5 text-xs text-gray-400">
                {device.status === 'online' ? (
                  <Wifi size={12} className="text-emerald-500" />
                ) : (
                  <WifiOff size={12} className="text-gray-400" />
                )}
                <span>{new Date(device.lastSeen).toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit' })}</span>
              </div>
              {device.type === 'actuator' && (
                <ToggleSwitch
                  isOn={device.isOn}
                  onToggle={() => handleToggle(device.id)}
                  disabled={loading === device.id}
                />
              )}
            </div>
          </Card>
        ))}
      </div>

      {/* Irrigation Mode */}
      <Card>
        <div className="flex items-center gap-3 mb-5">
          <div className="w-10 h-10 bg-blue-50 rounded-xl flex items-center justify-center">
            <Droplets size={20} className="text-blue-500" />
          </div>
          <div>
            <h3 className="text-base font-bold text-gray-900">Chế độ tưới</h3>
            <p className="text-xs text-gray-400">Chọn chế độ điều khiển hệ thống tưới</p>
          </div>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {irrigationModes.map((mode) => (
            <button
              key={mode.id}
              onClick={() => handleModeChange(mode.id)}
              disabled={savingConfig}
              className={`p-4 rounded-xl border-2 text-left transition-all duration-200 disabled:opacity-60 disabled:cursor-not-allowed ${
                mode.active
                  ? 'border-emerald-500 bg-emerald-50'
                  : 'border-gray-100 hover:border-gray-200 bg-white'
              }`}
            >
              <p className={`text-sm font-bold ${mode.active ? 'text-emerald-700' : 'text-gray-700'}`}>
                {mode.name}
              </p>
              <p className="text-xs text-gray-400 mt-1">{mode.description}</p>
            </button>
          ))}
        </div>
      </Card>

      {/* Threshold Configuration */}
      <Card>
        <div className="flex items-center gap-3 mb-5">
          <div className="w-10 h-10 bg-amber-50 rounded-xl flex items-center justify-center">
            <Settings2 size={20} className="text-amber-600" />
          </div>
          <div>
            <h3 className="text-base font-bold text-gray-900">Cấu hình ngưỡng</h3>
            <p className="text-xs text-gray-400">Thiết lập ngưỡng tự động cho thiết bị</p>
          </div>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="bg-blue-50 rounded-xl p-4">
            <label className="block text-xs font-semibold text-blue-700 mb-2">
              💧 Bật bơm khi độ ẩm đất &lt; (%)
            </label>
            <input
              type="number"
              value={thresholds.pumpOnBelow}
              onChange={(e) => handleThresholdInput('pumpOnBelow', Number(e.target.value))}
              onBlur={handleThresholdSave}
              onKeyDown={(e) => e.key === 'Enter' && handleThresholdSave()}
              disabled={savingConfig}
              className="w-full px-3 py-2 border border-blue-200 rounded-lg text-sm bg-white focus:outline-none focus:ring-2 focus:ring-blue-300 disabled:opacity-60"
            />
          </div>
          <div className="bg-blue-50 rounded-xl p-4">
            <label className="block text-xs font-semibold text-blue-700 mb-2">
              💧 Tắt bơm khi độ ẩm đất &gt; (%)
            </label>
            <input
              type="number"
              value={thresholds.pumpOffAbove}
              onChange={(e) => handleThresholdInput('pumpOffAbove', Number(e.target.value))}
              onBlur={handleThresholdSave}
              onKeyDown={(e) => e.key === 'Enter' && handleThresholdSave()}
              disabled={savingConfig}
              className="w-full px-3 py-2 border border-blue-200 rounded-lg text-sm bg-white focus:outline-none focus:ring-2 focus:ring-blue-300 disabled:opacity-60"
            />
          </div>
        </div>
      </Card>
    </div>
  );
}
