import { Link } from 'react-router-dom';
import {
  Leaf,
  Activity,
  Droplets,
  BarChart3,
  Cpu,
  Cloud,
  Monitor,
  Settings,
  ArrowRight,
  ChevronRight,
  Zap,
  Shield,
} from 'lucide-react';

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-white">
      {/* ─── Header ─── */}
      <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between h-16">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 bg-emerald-500 rounded-lg flex items-center justify-center">
              <Leaf size={18} className="text-white" />
            </div>
            <span className="text-lg font-bold text-gray-900">
              Green<span className="text-emerald-500">Smart</span>
            </span>
          </div>

          <nav className="hidden md:flex items-center gap-8">
            <a href="#home" className="text-sm font-medium text-gray-600 hover:text-emerald-600 transition-colors">
              Trang chủ
            </a>
            <a href="#features" className="text-sm font-medium text-gray-600 hover:text-emerald-600 transition-colors">
              Tính năng
            </a>
            <a href="#process" className="text-sm font-medium text-gray-600 hover:text-emerald-600 transition-colors">
              Quy trình
            </a>
          </nav>

          <Link
            to="/login"
            className="bg-emerald-500 hover:bg-emerald-600 text-white text-sm font-semibold px-5 py-2.5 rounded-xl transition-all duration-200 hover:shadow-lg hover:shadow-emerald-200"
          >
            Đăng nhập
          </Link>
        </div>
      </header>

      {/* ─── Hero Section ─── */}
      <section
        id="home"
        className="relative overflow-hidden"
        style={{
          background: 'linear-gradient(135deg, #ecfdf5 0%, #d1fae5 30%, #ffffff 70%)',
        }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20 lg:py-28">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            {/* Left */}
            <div className="fade-in">
              <h1 className="text-4xl sm:text-5xl lg:text-[56px] font-extrabold leading-tight text-gray-900">
                Quản lý vườn cây
                <br />
                <span className="text-emerald-500">Bằng Công Nghệ IoT</span>
              </h1>
              <p className="mt-6 text-base sm:text-lg text-gray-500 leading-relaxed max-w-lg">
                Tự động hóa tưới tiêu, giám sát nhiệt độ, độ ẩm đất và cường độ ánh sáng theo thời gian thực.
                Giúp bạn tiết kiệm <strong className="text-gray-700">40% chi phí</strong> chăm sóc.
              </p>
              <div className="mt-8 flex flex-wrap gap-4">
                <Link
                  to="/login"
                  className="inline-flex items-center gap-2 bg-emerald-500 hover:bg-emerald-600 text-white font-semibold px-7 py-3.5 rounded-2xl transition-all duration-200 hover:shadow-lg hover:shadow-emerald-200 text-sm"
                >
                  Trải nghiệm ngay
                  <ArrowRight size={18} />
                </Link>
                <a
                  href="#features"
                  className="inline-flex items-center gap-2 bg-white border border-gray-200 text-gray-700 font-semibold px-7 py-3.5 rounded-2xl transition-all duration-200 hover:border-emerald-300 hover:text-emerald-600 text-sm"
                >
                  Tìm hiểu thêm
                </a>
              </div>

              {/* Stats */}
              <div className="mt-10 flex gap-8 sm:gap-12">
                <div>
                  <p className="text-2xl font-bold text-gray-900">24/7</p>
                  <p className="text-xs text-gray-400 mt-0.5">Giám sát liên tục</p>
                </div>
                <div>
                  <p className="text-2xl font-bold text-gray-900">40%</p>
                  <p className="text-xs text-gray-400 mt-0.5">Tiết kiệm nước</p>
                </div>
                <div>
                  <p className="text-2xl font-bold text-gray-900">3s</p>
                  <p className="text-xs text-gray-400 mt-0.5">Cập nhật realtime</p>
                </div>
              </div>
            </div>

            {/* Right - Smart Garden Illustration */}
            <div className="hidden lg:flex justify-center">
              <div className="relative w-[420px] h-[360px]">
                {/* Main dashboard mockup card */}
                <div className="absolute top-4 left-4 right-4 bottom-4 bg-white rounded-3xl shadow-2xl shadow-emerald-100/50 border border-emerald-100 p-5 overflow-hidden">
                  {/* Mini header */}
                  <div className="flex items-center gap-2 mb-4">
                    <div className="w-3 h-3 rounded-full bg-red-400" />
                    <div className="w-3 h-3 rounded-full bg-amber-400" />
                    <div className="w-3 h-3 rounded-full bg-emerald-400" />
                    <div className="ml-4 h-3 w-32 bg-gray-100 rounded-full" />
                  </div>

                  {/* Mini metric cards */}
                  <div className="grid grid-cols-3 gap-2 mb-4">
                    <div className="bg-red-50 rounded-xl p-2.5">
                      <p className="text-[8px] text-red-400">Nhiệt độ</p>
                      <p className="text-sm font-bold text-red-600">28.5°C</p>
                    </div>
                    <div className="bg-blue-50 rounded-xl p-2.5">
                      <p className="text-[8px] text-blue-400">Độ ẩm</p>
                      <p className="text-sm font-bold text-blue-600">65%</p>
                    </div>
                    <div className="bg-amber-50 rounded-xl p-2.5">
                      <p className="text-[8px] text-amber-400">Ánh sáng</p>
                      <p className="text-sm font-bold text-amber-600">850 Lux</p>
                    </div>
                  </div>

                  {/* Mini chart lines */}
                  <div className="relative h-20 mb-3">
                    <svg className="w-full h-full" viewBox="0 0 300 80" fill="none">
                      <path
                        d="M0 40 Q30 35, 60 30 Q90 25, 120 15 Q150 10, 180 12 Q210 15, 240 35 Q270 40, 300 35"
                        stroke="#3b82f6"
                        strokeWidth="2"
                        fill="none"
                      />
                      <path
                        d="M0 40 Q30 35, 60 30 Q90 25, 120 15 Q150 10, 180 12 Q210 15, 240 35 Q270 40, 300 35"
                        stroke="none"
                        fill="url(#miniGrad)"
                      />
                      <defs>
                        <linearGradient id="miniGrad" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="0%" stopColor="#3b82f6" stopOpacity="0.15" />
                          <stop offset="100%" stopColor="#3b82f6" stopOpacity="0" />
                        </linearGradient>
                      </defs>
                      <path
                        d="M0 55 Q50 52, 100 53 Q150 55, 200 50 Q250 54, 300 56"
                        stroke="#f59e0b"
                        strokeWidth="1.5"
                        strokeDasharray="4 3"
                        fill="none"
                      />
                    </svg>
                  </div>

                  {/* Mini device toggles */}
                  <div className="space-y-1.5">
                    <div className="flex items-center justify-between bg-gray-50 rounded-lg px-3 py-1.5">
                      <div className="flex items-center gap-2">
                        <Droplets size={10} className="text-blue-500" />
                        <span className="text-[9px] text-gray-600">Máy bơm</span>
                      </div>
                      <div className="w-6 h-3 bg-emerald-400 rounded-full relative">
                        <div className="absolute right-0.5 top-0.5 w-2 h-2 bg-white rounded-full" />
                      </div>
                    </div>
                    <div className="flex items-center justify-between bg-gray-50 rounded-lg px-3 py-1.5">
                      <div className="flex items-center gap-2">
                        <Zap size={10} className="text-amber-500" />
                        <span className="text-[9px] text-gray-600">Đèn LED</span>
                      </div>
                      <div className="w-6 h-3 bg-emerald-400 rounded-full relative">
                        <div className="absolute right-0.5 top-0.5 w-2 h-2 bg-white rounded-full" />
                      </div>
                    </div>
                  </div>
                </div>

                {/* Floating badges */}
                <div className="absolute -top-2 -right-2 bg-emerald-500 text-white text-[10px] font-bold px-3 py-1.5 rounded-full shadow-lg shadow-emerald-200 flex items-center gap-1">
                  <span className="w-1.5 h-1.5 bg-white rounded-full pulse-dot" />
                  LIVE
                </div>
                <div className="absolute -bottom-1 -left-1 bg-white shadow-lg rounded-2xl px-3 py-2 border border-gray-100">
                  <div className="flex items-center gap-2">
                    <div className="w-6 h-6 bg-emerald-50 rounded-lg flex items-center justify-center">
                      <Shield size={12} className="text-emerald-500" />
                    </div>
                    <div>
                      <p className="text-[9px] font-semibold text-gray-700">Hệ thống ổn định</p>
                      <p className="text-[8px] text-gray-400">Uptime 99.9%</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom wave */}
        <div className="absolute bottom-0 left-0 right-0">
          <svg viewBox="0 0 1440 80" fill="none" className="w-full">
            <path d="M0 40 Q360 80 720 40 Q1080 0 1440 40 V80 H0 Z" fill="white" />
          </svg>
        </div>
      </section>

      {/* ─── Features ─── */}
      <section id="features" className="py-16 sm:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <p className="text-sm font-semibold text-emerald-500 mb-2">TÍNH NĂNG NỔI BẬT</p>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900">
              Giải pháp toàn diện cho vườn thông minh
            </h2>
            <p className="mt-4 text-gray-500 max-w-2xl mx-auto">
              Ứng dụng công nghệ IoT hiện đại để tự động hóa và tối ưu hóa quy trình chăm sóc vườn cây.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {[
              {
                icon: <Activity size={24} className="text-emerald-600" />,
                bg: 'bg-emerald-50',
                title: 'Giám sát Realtime',
                desc: 'Theo dõi nhiệt độ, độ ẩm đất, cường độ ánh sáng theo thời gian thực từ cảm biến DHT22 & GL5528.',
              },
              {
                icon: <Droplets size={24} className="text-blue-600" />,
                bg: 'bg-blue-50',
                title: 'Tưới tiêu tự động',
                desc: 'Hệ thống tự động bật/tắt máy bơm dựa trên ngưỡng độ ẩm đất, tiết kiệm đến 40% lượng nước.',
              },
              {
                icon: <BarChart3 size={24} className="text-violet-600" />,
                bg: 'bg-violet-50',
                title: 'Phân tích dữ liệu',
                desc: 'Biểu đồ trực quan, báo cáo thống kê 7/30 ngày, hỗ trợ quyết định chăm sóc cây hiệu quả.',
              },
            ].map((feature, i) => (
              <div
                key={i}
                className="group bg-white border border-gray-100 rounded-2xl p-7 hover:border-emerald-200 hover:shadow-xl hover:shadow-emerald-50 transition-all duration-300 hover:-translate-y-1"
              >
                <div className={`w-14 h-14 ${feature.bg} rounded-2xl flex items-center justify-center mb-5 group-hover:scale-110 transition-transform duration-300`}>
                  {feature.icon}
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-2">{feature.title}</h3>
                <p className="text-sm text-gray-500 leading-relaxed">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── Process / Workflow ─── */}
      <section id="process" className="py-16 sm:py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <p className="text-sm font-semibold text-emerald-500 mb-2">QUY TRÌNH HOẠT ĐỘNG</p>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900">
              Từ cảm biến đến điều khiển
            </h2>
            <p className="mt-4 text-gray-500 max-w-2xl mx-auto">
              Dữ liệu được thu thập, truyền tải và xử lý hoàn toàn tự động trong hệ thống khép kín.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                step: '01',
                icon: <Cpu size={28} className="text-emerald-600" />,
                title: 'ESP32 Thu thập',
                desc: 'ESP32 đọc dữ liệu từ cảm biến DHT22, Soil Moisture, GL5528.',
              },
              {
                step: '02',
                icon: <Cloud size={28} className="text-blue-600" />,
                title: 'Supabase Cloud',
                desc: 'Dữ liệu được gửi lên Supabase PostgreSQL qua HTTPS/REST API.',
              },
              {
                step: '03',
                icon: <Monitor size={28} className="text-violet-600" />,
                title: 'Web Dashboard',
                desc: 'Dashboard hiển thị realtime, biểu đồ lịch sử và trạng thái thiết bị.',
              },
              {
                step: '04',
                icon: <Settings size={28} className="text-amber-600" />,
                title: 'Điều khiển',
                desc: 'Người dùng điều khiển relay, bơm, đèn, quạt từ xa qua dashboard.',
              },
            ].map((item, i) => (
              <div key={i} className="relative">
                <div className="bg-white rounded-2xl p-6 border border-gray-100 hover:shadow-lg transition-all duration-300 h-full">
                  <div className="text-emerald-200 text-4xl font-extrabold mb-4">{item.step}</div>
                  <div className="w-12 h-12 bg-gray-50 rounded-xl flex items-center justify-center mb-4">
                    {item.icon}
                  </div>
                  <h3 className="text-base font-bold text-gray-900 mb-2">{item.title}</h3>
                  <p className="text-sm text-gray-500">{item.desc}</p>
                </div>
                {i < 3 && (
                  <div className="hidden lg:flex absolute top-1/2 -right-3 transform -translate-y-1/2 z-10">
                    <ChevronRight size={20} className="text-emerald-300" />
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── Footer ─── */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 bg-emerald-500 rounded-lg flex items-center justify-center">
                <Leaf size={18} className="text-white" />
              </div>
              <span className="text-lg font-bold">
                Green<span className="text-emerald-400">Smart</span>
              </span>
            </div>
            <p className="text-sm text-gray-400">
              Đồ án môn Vạn Vật Kết Nối (IoT) — Hệ thống vườn thông minh
            </p>
            <p className="text-sm text-gray-500">
              © {new Date().getFullYear()} GreenSmart
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
