// ============================================================
// GreenSmart — useDeviceControl Hook
// Quản lý trạng thái thiết bị & toggle on/off
// ============================================================

import { useState, useCallback } from 'react';
import type { Device } from '../types';
import { mockDevices } from '../lib/mockData';
import supabase, { isSupabaseConfigured } from '../lib/supabase';

interface UseDeviceControlReturn {
  devices: Device[];
  toggleDevice: (deviceId: string) => Promise<void>;
  loading: string | null;
}

export function useDeviceControl(): UseDeviceControlReturn {
  const [devices, setDevices] = useState<Device[]>(mockDevices);
  const [loading, setLoading] = useState<string | null>(null);

  const toggleDevice = useCallback(
    async (deviceId: string) => {
      setLoading(deviceId);

      // Optimistic update
      setDevices((prev) =>
        prev.map((d) =>
          d.id === deviceId
            ? { ...d, isOn: !d.isOn, status: !d.isOn ? 'online' : 'standby' as Device['status'] }
            : d
        )
      );

      if (isSupabaseConfigured() && supabase) {
        try {
          const device = devices.find((d) => d.id === deviceId);
          if (device) {
            await supabase.from('device_commands').insert({
              device_id: deviceId,
              command: device.isOn ? 'turn_off' : 'turn_on',
              value: { target: device.name },
              status: 'pending',
            });
          }
        } catch (error) {
          console.warn('Supabase command failed, keeping local state:', error);
        }
      }

      // Simulate network delay
      await new Promise((r) => setTimeout(r, 300));
      setLoading(null);
    },
    [devices]
  );

  return { devices, toggleDevice, loading };
}
