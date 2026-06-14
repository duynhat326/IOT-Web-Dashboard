import { useState } from 'react';
import { Pencil, Trash2 } from 'lucide-react';
import type { Plant } from '../../types';

interface PlantCardProps {
  plant: Plant;
  soilMoisture?: number;
  lightPercent?: number;
  onEdit?: (plant: Plant) => void;
  onDelete?: (plant: Plant) => void;
}

const healthLabels: Record<Plant['healthStatus'], { text: string; color: string; bg: string }> = {
  good: { text: 'Tốt', color: 'text-emerald-700', bg: 'bg-emerald-50' },
  needs_water: { text: 'Cần tưới', color: 'text-amber-700', bg: 'bg-amber-50' },
  low_light: { text: 'Thiếu sáng', color: 'text-orange-700', bg: 'bg-orange-50' },
  critical: { text: 'Nguy hiểm', color: 'text-red-700', bg: 'bg-red-50' },
};

export default function PlantCard({ plant, soilMoisture, lightPercent, onEdit, onDelete }: PlantCardProps) {
  const liveMoisture = Math.round(soilMoisture ?? plant.moisture);
  const liveLight = Math.round(lightPercent ?? plant.light);
  const health = healthLabels[plant.healthStatus];
  const [confirming, setConfirming] = useState(false);

  return (
    <div className="bg-white rounded-[20px] shadow-[0_2px_12px_rgba(0,0,0,0.04)] border border-gray-100 overflow-hidden transition-all duration-200 hover:shadow-[0_4px_20px_rgba(0,0,0,0.08)] hover:-translate-y-0.5 fade-in">
      <div className="h-40 bg-gradient-to-br from-emerald-50 to-green-100 flex items-center justify-center relative">
        <span className="text-6xl">{plant.emoji}</span>
        <div className="absolute top-3 right-3">
          <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-[11px] font-semibold ${health.bg} ${health.color}`}>
            {health.text}
          </span>
        </div>
        {(onEdit || onDelete) && (
          <div className="absolute top-3 left-3 flex gap-1.5">
            {onEdit && (
              <button
                onClick={() => onEdit(plant)}
                className="w-8 h-8 rounded-full bg-white/90 backdrop-blur flex items-center justify-center text-gray-500 hover:text-emerald-600 hover:bg-white shadow-sm transition-colors"
                aria-label="Sửa cây"
              >
                <Pencil size={14} />
              </button>
            )}
            {onDelete && (
              <button
                onClick={() => {
                  if (confirming) {
                    onDelete(plant);
                    setConfirming(false);
                  } else {
                    setConfirming(true);
                    setTimeout(() => setConfirming(false), 3000);
                  }
                }}
                className={`w-8 h-8 rounded-full backdrop-blur flex items-center justify-center shadow-sm transition-colors ${
                  confirming
                    ? 'bg-red-500 text-white hover:bg-red-600'
                    : 'bg-white/90 text-gray-500 hover:text-red-600 hover:bg-white'
                }`}
                aria-label={confirming ? 'Bấm lần nữa để xóa' : 'Xóa cây'}
                title={confirming ? 'Bấm lần nữa để xác nhận xóa' : 'Xóa cây'}
              >
                <Trash2 size={14} />
              </button>
            )}
          </div>
        )}
      </div>
      <div className="p-5">
        <h3 className="text-base font-bold text-gray-900">{plant.name}</h3>
        <p className="text-xs text-gray-400 mt-0.5 mb-3">📍 {plant.area}</p>

        <div className="grid grid-cols-2 gap-3">
          <div className="bg-blue-50 rounded-xl p-2.5">
            <p className="text-[10px] text-blue-500 font-medium">Độ ẩm đất</p>
            <p className="text-lg font-bold text-blue-700">{liveMoisture}%</p>
            <p className="text-[10px] text-blue-400 mt-0.5">Ngưỡng: ≥ {plant.minMoisture}%</p>
          </div>
          <div className="bg-amber-50 rounded-xl p-2.5">
            <p className="text-[10px] text-amber-500 font-medium">Ánh sáng</p>
            <p className="text-lg font-bold text-amber-700">{liveLight}%</p>
            <p className="text-[10px] text-amber-400 mt-0.5">Ngưỡng: ≥ {plant.minLight}%</p>
          </div>
        </div>

        {plant.note && (
          <p className="text-xs text-gray-400 mt-3 line-clamp-2">💡 {plant.note}</p>
        )}
      </div>
    </div>
  );
}
