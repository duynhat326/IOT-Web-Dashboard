// ============================================================
// GreenSmart — useDeviceControl Hook
// Quản lý trạng thái thiết bị & toggle on/off
// ============================================================

import { useState, useCallback, useEffect } from 'react';
import type { Device, GardenLog } from '../types';
import supabase from '../lib/supabase';

const DEVICE_ID = 'garden_esp32_01';
const DEVICE_COMMANDS: Record<string, { on: string; off: string }> = {
  'dev-5': { on: 'PUMP_ON', off: 'PUMP_OFF' },
  'dev-6': { on: 'LED_ON', off: 'LED_OFF' },
};

const gardenDevices: Device[] = [
  {
    id: 'dev-1',
    name: 'ESP32 Gateway',
    type: 'gateway',
    status: 'offline',
    isOn: false,
    area: 'Khu A',
    lastSeen: new Date(0).toISOString(),
  },
  {
    id: 'dev-2',
    name: 'Cảm biến DHT22',
    type: 'sensor',
    status: 'offline',
    isOn: false,
    area: 'Khu A',
    lastSeen: new Date(0).toISOString(),
  },
  {
    id: 'dev-3',
    name: 'Cảm biến độ ẩm đất',
    type: 'sensor',
    status: 'offline',
    isOn: false,
    area: 'Khu A',
    lastSeen: new Date(0).toISOString(),
  },
  {
    id: 'dev-4',
    name: 'Cảm biến ánh sáng GL5528',
    type: 'sensor',
    status: 'offline',
    isOn: false,
    area: 'Khu A',
    lastSeen: new Date(0).toISOString(),
  },
  {
    id: 'dev-5',
    name: 'Máy bơm nước',
    type: 'actuator',
    status: 'standby',
    isOn: false,
    area: 'Khu A',
    lastSeen: new Date(0).toISOString(),
  },
  {
    id: 'dev-6',
    name: 'Đèn quang hợp',
    type: 'actuator',
    status: 'standby',
    isOn: false,
    area: 'Khu A',
    lastSeen: new Date(0).toISOString(),
  },
];

function syncDevicesFromLog(devices: Device[], log: GardenLog): Device[] {
  const lastSeen = log.created_at;
  const isOnline = Date.now() - new Date(lastSeen).getTime() <= 120000;

  return devices.map((device) => {
    if (device.id === 'dev-1' || device.type === 'sensor') {
      return { ...device, status: isOnline ? 'online' : 'offline', isOn: isOnline, lastSeen };
    }

    if (device.id === 'dev-5') {
      return { ...device, status: log.pump_state ? 'online' : 'standby', isOn: Boolean(log.pump_state), lastSeen };
    }

    if (device.id === 'dev-6') {
      return { ...device, status: log.led_state ? 'online' : 'standby', isOn: Boolean(log.led_state), lastSeen };
    }

    return device;
  });
}

interface UseDeviceControlReturn {
  devices: Device[];
  toggleDevice: (deviceId: string) => Promise<void>;
  loading: string | null;
}

export function useDeviceControl(): UseDeviceControlReturn {
  const [devices, setDevices] = useState<Device[]>(gardenDevices);
  const [loading, setLoading] = useState<string | null>(null);

  useEffect(() => {
    let active = true;

    supabase
      .from('garden_logs')
      .select('*')
      .eq('device_id', DEVICE_ID)
      .order('created_at', { ascending: false })
      .limit(1)
      .maybeSingle()
      .then(({ data, error }) => {
        if (!active) return;

        if (error) {
          console.warn('Unable to load latest device state:', error);
          return;
        }

        if (data) {
          setDevices((prev) => syncDevicesFromLog(prev.length ? prev : gardenDevices, data as GardenLog));
        }
      });

    const channel = supabase
      .channel('garden-device-state')
      .on(
        'postgres_changes',
        {
          event: 'INSERT',
          schema: 'public',
          table: 'garden_logs',
          filter: `device_id=eq.${DEVICE_ID}`,
        },
        (payload) => {
          setDevices((prev) => syncDevicesFromLog(prev, payload.new as GardenLog));
        }
      )
      .subscribe();

    return () => {
      active = false;
      supabase.removeChannel(channel);
    };
  }, []);

  const toggleDevice = useCallback(
    async (deviceId: string) => {
      setLoading(deviceId);

      setDevices((prev) =>
        prev.map((d) =>
          d.id === deviceId
            ? { ...d, isOn: !d.isOn, status: !d.isOn ? 'online' : 'standby' as Device['status'] }
            : d
        )
      );

      try {
        const device = devices.find((d) => d.id === deviceId);
        const command = device && DEVICE_COMMANDS[deviceId]?.[device.isOn ? 'off' : 'on'];

        if (command) {
          await supabase.from('garden_commands').insert({
            device_id: DEVICE_ID,
            command,
          });
        }
      } catch (error) {
        console.warn('Supabase command failed, keeping local state:', error);
      }

      setLoading(null);
    },
    [devices]
  );

  return { devices, toggleDevice, loading };
}
