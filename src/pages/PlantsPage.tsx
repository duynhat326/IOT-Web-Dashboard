import { useEffect, useState } from 'react';
import { Plus, X } from 'lucide-react';
import PlantCard from '../components/plants/PlantCard';
import ToastContainer from '../components/common/ToastContainer';
import { useRealtimeSensors } from '../hooks/useRealtimeSensors';
import { usePlants } from '../hooks/usePlants';
import { useToast } from '../hooks/useToast';
import type { Plant, PlantInput } from '../types';

const EMPTY_FORM: PlantInput = {
  name: '',
  area: 'Khu A',
  min_moisture: 35,
  min_light: 40,
  note: '',
  emoji: '🌱',
};

const EMOJI_OPTIONS = ['🌱', '🌿', '🌵', '🌷', '🌻', '🌹', '🍅', '🌶️', '🥬', '🍓'];

export default function PlantsPage() {
  const { sensors } = useRealtimeSensors();
  const soilMoisture = sensors.find((s) => s.type === 'soil_moisture')?.value;
  const lightPercent = sensors.find((s) => s.type === 'light')?.value;

  const { plants, loading, error, addPlant, updatePlant, deletePlant } = usePlants({
    soilMoisture,
    lightPercent,
  });
  const { toasts, addToast, removeToast } = useToast();

  const [showModal, setShowModal] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState<PlantInput>(EMPTY_FORM);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (error) addToast(`Không thể tải danh sách cây: ${error}`, 'error');
  }, [error, addToast]);

  const openCreate = () => {
    setEditingId(null);
    setForm(EMPTY_FORM);
    setShowModal(true);
  };

  const openEdit = (plant: Plant) => {
    setEditingId(plant.id);
    setForm({
      name: plant.name,
      area: plant.area,
      min_moisture: plant.minMoisture,
      min_light: plant.minLight,
      note: plant.note,
      emoji: plant.emoji,
    });
    setShowModal(true);
  };

  const closeModal = () => {
    if (submitting) return;
    setShowModal(false);
    setEditingId(null);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name.trim() || submitting) return;

    setSubmitting(true);
    const payload: PlantInput = {
      ...form,
      name: form.name.trim(),
      note: form.note.trim(),
      min_moisture: clamp(form.min_moisture, 0, 100),
      min_light: clamp(form.min_light, 0, 100),
    };

    const { error } = editingId
      ? await updatePlant(editingId, payload)
      : await addPlant(payload);
    setSubmitting(false);

    if (error) {
      addToast(`Không thể lưu cây: ${error}`, 'error');
      return;
    }

    addToast(editingId ? 'Đã cập nhật cây' : 'Đã thêm cây mới', 'success');
    setShowModal(false);
    setEditingId(null);
    setForm(EMPTY_FORM);
  };

  const handleDelete = async (plant: Plant) => {
    const { error } = await deletePlant(plant.id);
    if (error) {
      addToast(`Không thể xóa: ${error}`, 'error');
      return;
    }
    addToast(`Đã xóa "${plant.name}"`, 'success');
  };

  return (
    <div className="space-y-6 fade-in">
      <ToastContainer toasts={toasts} onRemove={removeToast} />

      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm text-gray-400">
            {loading ? 'Đang tải...' : `${plants.length} cây trồng đang quản lý`}
          </p>
        </div>
        <button
          onClick={openCreate}
          className="inline-flex items-center gap-2 bg-emerald-500 hover:bg-emerald-600 text-white font-semibold px-5 py-2.5 rounded-xl transition-all duration-200 hover:shadow-lg hover:shadow-emerald-200 text-sm"
        >
          <Plus size={18} />
          Thêm cây mới
        </button>
      </div>

      {!loading && plants.length > 0 && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {plants.map((plant) => (
            <PlantCard
              key={plant.id}
              plant={plant}
              soilMoisture={soilMoisture}
              lightPercent={lightPercent}
              onEdit={openEdit}
              onDelete={handleDelete}
            />
          ))}
        </div>
      )}

      {!loading && plants.length === 0 && (
        <div className="text-center py-16">
          <p className="text-5xl mb-4">🌱</p>
          <h3 className="text-lg font-bold text-gray-900 mb-2">Chưa có cây trồng</h3>
          <p className="text-sm text-gray-400">Nhấn "Thêm cây mới" để bắt đầu quản lý vườn.</p>
        </div>
      )}

      {showModal && (
        <div className="fixed inset-0 bg-black/40 z-50 flex items-center justify-center p-4" onClick={closeModal}>
          <div
            className="bg-white rounded-3xl shadow-2xl w-full max-w-lg p-7 fade-in max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-lg font-bold text-gray-900">
                {editingId ? '✏️ Sửa thông tin cây' : '🌱 Thêm cây mới'}
              </h2>
              <button onClick={closeModal} className="text-gray-400 hover:text-gray-600" disabled={submitting}>
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">Biểu tượng</label>
                <div className="flex flex-wrap gap-2">
                  {EMOJI_OPTIONS.map((emoji) => (
                    <button
                      key={emoji}
                      type="button"
                      onClick={() => setForm({ ...form, emoji })}
                      className={`w-10 h-10 rounded-xl text-xl flex items-center justify-center transition-all ${
                        form.emoji === emoji
                          ? 'bg-emerald-100 ring-2 ring-emerald-400'
                          : 'bg-gray-50 hover:bg-gray-100'
                      }`}
                    >
                      {emoji}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">Tên cây *</label>
                <input
                  type="text"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder="VD: Cà chua, Rau muống..."
                  className="w-full px-4 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-400"
                  required
                  maxLength={80}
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
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">
                    Ngưỡng ẩm tối thiểu (%)
                  </label>
                  <input
                    type="number"
                    value={form.min_moisture}
                    onChange={(e) => setForm({ ...form, min_moisture: Number(e.target.value) })}
                    className="w-full px-4 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-400"
                    min={0}
                    max={100}
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">
                    Ngưỡng sáng tối thiểu (%)
                  </label>
                  <input
                    type="number"
                    value={form.min_light}
                    onChange={(e) => setForm({ ...form, min_light: Number(e.target.value) })}
                    className="w-full px-4 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-400"
                    min={0}
                    max={100}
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
                  maxLength={500}
                />
              </div>

              <div className="flex gap-3 pt-2">
                <button
                  type="button"
                  onClick={closeModal}
                  disabled={submitting}
                  className="flex-1 px-4 py-2.5 border border-gray-200 rounded-xl text-sm font-semibold text-gray-600 hover:bg-gray-50 transition-colors disabled:opacity-60"
                >
                  Hủy
                </button>
                <button
                  type="submit"
                  disabled={submitting || !form.name.trim()}
                  className="flex-1 bg-emerald-500 hover:bg-emerald-600 text-white font-semibold px-4 py-2.5 rounded-xl transition-all duration-200 text-sm disabled:opacity-60 disabled:cursor-not-allowed"
                >
                  {submitting ? 'Đang lưu...' : editingId ? 'Cập nhật' : 'Thêm cây'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

function clamp(n: number, min: number, max: number) {
  if (Number.isNaN(n)) return min;
  return Math.max(min, Math.min(max, n));
}
