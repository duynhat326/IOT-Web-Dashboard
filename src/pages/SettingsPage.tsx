import { useState } from 'react';
import {
  Database,
  Shield,
  Radio,
  Bell,
  CheckCircle,
  XCircle,
  ExternalLink,
} from 'lucide-react';
import SettingSection from '../components/settings/SettingSection';
import ToggleSwitch from '../components/common/ToggleSwitch';
import ToastContainer from '../components/common/ToastContainer';
import { useToast } from '../hooks/useToast';
import { isSupabaseConfigured } from '../lib/supabase';

export default function SettingsPage() {
  const { toasts, addToast, removeToast } = useToast();
  const supabaseActive = isSupabaseConfigured();

  const [settings, setSettings] = useState({
    authEnabled: true,
    realtimeEnabled: true,
    heartbeatInterval: 30,
    autoReconnect: true,
    alertHighTemp: true,
    alertLowMoisture: true,
    alertDisconnect: true,
  });

  const toggleSetting = (key: keyof typeof settings) => {
    setSettings((prev) => ({ ...prev, [key]: !prev[key] }));
    addToast('Cài đặt đã được cập nhật', 'success');
  };

  return (
    <div className="space-y-6 fade-in max-w-4xl">
      <ToastContainer toasts={toasts} onRemove={removeToast} />

      {/* Supabase */}
      <SettingSection
        title="Kết nối Supabase"
        description="Thông tin kết nối cơ sở dữ liệu"
        icon={<Database size={20} className="text-emerald-600" />}
      >
        <div className="space-y-3">
          <div className="flex items-center justify-between py-2.5 px-4 bg-gray-50 rounded-xl">
            <div>
              <p className="text-sm font-medium text-gray-700">Project URL</p>
              <p className="text-xs text-gray-400 mt-0.5">
                {supabaseActive ? import.meta.env.VITE_SUPABASE_URL : 'Chưa cấu hình'}
              </p>
            </div>
            {supabaseActive ? (
              <CheckCircle size={18} className="text-emerald-500" />
            ) : (
              <XCircle size={18} className="text-gray-300" />
            )}
          </div>
          <div className="flex items-center justify-between py-2.5 px-4 bg-gray-50 rounded-xl">
            <div>
              <p className="text-sm font-medium text-gray-700">Realtime Status</p>
              <p className="text-xs text-gray-400 mt-0.5">
                {supabaseActive ? 'Đang kết nối' : 'Mock mode (dữ liệu giả lập)'}
              </p>
            </div>
            <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-semibold ${
              supabaseActive ? 'bg-emerald-50 text-emerald-700' : 'bg-amber-50 text-amber-700'
            }`}>
              <span className={`w-1.5 h-1.5 rounded-full ${supabaseActive ? 'bg-emerald-500' : 'bg-amber-500'} pulse-dot`} />
              {supabaseActive ? 'Connected' : 'Mock Mode'}
            </span>
          </div>
          <div className="flex items-center justify-between py-2.5 px-4 bg-gray-50 rounded-xl">
            <div>
              <p className="text-sm font-medium text-gray-700">Database Status</p>
              <p className="text-xs text-gray-400 mt-0.5">PostgreSQL</p>
            </div>
            {supabaseActive ? (
              <CheckCircle size={18} className="text-emerald-500" />
            ) : (
              <XCircle size={18} className="text-gray-300" />
            )}
          </div>

          {!supabaseActive && (
            <div className="bg-amber-50 border border-amber-100 rounded-xl p-4 mt-2">
              <p className="text-xs font-semibold text-amber-700 mb-1">⚠️ Chạy ở Mock Mode</p>
              <p className="text-xs text-amber-600">
                Tạo file <code className="bg-amber-100 px-1 rounded">.env</code> với VITE_SUPABASE_URL và VITE_SUPABASE_ANON_KEY để kết nối Supabase thật.
              </p>
              <a
                href="https://supabase.com/dashboard"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-xs text-amber-700 font-semibold mt-2 hover:underline"
              >
                Tạo project Supabase <ExternalLink size={12} />
              </a>
            </div>
          )}
        </div>
      </SettingSection>

      {/* Security */}
      <SettingSection
        title="Bảo mật"
        description="Cấu hình xác thực và API key"
        icon={<Shield size={20} className="text-blue-600" />}
      >
        <div className="space-y-3">
          <div className="flex items-center justify-between py-2.5 px-4 bg-gray-50 rounded-xl">
            <div>
              <p className="text-sm font-medium text-gray-700">Xác thực người dùng</p>
              <p className="text-xs text-gray-400 mt-0.5">Yêu cầu đăng nhập để truy cập dashboard</p>
            </div>
            <ToggleSwitch
              isOn={settings.authEnabled}
              onToggle={() => toggleSetting('authEnabled')}
            />
          </div>
          <div className="flex items-center justify-between py-2.5 px-4 bg-gray-50 rounded-xl">
            <div>
              <p className="text-sm font-medium text-gray-700">API Key</p>
              <p className="text-xs text-gray-400 mt-0.5">Chỉ đọc từ biến môi trường .env (anon key)</p>
            </div>
            <span className="inline-flex items-center px-2.5 py-1 rounded-full text-[11px] font-semibold bg-emerald-50 text-emerald-700">
              Bảo mật
            </span>
          </div>
        </div>
      </SettingSection>

      {/* Realtime */}
      <SettingSection
        title="Cấu hình Realtime"
        description="Thiết lập kết nối dữ liệu thời gian thực"
        icon={<Radio size={20} className="text-violet-600" />}
      >
        <div className="space-y-3">
          <div className="flex items-center justify-between py-2.5 px-4 bg-gray-50 rounded-xl">
            <div>
              <p className="text-sm font-medium text-gray-700">Realtime sensor data</p>
              <p className="text-xs text-gray-400 mt-0.5">Nhận dữ liệu cảm biến theo thời gian thực</p>
            </div>
            <ToggleSwitch
              isOn={settings.realtimeEnabled}
              onToggle={() => toggleSetting('realtimeEnabled')}
            />
          </div>
          <div className="flex items-center justify-between py-2.5 px-4 bg-gray-50 rounded-xl">
            <div>
              <p className="text-sm font-medium text-gray-700">Heartbeat interval</p>
              <p className="text-xs text-gray-400 mt-0.5">Khoảng cách kiểm tra kết nối (giây)</p>
            </div>
            <input
              type="number"
              value={settings.heartbeatInterval}
              onChange={(e) => setSettings({ ...settings, heartbeatInterval: Number(e.target.value) })}
              className="w-20 px-3 py-1.5 border border-gray-200 rounded-lg text-sm text-center focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-400"
              min={5}
              max={300}
            />
          </div>
          <div className="flex items-center justify-between py-2.5 px-4 bg-gray-50 rounded-xl">
            <div>
              <p className="text-sm font-medium text-gray-700">Auto reconnect</p>
              <p className="text-xs text-gray-400 mt-0.5">Tự động kết nối lại khi mất kết nối</p>
            </div>
            <ToggleSwitch
              isOn={settings.autoReconnect}
              onToggle={() => toggleSetting('autoReconnect')}
            />
          </div>
        </div>
      </SettingSection>

      {/* Alert Config */}
      <SettingSection
        title="Cấu hình cảnh báo"
        description="Thiết lập thông báo cảnh báo hệ thống"
        icon={<Bell size={20} className="text-amber-600" />}
      >
        <div className="space-y-3">
          <div className="flex items-center justify-between py-2.5 px-4 bg-gray-50 rounded-xl">
            <div>
              <p className="text-sm font-medium text-gray-700">Cảnh báo nhiệt độ cao</p>
              <p className="text-xs text-gray-400 mt-0.5">Thông báo khi nhiệt độ vượt ngưỡng 32°C</p>
            </div>
            <ToggleSwitch
              isOn={settings.alertHighTemp}
              onToggle={() => toggleSetting('alertHighTemp')}
            />
          </div>
          <div className="flex items-center justify-between py-2.5 px-4 bg-gray-50 rounded-xl">
            <div>
              <p className="text-sm font-medium text-gray-700">Cảnh báo độ ẩm thấp</p>
              <p className="text-xs text-gray-400 mt-0.5">Thông báo khi độ ẩm đất dưới 35%</p>
            </div>
            <ToggleSwitch
              isOn={settings.alertLowMoisture}
              onToggle={() => toggleSetting('alertLowMoisture')}
            />
          </div>
          <div className="flex items-center justify-between py-2.5 px-4 bg-gray-50 rounded-xl">
            <div>
              <p className="text-sm font-medium text-gray-700">Cảnh báo mất kết nối ESP32</p>
              <p className="text-xs text-gray-400 mt-0.5">Thông báo khi ESP32 gateway mất kết nối</p>
            </div>
            <ToggleSwitch
              isOn={settings.alertDisconnect}
              onToggle={() => toggleSetting('alertDisconnect')}
            />
          </div>
        </div>
      </SettingSection>
    </div>
  );
}
