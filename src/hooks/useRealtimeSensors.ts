// ============================================================
// GreenSmart — useRealtimeSensors Hook
// Subscribe dữ liệu cảm biến realtime từ Supabase
// ============================================================

import { useEffect, useId, useState } from 'react';
import type { GardenLog, Sensor } from '../types';
import supabase from '../lib/supabase';

const DEVICE_ID = 'garden_esp32_01';

interface UseRealtimeSensorsReturn {
  sensors: Sensor[];
  isConnected: boolean;
  lastUpdated: Date;
  mode: 'supabase';
}

function sensorStatus(createdAt: string): Sensor['status'] {
  return Date.now() - new Date(createdAt).getTime() > 120000 ? 'warning' : 'online';
}

function sensorsFromLog(log: GardenLog): Sensor[] {
  const updatedAt = log.created_at;
  const status = sensorStatus(updatedAt);

  return [
    {
      id: 'sensor-temperature',
      name: 'Nhiệt độ môi trường',
      type: 'temperature',
      value: Number(log.temperature ?? 0),
      unit: '°C',
      area: 'Khu A',
      status,
      updatedAt,
    },
    {
      id: 'sensor-soil',
      name: 'Độ ẩm đất',
      type: 'soil_moisture',
      value: Number(log.soil_percent ?? 0),
      unit: '%',
      area: 'Khu A',
      status,
      updatedAt,
    },
    {
      id: 'sensor-light',
      name: 'Cường độ ánh sáng',
      type: 'light',
      value: Number(log.light_percent ?? 0),
      unit: '%',
      area: 'Khu A',
      status,
      updatedAt,
    },
    {
      id: 'sensor-humidity',
      name: 'Độ ẩm không khí',
      type: 'air_humidity',
      value: Number(log.humidity ?? 0),
      unit: '%',
      area: 'Khu A',
      status,
      updatedAt,
    },
  ];
}

export function useRealtimeSensors(): UseRealtimeSensorsReturn {
  const [sensors, setSensors] = useState<Sensor[]>([]);
  const [isConnected, setIsConnected] = useState(false);
  const [lastUpdated, setLastUpdated] = useState(new Date(0));
  const mode = 'supabase' as const;
  const channelId = useId();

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
          console.warn('Unable to load latest garden log:', error);
          setIsConnected(false);
          return;
        }

        if (data) {
          setSensors(sensorsFromLog(data as GardenLog));
          setLastUpdated(new Date(data.created_at));
        } else {
          setSensors([]);
        }
      });

    const channel = supabase
      .channel(`garden-logs-realtime-${channelId}`)
      .on(
        'postgres_changes',
        {
          event: 'INSERT',
          schema: 'public',
          table: 'garden_logs',
          filter: `device_id=eq.${DEVICE_ID}`,
        },
        (payload) => {
          const data = payload.new as GardenLog;
          setSensors(sensorsFromLog(data));
          setLastUpdated(new Date(data.created_at));
        }
      )
      .subscribe((status) => {
        setIsConnected(status === 'SUBSCRIBED');
      });

    return () => {
      active = false;
      supabase.removeChannel(channel);
    };
  }, [channelId]);

  return { sensors, isConnected, lastUpdated, mode };
}
