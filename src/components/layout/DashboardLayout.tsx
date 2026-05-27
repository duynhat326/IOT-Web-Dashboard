import { useState } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import Sidebar from './Sidebar';
import DashboardHeader from './DashboardHeader';
import { useRealtimeSensors } from '../../hooks/useRealtimeSensors';

const pageTitles: Record<string, string> = {
  '/app/overview': 'Tổng quan hệ thống',
  '/app/analytics': 'Phân tích & Báo cáo',
  '/app/plants': 'Quản lý cây trồng',
  '/app/devices': 'Thiết bị & Điều khiển',
  '/app/settings': 'Cài đặt hệ thống',
};

export default function DashboardLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const location = useLocation();
  const { isConnected } = useRealtimeSensors();
  const title = pageTitles[location.pathname] || 'GreenSmart';

  return (
    <div className="flex h-screen bg-[#f7f7fb] overflow-hidden">
      <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        <DashboardHeader
          title={title}
          isConnected={isConnected}
          onMenuClick={() => setSidebarOpen(true)}
        />
        <main className="flex-1 overflow-y-auto p-4 sm:p-6 lg:p-8">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
