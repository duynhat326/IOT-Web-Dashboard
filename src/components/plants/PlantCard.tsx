import type { Plant } from '../../types';

interface PlantCardProps {
  plant: Plant;
  soilMoisture?: number;
  lightPercent?: number;
}

const healthLabels: Record<Plant['healthStatus'], { text: string; color: string; bg: string }> = {
  good: { text: 'Tốt', color: 'text-emerald-700', bg: 'bg-emerald-50' },
  needs_water: { text: 'Cần tưới', color: 'text-amber-700', bg: 'bg-amber-50' },
  low_light: { text: 'Thiếu sáng', color: 'text-orange-700', bg: 'bg-orange-50' },
  critical: { text: 'Nguy hiểm', color: 'text-red-700', bg: 'bg-red-50' },
};

export default function PlantCard({ plant, soilMoisture, lightPercent }: PlantCardProps) {
  const liveMoisture = soilMoisture ?? plant.moisture;
  const liveLight = lightPercent ?? plant.light;
  const health = healthLabels[plant.healthStatus];

  return (
    <div className="bg-white rounded-[20px] shadow-[0_2px_12px_rgba(0,0,0,0.04)] border border-gray-100 overflow-hidden transition-all duration-200 hover:shadow-[0_4px_20px_rgba(0,0,0,0.08)] hover:-translate-y-0.5 fade-in">
      {/* Plant image placeholder */}
      <div className="h-40 bg-gradient-to-br from-emerald-50 to-green-100 flex items-center justify-center relative">
        <span className="text-6xl">{plant.emoji}</span>
        <div className="absolute top-3 right-3">
          <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-[11px] font-semibold ${health.bg} ${health.color}`}>
            {health.text}
          </span>
        </div>
      </div>
      <div className="p-5">
        <h3 className="text-base font-bold text-gray-900">{plant.name}</h3>
        <p className="text-xs text-gray-400 mt-0.5 mb-3">📍 {plant.area}</p>

        <div className="grid grid-cols-2 gap-3">
          <div className="bg-blue-50 rounded-xl p-2.5">
            <p className="text-[10px] text-blue-500 font-medium">Độ ẩm đất</p>
            <p className="text-lg font-bold text-blue-700">{liveMoisture}%</p>
          </div>
          <div className="bg-amber-50 rounded-xl p-2.5">
            <p className="text-[10px] text-amber-500 font-medium">Ánh sáng</p>
            <p className="text-lg font-bold text-amber-700">{liveLight}%</p>
          </div>
        </div>

        {plant.note && (
          <p className="text-xs text-gray-400 mt-3 line-clamp-2">💡 {plant.note}</p>
        )}
      </div>
    </div>
  );
}
