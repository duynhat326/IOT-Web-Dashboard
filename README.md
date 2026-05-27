# 🌿 GreenSmart — Hệ thống vườn thông minh IoT

Dashboard quản lý vườn thông minh cho đồ án môn **Vạn Vật Kết Nối (IoT)**.  
Giám sát nhiệt độ, độ ẩm đất, cường độ ánh sáng và điều khiển thiết bị theo thời gian thực.

---

## 🚀 Công nghệ sử dụng

| Công nghệ       | Vai trò                           |
| ---------------- | --------------------------------- |
| React 19         | UI Library                        |
| TypeScript       | Type safety                       |
| Vite             | Build tool                        |
| Tailwind CSS v4  | Styling                           |
| React Router     | Client-side routing               |
| Recharts         | Biểu đồ dữ liệu cảm biến        |
| Lucide React     | Icon library                      |
| Supabase Client  | Realtime database & auth          |

## 📦 Cài đặt & Chạy

```bash
# Clone project
git clone https://github.com/Sole-nguyen/Web_IOT.git
cd Web_IOT

# Cài đặt dependencies
npm install

# Chạy development server
npm run dev
```

Mở trình duyệt tại `http://localhost:5173`

### Tài khoản demo

- **Email:** `admin@greensmart.local`
- **Mật khẩu:** `123456`

---

## ⚙️ Cấu hình Supabase (Tùy chọn)

Dashboard hoạt động với **mock data** mặc định. Để kết nối Supabase thật:

1. Tạo project tại [supabase.com](https://supabase.com)
2. Tạo file `.env` tại root project:

```env
VITE_SUPABASE_URL=https://your-project.supabase.co
VITE_SUPABASE_ANON_KEY=your-anon-key
```

3. Chạy các SQL schema bên dưới trong Supabase SQL Editor

### Mock Mode vs Supabase Mode

- **Mock Mode**: Dữ liệu cảm biến được giả lập, thay đổi mỗi 3 giây. Không cần cấu hình gì thêm.
- **Supabase Mode**: Subscribe realtime từ bảng `sensor_readings`, ghi lệnh điều khiển vào `device_commands`.

---

## 🗄️ Schema SQL mẫu

```sql
-- Bảng dữ liệu cảm biến
create table sensor_readings (
  id uuid primary key default gen_random_uuid(),
  device_id text not null,
  area text not null,
  temperature numeric,
  air_humidity numeric,
  soil_moisture numeric,
  light_lux numeric,
  payload jsonb,
  created_at timestamptz default now()
);

-- Bảng thiết bị
create table devices (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  type text not null,
  area text,
  status text default 'offline',
  is_on boolean default false,
  last_seen timestamptz default now()
);

-- Bảng lệnh điều khiển thiết bị
create table device_commands (
  id uuid primary key default gen_random_uuid(),
  device_id uuid references devices(id),
  command text not null,
  value jsonb,
  status text default 'pending',
  created_at timestamptz default now()
);

-- Bảng cây trồng
create table plants (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  area text not null,
  min_soil_moisture numeric default 35,
  min_light_lux numeric default 400,
  note text,
  created_at timestamptz default now()
);

-- Bật Realtime cho bảng sensor_readings
alter publication supabase_realtime add table sensor_readings;
alter publication supabase_realtime add table devices;
```

---

## 📄 Các trang

| Trang              | Đường dẫn          | Mô tả                                          |
| ------------------- | ------------------- | ----------------------------------------------- |
| Landing Page        | `/`                 | Giới thiệu GreenSmart                          |
| Đăng nhập           | `/login`            | Form đăng nhập                                  |
| Tổng quan           | `/app/overview`     | Sensor metrics, thiết bị, camera, AI khuyến nghị |
| Phân tích           | `/app/analytics`    | Biểu đồ 7 ngày, thống kê, bảng lịch sử         |
| Quản lý cây         | `/app/plants`       | Grid cây trồng, thêm cây mới                    |
| Thiết bị            | `/app/devices`      | Danh sách thiết bị, chế độ tưới, ngưỡng         |
| Cài đặt             | `/app/settings`     | Supabase, bảo mật, realtime, cảnh báo           |

---

## 🔌 Kết nối ESP32

ESP32 gửi dữ liệu cảm biến lên Supabase qua HTTP POST:

```cpp
// Arduino/ESP32 example
#include <HTTPClient.h>
#include <ArduinoJson.h>

void sendSensorData(float temp, float humidity, float soilMoisture, float light) {
  HTTPClient http;
  http.begin("https://your-project.supabase.co/rest/v1/sensor_readings");
  http.addHeader("Content-Type", "application/json");
  http.addHeader("apikey", "your-anon-key");
  http.addHeader("Authorization", "Bearer your-anon-key");

  JsonDocument doc;
  doc["device_id"] = "esp32-001";
  doc["area"] = "Khu A";
  doc["temperature"] = temp;
  doc["air_humidity"] = humidity;
  doc["soil_moisture"] = soilMoisture;
  doc["light_lux"] = light;

  String json;
  serializeJson(doc, json);
  http.POST(json);
  http.end();
}
```

---

## 📝 Ghi chú

- Đây là **dashboard phục vụ đồ án môn Vạn Vật Kết Nối (IoT)**
- Phần cứng: ESP32 + DHT22 + Capacitive Soil Moisture Sensor v1.2 + GL5528 + Relay + LCD 1602
- Không hardcode Supabase secret key — chỉ dùng anon key từ `.env`
- Responsive cho Desktop, Tablet, Mobile

---

© 2026 GreenSmart — Smart Garden IoT System
