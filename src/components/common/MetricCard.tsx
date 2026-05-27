import type { ReactNode } from 'react';

interface MetricCardProps {
  title: string;
  value: string | number;
  unit: string;
  icon: ReactNode;
  iconBgColor: string;
  subtitle?: string;
}

export default function MetricCard({ title, value, unit, icon, iconBgColor, subtitle }: MetricCardProps) {
  return (
    <div className="bg-white rounded-[20px] shadow-[0_2px_12px_rgba(0,0,0,0.04)] border border-gray-100 p-5 flex items-center gap-4 transition-all duration-200 hover:shadow-[0_4px_20px_rgba(0,0,0,0.06)] fade-in">
      <div
        className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0"
        style={{ backgroundColor: iconBgColor }}
      >
        {icon}
      </div>
      <div className="min-w-0">
        <p className="text-xs text-gray-500 font-medium truncate">{title}</p>
        {subtitle && <p className="text-[10px] text-gray-400">{subtitle}</p>}
        <p className="text-2xl font-bold text-gray-900 mt-0.5">
          {value} <span className="text-sm font-semibold text-gray-500">{unit}</span>
        </p>
      </div>
    </div>
  );
}
