// ============================================================
// GreenSmart — usePlants Hook
// CRUD + realtime cho bảng public.plants
// ============================================================

import { useCallback, useEffect, useState } from 'react';
import supabase from '../lib/supabase';
import { useAuth } from '../contexts/AuthContext';
import type { Plant, PlantInput, PlantRow } from '../types';

interface UsePlantsArgs {
  soilMoisture?: number;
  lightPercent?: number;
}

interface UsePlantsReturn {
  plants: Plant[];
  loading: boolean;
  error: string | null;
  addPlant: (input: PlantInput) => Promise<{ error: string | null }>;
  updatePlant: (id: string, input: Partial<PlantInput>) => Promise<{ error: string | null }>;
  deletePlant: (id: string) => Promise<{ error: string | null }>;
}

function computeHealth(
  minMoisture: number,
  minLight: number,
  moisture: number,
  light: number
): Plant['healthStatus'] {
  const moistureLow = moisture < minMoisture;
  const lightLow = light < minLight;
  if (moistureLow && lightLow) return 'critical';
  if (moistureLow) return 'needs_water';
  if (lightLow) return 'low_light';
  return 'good';
}

function rowToPlant(row: PlantRow, moisture: number, light: number): Plant {
  return {
    id: row.id,
    name: row.name,
    area: row.area,
    moisture,
    light,
    healthStatus: computeHealth(row.min_moisture, row.min_light, moisture, light),
    note: row.note,
    minMoisture: row.min_moisture,
    minLight: row.min_light,
    emoji: row.emoji,
  };
}

export function usePlants({ soilMoisture, lightPercent }: UsePlantsArgs = {}): UsePlantsReturn {
  const { user } = useAuth();
  const [rows, setRows] = useState<PlantRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const moisture = Math.round(soilMoisture ?? 0);
  const light = Math.round(lightPercent ?? 0);

  useEffect(() => {
    if (!user) {
      setRows([]);
      setLoading(false);
      return;
    }

    let active = true;
    setLoading(true);
    setError(null);

    supabase
      .from('plants')
      .select('*')
      .eq('user_id', user.id)
      .order('created_at', { ascending: true })
      .then(({ data, error }) => {
        if (!active) return;

        if (error) {
          setError(error.message);
          setLoading(false);
          return;
        }

        setRows((data ?? []) as PlantRow[]);
        setLoading(false);
      });

    const channel = supabase
      .channel(`plants-${user.id}`)
      .on(
        'postgres_changes',
        {
          event: '*',
          schema: 'public',
          table: 'plants',
          filter: `user_id=eq.${user.id}`,
        },
        (payload) => {
          setRows((prev) => {
            if (payload.eventType === 'INSERT') {
              const next = payload.new as PlantRow;
              if (prev.some((r) => r.id === next.id)) return prev;
              return [...prev, next];
            }
            if (payload.eventType === 'UPDATE') {
              const next = payload.new as PlantRow;
              return prev.map((r) => (r.id === next.id ? next : r));
            }
            if (payload.eventType === 'DELETE') {
              const oldRow = payload.old as PlantRow;
              return prev.filter((r) => r.id !== oldRow.id);
            }
            return prev;
          });
        }
      )
      .subscribe();

    return () => {
      active = false;
      supabase.removeChannel(channel);
    };
  }, [user]);

  const addPlant = useCallback(
    async (input: PlantInput) => {
      if (!user) return { error: 'Bạn cần đăng nhập để thêm cây.' };
      const { error } = await supabase.from('plants').insert({
        user_id: user.id,
        name: input.name,
        area: input.area,
        min_moisture: input.min_moisture,
        min_light: input.min_light,
        note: input.note,
        emoji: input.emoji,
      });
      return { error: error ? error.message : null };
    },
    [user]
  );

  const updatePlant = useCallback(
    async (id: string, input: Partial<PlantInput>) => {
      if (!user) return { error: 'Bạn cần đăng nhập.' };
      const { error } = await supabase
        .from('plants')
        .update(input)
        .eq('id', id)
        .eq('user_id', user.id);
      return { error: error ? error.message : null };
    },
    [user]
  );

  const deletePlant = useCallback(
    async (id: string) => {
      if (!user) return { error: 'Bạn cần đăng nhập.' };
      const { error } = await supabase
        .from('plants')
        .delete()
        .eq('id', id)
        .eq('user_id', user.id);
      return { error: error ? error.message : null };
    },
    [user]
  );

  const plants = rows.map((row) => rowToPlant(row, moisture, light));

  return { plants, loading, error, addPlant, updatePlant, deletePlant };
}
