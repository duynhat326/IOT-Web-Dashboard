import { useState } from 'react';
import { Plus, X } from 'lucide-react';
import PlantCard from '../components/plants/PlantCard';
import { useRealtimeSensors } from '../hooks/useRealtimeSensors';
import type { Plant } from '../types';

export default function PlantsPage() {
  const { sensors } = useRealtimeSensors();
  const soilMoisture = sensors.find((sensor) => sensor.type === 'soil_moisture')?.value;
  const lightPercent = sensors.find((sensor) => sensor.type === 'light')?.value;
  const [plants, setPlants] = useState<Plant[]>([]);
  const [showModal, setShowModal] = useState(false);
  const [form, setForm] = useState({
    name: '',
    area: 'Khu A',
    minMoisture: 35,
    minLight: 400,
    note: '',
  });

  const handleAddPlant = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name.trim()) return;

    const newPlant: Plant = {
      id: `plant-${Date.now()}`,
      name: form.name,
      area: form.area,
      moisture: 0,
      light: 0,
      healthStatus: 'good',
      note: form.note,
      minMoisture: form.minMoisture,
      minLight: form.minLight,
      emoji: '🌱',
    };

    setPlants((prev) => [...prev, newPlant]);
    setShowModal(false);
    setForm({ name: '', area: 'Khu A', minMoisture: 35, minLight: 400, note: '' });
  };

  return (
    <div className="space-y-6 fade-in">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm text-gray-400">{plants.length} cây trồng đang quản lý</p>
        </div>
        <button
          onClick={() => setShowModal(true)}
          className="inline-flex items-center gap-2 bg-emerald-500 hover:bg-emerald-600 text-white font-semibold px-5 py-2.5 rounded-xl transition-all duration-200 hover:shadow-lg hover:shadow-emerald-200 text-sm"
        >
          <Plus size={18} />
          Thêm cây mới
        </button>
      </div>

      {/* Plant Grid */}
      {plants.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {plants.map((plant) => (
            <PlantCard key={plant.id} plant={plant} soilMoisture={soilMoisture} lightPercent={lightPercent} />
          ))}
        </div>
      ) : null}

      {/* Empty State */}
      {plants.length === 0 && (
        <div className="text-center py-16">
          <p className="text-5xl mb-4">🌱</p>
          <h3 className="text-lg font-bold text-gray-900 mb-2">Chưa có cây trồng</h3>
          <p className="text-sm text-gray-400">Nhấn "Thêm cây mới" để bắt đầu quản lý vườn.</p>
        </div>
      )}

      {/* Add Plant Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black/40 z-50 flex items-center justify-center p-4" onClick={() => setShowModal(false)}>
          <div
            className="bg-white rounded-3xl shadow-2xl w-full max-w-lg p-7 fade-in"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-lg font-bold text-gray-900">🌱 Thêm cây mới</h2>
              <button onClick={() => setShowModal(false)} className="text-gray-400 hover:text-gray-600">
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleAddPlant} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">Tên cây *</label>
                <input
                  type="text"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder="VD: Cà chua, Rau muống..."
                  className="w-full px-4 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-400"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">Khu vực</label>
                <select
                  value={form.area}
                  onChange={(e) => setForm({ ...form, area: e.target.value })}
                  className="w-full px-4 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-400 bg-white"
                >
                  <option value="Khu A">Khu A</option>
                  <option value="Khu B">Khu B</option>
                  <option value="Khu C">Khu C</option>
                </select>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">Ngưỡng ẩm tối thiểu (%)</label>
                  <input
                    type="number"
                    value={form.minMoisture}
                    onChange={(e) => setForm({ ...form, minMoisture: Number(e.target.value) })}
                    className="w-full px-4 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-400"
                    min={0}
                    max={100}
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">Ngưỡng sáng tối thiểu (%)</label>
                  <input
                    type="number"
                    value={form.minLight}
                    onChange={(e) => setForm({ ...form, minLight: Number(e.target.value) })}
                    className="w-full px-4 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-400"
                    min={0}
                    max={5000}
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">Ghi chú chăm sóc</label>
                <textarea
                  value={form.note}
                  onChange={(e) => setForm({ ...form, note: e.target.value })}
                  placeholder="VD: Tưới 2 lần/ngày, cần nhiều nắng..."
                  rows={3}
                  className="w-full px-4 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-400 resize-none"
                />
              </div>

              <div className="flex gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="flex-1 px-4 py-2.5 border border-gray-200 rounded-xl text-sm font-semibold text-gray-600 hover:bg-gray-50 transition-colors"
                >
                  Hủy
                </button>
                <button
                  type="submit"
                  className="flex-1 bg-emerald-500 hover:bg-emerald-600 text-white font-semibold px-4 py-2.5 rounded-xl transition-all duration-200 text-sm"
                >
                  Thêm cây
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
