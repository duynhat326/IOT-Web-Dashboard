import type { ReactNode } from 'react';
import Card from '../common/Card';

interface SettingSectionProps {
  title: string;
  description?: string;
  icon?: ReactNode;
  children: ReactNode;
}

export default function SettingSection({ title, description, icon, children }: SettingSectionProps) {
  return (
    <Card className="mb-6">
      <div className="flex items-start gap-3 mb-5">
        {icon && (
          <div className="w-10 h-10 rounded-xl bg-emerald-50 flex items-center justify-center flex-shrink-0 mt-0.5">
            {icon}
          </div>
        )}
        <div>
          <h3 className="text-base font-bold text-gray-900">{title}</h3>
          {description && <p className="text-sm text-gray-400 mt-0.5">{description}</p>}
        </div>
      </div>
      {children}
    </Card>
  );
}
