// ============================================================
// GreenSmart — useRealtimeSensors Hook
// Subscribe dữ liệu cảm biến realtime từ Supabase
// hoặc giả lập dữ liệu khi chạy mock mode
// ============================================================

import { useState, useEffect, useCallback, useRef } from 'react';
import type { Sensor } from '../types';
import { mockSensors } from '../lib/mockData';
import supabase, { isSupabaseConfigured } from '../lib/supabase';

interface UseRealtimeSensorsReturn {
  sensors: Sensor[];
  isConnected: boolean;
  lastUpdated: Date;
  mode: 'supabase' | 'mock';
}

function randomInRange(min: number, max: number, decimals = 1): number {
  const val = Math.random() * (max - min) + min;
  return parseFloat(val.toFixed(decimals));
}

export function useRealtimeSensors(): UseRealtimeSensorsReturn {
  const [sensors, setSensors] = useState<Sensor[]>(mockSensors);
  const [isConnected, setIsConnected] = useState(true);
  const [lastUpdated, setLastUpdated] = useState(new Date());
  const mode = isSupabaseConfigured() ? 'supabase' : 'mock';
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const simulateMockData = useCallback(() => {
    setSensors((prev) =>
      prev.map((sensor) => {
        let newValue = sensor.value;
        switch (sensor.type) {
          case 'temperature':
            newValue = randomInRange(26, 32);
            break;
          case 'soil_moisture':
            newValue = randomInRange(45, 80, 0);
            break;
          case 'light':
            newValue = randomInRange(300, 1000, 0);
            break;
          case 'air_humidity':
            newValue = randomInRange(55, 85, 0);
            break;
        }
        return {
          ...sensor,
          value: newValue,
          updatedAt: new Date().toISOString(),
        };
      })
    );
    setLastUpdated(new Date());
  }, []);

  useEffect(() => {
    if (mode === 'supabase' && supabase) {
      // Subscribe to realtime sensor_readings table
      const channel = supabase
        .channel('sensor-realtime')
        .on(
          'postgres_changes',
          { event: '*', schema: 'public', table: 'sensor_readings' },
          (payload) => {
            const data = payload.new as Record<string, unknown>;
            if (data) {
              setSensors((prev) =>
                prev.map((sensor) => {
                  if (sensor.type === 'temperature' && data.temperature) {
                    return { ...sensor, value: Number(data.temperature), updatedAt: new Date().toISOString() };
                  }
                  if (sensor.type === 'soil_moisture' && data.soil_moisture) {
                    return { ...sensor, value: Number(data.soil_moisture), updatedAt: new Date().toISOString() };
                  }
                  if (sensor.type === 'light' && data.light_lux) {
                    return { ...sensor, value: Number(data.light_lux), updatedAt: new Date().toISOString() };
                  }
                  if (sensor.type === 'air_humidity' && data.air_humidity) {
                    return { ...sensor, value: Number(data.air_humidity), updatedAt: new Date().toISOString() };
                  }
                  return sensor;
                })
              );
              setLastUpdated(new Date());
            }
          }
        )
        .subscribe((status) => {
          setIsConnected(status === 'SUBSCRIBED');
        });

      return () => {
        supabase!.removeChannel(channel);
      };
    } else {
      // Mock mode: simulate data every 3 seconds
      setIsConnected(true);
      intervalRef.current = setInterval(simulateMockData, 3000);

      return () => {
        if (intervalRef.current) clearInterval(intervalRef.current);
      };
    }
  }, [mode, simulateMockData]);

  return { sensors, isConnected, lastUpdated, mode };
}
