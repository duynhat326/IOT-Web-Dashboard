import Card from '../common/Card';
import { Play } from 'lucide-react';

export default function CameraCard() {
  return (
    <Card padding={false} className="overflow-hidden">
      <div className="p-6 pb-4">
        <h3 className="text-base font-bold text-gray-900">Camera giám sát</h3>
      </div>
      <div className="relative mx-4 mb-4 rounded-2xl overflow-hidden h-[200px] group cursor-pointer">
        {/* Garden gradient background as camera placeholder */}
        <div className="absolute inset-0 bg-gradient-to-br from-emerald-600 via-green-500 to-teal-700">
          {/* Decorative garden elements */}
          <div className="absolute bottom-0 left-0 right-0 h-1/2 bg-gradient-to-t from-emerald-900/40 to-transparent" />
          <div className="absolute bottom-4 left-6 w-8 h-16 bg-emerald-400/60 rounded-t-full" />
          <div className="absolute bottom-4 left-12 w-6 h-20 bg-green-400/50 rounded-t-full" />
          <div className="absolute bottom-4 left-20 w-10 h-14 bg-teal-400/60 rounded-t-full" />
          <div className="absolute bottom-4 right-10 w-12 h-18 bg-emerald-300/50 rounded-t-full" />
          <div className="absolute bottom-4 right-24 w-8 h-12 bg-green-300/40 rounded-t-full" />
          {/* Flowers */}
          <div className="absolute bottom-12 left-[60px] w-4 h-4 bg-rose-400/80 rounded-full" />
          <div className="absolute bottom-16 left-[90px] w-3 h-3 bg-pink-400/70 rounded-full" />
          <div className="absolute bottom-10 right-[80px] w-4 h-4 bg-red-400/70 rounded-full" />
          <div className="absolute bottom-14 right-[50px] w-3 h-3 bg-rose-300/60 rounded-full" />
          {/* Sun glow */}
          <div className="absolute top-4 right-8 w-12 h-12 bg-yellow-300/30 rounded-full blur-md" />
        </div>

        {/* Play button overlay */}
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="w-14 h-14 bg-white/25 backdrop-blur-sm rounded-full flex items-center justify-center border border-white/30 transition-transform duration-200 group-hover:scale-110">
            <Play size={24} className="text-white ml-1" fill="white" />
          </div>
        </div>

        {/* Label */}
        <div className="absolute bottom-3 left-4 right-4">
          <p className="text-white text-sm font-semibold drop-shadow-md">Khu vực A - Trực tiếp</p>
        </div>

        {/* Live indicator */}
        <div className="absolute top-3 right-3 bg-red-500 text-white text-[10px] font-bold px-2 py-0.5 rounded-md flex items-center gap-1">
          <span className="w-1.5 h-1.5 bg-white rounded-full pulse-dot" />
          LIVE
        </div>
      </div>
    </Card>
  );
}
