# 🔧 HƯỚNG DẪN TEST SERVO SG90 VỚI ESP32-CAM

## 📦 Chuẩn bị

### Phần cứng bạn đã có:
- ✅ ESP32-CAM
- ✅ ESP32-CAM-MB (mạch nạp)
- ✅ Servo SG90
- ✅ Breadboard
- ✅ Adapter 5V 2A
- ✅ Dây cắm
- ✅ Cáp USB Type-C

### Phần mềm cần cài:
- Arduino IDE (phiên bản 1.8.x hoặc 2.x)
- Thư viện ESP32Servo

---

## 🔌 BƯỚC 1: KẾT NỐI PHẦN CỨNG

### Sơ đồ kết nối:

```
┌─────────────────┐
│  ESP32-CAM-MB   │
│  (có ESP32-CAM  │
│   gắn vào)      │
└────────┬────────┘
         │ USB Type-C
         │ (nối với Laptop)
         │
         ├─── GND ────────┐
         │                │
         └─── GPIO 2 ─────┼─────────┐
                          │         │
                    ┌─────┴─────┐   │
                    │  Adapter  │   │
                    │  5V 2A    │   │
                    └─────┬─────┘   │
                          │         │
                          ├─── 5V  │
                          │         │
                          └─── GND │
                                    │
                          ┌─────────┴─────────┐
                          │   Servo SG90      │
                          │                   │
                          │  Đỏ (VCC) ← 5V    │
                          │  Nâu (GND) ← GND  │
                          │  Cam (Signal) ← GPIO 2 │
                          └───────────────────┘
```

### Chi tiết từng bước:

#### 1.1. Gắn ESP32-CAM vào ESP32-CAM-MB
- Cắm ESP32-CAM vào đầu cắm trên ESP32-CAM-MB
- Đảm bảo các chân tiếp xúc tốt

#### 1.2. Kết nối Servo SG90
Servo có 3 dây:
- **Dây ĐỎ (VCC)**: Nối với **5V từ Adapter**
- **Dây NÂU/ĐEN (GND)**: Nối với **GND chung**
- **Dây CAM/VÀNG (Signal)**: Nối với **GPIO 2 của ESP32-CAM**

#### 1.3. Kết nối nguồn
- **ESP32-CAM-MB**: Cắm USB Type-C vào laptop (cấp nguồn 5V cho ESP32)
- **Servo**: Cắm Adapter 5V 2A vào ổ điện
- **⚠️ QUAN TRỌNG**: Nối **GND của Adapter** với **GND của ESP32-CAM** (GND chung)

### ⚠️ Lưu ý an toàn:
- ✅ Servo SG90 cần nguồn riêng (Adapter 5V 2A) vì tiêu thụ dòng cao
- ✅ Phải nối GND chung giữa ESP32 và Adapter
- ❌ KHÔNG nối 5V của Adapter với 5V của ESP32 (chỉ nối GND)
- ✅ GPIO 2 là an toàn cho ESP32-CAM (không ảnh hưởng boot)

---

## 💻 BƯỚC 2: CÀI ĐẶT ARDUINO IDE

### 2.1. Cài Arduino IDE
- Tải về: https://www.arduino.cc/en/software
- Cài đặt phiên bản mới nhất (1.8.x hoặc 2.x)

### 2.2. Thêm ESP32 Board
1. Mở Arduino IDE
2. Vào **File → Preferences**
3. Trong **Additional Board Manager URLs**, thêm:
   ```
   https://raw.githubusercontent.com/espressif/arduino-esp32/gh-pages/package_esp32_index.json
   ```
4. Nhấn **OK**
5. Vào **Tools → Board → Boards Manager**
6. Tìm "**esp32**" và cài đặt "**esp32 by Espressif Systems**"

### 2.3. Cài thư viện ESP32Servo
1. Vào **Tools → Manage Libraries** (hoặc **Sketch → Include Library → Manage Libraries**)
2. Tìm "**ESP32Servo**"
3. Cài đặt thư viện "**ESP32Servo by Kevin Harrington**"

---

## 📝 BƯỚC 3: NẠP CODE VÀO ESP32-CAM

### 3.1. Mở file code
1. Mở file `ESP32_CAM_Servo_Test.ino` bằng Arduino IDE
2. Bạn sẽ thấy code với 3 chế độ test

### 3.2. Chọn chế độ test
Trong code, tìm dòng:
```cpp
// ===== CHỌN CHẾ ĐỘ TEST =====
// Uncomment 1 trong 3 dòng dưới đây:
#define TEST_MODE_AUTO_SWEEP      // Chế độ 1: Quét tự động
// #define TEST_MODE_GATE_SIM     // Chế độ 2: Mô phỏng cổng
// #define TEST_MODE_SERIAL       // Chế độ 3: Điều khiển qua Serial
```

**Chọn 1 trong 3 chế độ:**
- **Chế độ 1 (AUTO_SWEEP)**: Servo tự động quét từ 0° → 180° → 0° (lặp lại)
  - Để dòng `#define TEST_MODE_AUTO_SWEEP` không có `//` ở đầu
  - Thêm `//` vào đầu 2 dòng còn lại
  
- **Chế độ 2 (GATE_SIM)**: Mô phỏng cổng đóng/mở
  - Bỏ `//` ở dòng `#define TEST_MODE_GATE_SIM`
  - Thêm `//` vào đầu 2 dòng còn lại
  
- **Chế độ 3 (SERIAL)**: Điều khiển qua Serial Monitor
  - Bỏ `//` ở dòng `#define TEST_MODE_SERIAL`
  - Thêm `//` vào đầu 2 dòng còn lại

### 3.3. Cấu hình Board
1. **Tools → Board → ESP32 Arduino → AI Thinker ESP32-CAM**
2. **Tools → Upload Speed → 115200**
3. **Tools → Port → [Chọn cổng COM của ESP32-CAM-MB]**
   - Windows: COM3, COM4, COM5...
   - Mac/Linux: /dev/ttyUSB0, /dev/cu.usbserial...

### 3.4. Nạp code
1. Nhấn nút **Upload** (mũi tên →) trong Arduino IDE
2. Đợi quá trình compile và upload hoàn tất
3. Bạn sẽ thấy thông báo "**Done uploading**"

---

## 🧪 BƯỚC 4: TEST SERVO

### 4.1. Mở Serial Monitor
1. Nhấn **Tools → Serial Monitor** (hoặc Ctrl+Shift+M)
2. Chọn baud rate: **115200**
3. Bạn sẽ thấy thông tin khởi động:

```
========================================
ESP32-CAM SERVO SG90 TEST
========================================
✓ Servo đã kết nối tại GPIO 2
✓ Chế độ: [Tên chế độ bạn chọn]
========================================
```

### 4.2. Test theo từng chế độ

#### 🔄 Chế độ 1: AUTO SWEEP
- Servo sẽ tự động quét từ 0° → 180° → 0° liên tục
- Quan sát Servo quay và xem thông tin trên Serial Monitor
- **Kết quả mong đợi**: Servo quay mượt mà, không giật

#### 🚪 Chế độ 2: GATE SIMULATION
- Servo sẽ mô phỏng cổng đóng/mở:
  - **Đóng cổng (0°)**: Mô phỏng khi công nhân không tuân thủ PPE
  - **Mở cổng (90°)**: Mô phỏng khi công nhân tuân thủ PPE
- **Kết quả mong đợi**: Servo chuyển đổi giữa 2 vị trí rõ ràng

#### 🎮 Chế độ 3: SERIAL CONTROL
Bạn có thể điều khiển Servo bằng cách gõ lệnh trong Serial Monitor:

**Các lệnh:**
- Gõ số **0-180**: Servo quay đến góc đó
  - Ví dụ: Gõ `90` → Servo quay đến 90°
- Gõ **o** hoặc **O**: Mở cổng (90°)
- Gõ **c** hoặc **C**: Đóng cổng (0°)

**Cách sử dụng:**
1. Gõ lệnh vào ô input ở trên Serial Monitor
2. Nhấn Enter hoặc nút Send
3. Quan sát Servo di chuyển và xem phản hồi

**Ví dụ test:**
```
Bạn gõ: 0
→ Servo quay về 0° (đóng cổng)

Bạn gõ: 90
→ Servo quay đến 90° (mở cổng)

Bạn gõ: 180
→ Servo quay đến 180° (mở hoàn toàn)

Bạn gõ: o
→ Servo quay đến 90° (mở cổng)

Bạn gõ: c
→ Servo quay về 0° (đóng cổng)
```

---

## ✅ KIỂM TRA KẾT QUẢ

### Servo hoạt động tốt khi:
- ✅ Servo quay mượt mà, không giật
- ✅ Servo phản hồi đúng với lệnh
- ✅ Không có tiếng kêu lạ hoặc nóng bất thường
- ✅ Serial Monitor hiển thị thông tin rõ ràng

### Nếu Servo không hoạt động:
1. **Kiểm tra kết nối:**
   - Đảm bảo dây Signal nối đúng GPIO 2
   - Kiểm tra GND chung giữa ESP32 và Adapter
   - Kiểm tra Servo có nguồn 5V từ Adapter

2. **Kiểm tra nguồn:**
   - Adapter 5V 2A có hoạt động không?
   - ESP32-CAM có đèn LED sáng không?

3. **Kiểm tra code:**
   - Đã chọn đúng chế độ test chưa?
   - Đã upload code thành công chưa?
   - Serial Monitor có hiển thị thông tin không?

4. **Kiểm tra Servo:**
   - Thử đổi Servo khác (nếu có)
   - Kiểm tra Servo có bị hỏng không

---

## 🎯 BƯỚC TIẾP THEO

Sau khi test Servo thành công, bạn có thể:

1. **Tích hợp với Camera:**
   - Thêm code chụp ảnh từ ESP32-CAM
   - Gửi ảnh lên server để xử lý YOLO

2. **Kết nối với AI Model:**
   - Tạo server nhận ảnh từ ESP32-CAM
   - Chạy YOLO model để phát hiện PPE
   - Gửi lệnh điều khiển Servo về ESP32-CAM

3. **Hoàn thiện hệ thống:**
   - Thêm LED báo hiệu
   - Thêm buzzer cảnh báo
   - Tạo web dashboard giám sát

---

## 📞 HỖ TRỢ

Nếu gặp vấn đề, hãy cung cấp thông tin:
- Thông báo lỗi trên Arduino IDE (nếu có)
- Thông tin trên Serial Monitor
- Mô tả hiện tượng Servo (quay không, giật, kêu...)
- Ảnh kết nối phần cứng (nếu có thể)

---

**Chúc bạn test thành công! 🚀**
