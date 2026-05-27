interface StatusBadgeProps {
  status: 'online' | 'offline' | 'standby' | 'warning' | 'connected';
  label?: string;
}

const statusConfig: Record<string, { bg: string; text: string; dot: string; label: string }> = {
  online: { bg: 'bg-emerald-50', text: 'text-emerald-700', dot: 'bg-emerald-500', label: 'Online' },
  connected: { bg: 'bg-emerald-50', text: 'text-emerald-700', dot: 'bg-emerald-500', label: 'Đang kết nối' },
  offline: { bg: 'bg-red-50', text: 'text-red-600', dot: 'bg-red-500', label: 'Offline' },
  standby: { bg: 'bg-amber-50', text: 'text-amber-700', dot: 'bg-amber-500', label: 'Standby' },
  warning: { bg: 'bg-amber-50', text: 'text-amber-700', dot: 'bg-amber-500', label: 'Cảnh báo' },
};

export default function StatusBadge({ status, label }: StatusBadgeProps) {
  const config = statusConfig[status] || statusConfig.offline;
  return (
    <span className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold ${config.bg} ${config.text}`}>
      <span className={`w-2 h-2 rounded-full ${config.dot} pulse-dot`} />
      {label || config.label}
    </span>
  );
}
