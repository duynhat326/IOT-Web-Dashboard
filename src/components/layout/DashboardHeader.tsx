import { Menu } from 'lucide-react';
import StatusBadge from '../common/StatusBadge';

interface DashboardHeaderProps {
  title: string;
  isConnected: boolean;
  onMenuClick: () => void;
}

function formatVietnameseDate(): string {
  const now = new Date();
  const days = ['Chủ nhật', 'Thứ Hai', 'Thứ Ba', 'Thứ Tư', 'Thứ Năm', 'Thứ Sáu', 'Thứ Bảy'];
  const hours = now.getHours().toString().padStart(2, '0');
  const minutes = now.getMinutes().toString().padStart(2, '0');
  const day = days[now.getDay()];
  const date = now.getDate();
  const month = now.getMonth() + 1;
  const year = now.getFullYear();
  return `lúc ${hours}:${minutes} ${day}, ${date} tháng ${month}, ${year}`;
}

export default function DashboardHeader({ title, isConnected, onMenuClick }: DashboardHeaderProps) {
  return (
    <header className="flex items-center justify-between px-4 sm:px-8 py-5 bg-white border-b border-gray-100">
      <div className="flex items-center gap-4">
        <button onClick={onMenuClick} className="lg:hidden text-gray-500 hover:text-gray-700">
          <Menu size={24} />
        </button>
        <div>
          <h1 className="text-xl sm:text-2xl font-bold text-gray-900">{title}</h1>
          <p className="text-xs sm:text-sm text-gray-400 mt-0.5">{formatVietnameseDate()}</p>
        </div>
      </div>
      <div className="flex items-center gap-3 sm:gap-4">
        <StatusBadge status={isConnected ? 'connected' : 'offline'} />
        <div className="w-10 h-10 rounded-full bg-emerald-500 flex items-center justify-center text-white text-sm font-bold flex-shrink-0">
          AD
        </div>
      </div>
    </header>
  );
}
