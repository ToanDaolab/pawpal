/*
 * ========================================
 * ESP32-CAM SERVO SG90 TEST
 * ========================================
 * Đồ án: Hệ thống giám sát trang bị bảo hộ
 * Mục đích: Test kết nối và điều khiển Servo SG90
 * 
 * KẾT NỐI PHẦN CỨNG:
 * -------------------
 * Servo SG90:
 *   - Dây Cam/Vàng (Signal) → GPIO 2 của ESP32-CAM
 *   - Dây Đỏ (VCC)         → 5V từ Adapter
 *   - Dây Nâu/Đen (GND)    → GND chung với ESP32-CAM
 * 
 * Nguồn:
 *   - ESP32-CAM-MB: Cấp nguồn qua USB Type-C từ laptop
 *   - Servo: Cấp nguồn từ Adapter 5V 2A
 *   - ⚠️ QUAN TRỌNG: Nối GND của ESP32 và Adapter lại với nhau!
 * 
 * CHẾ ĐỘ TEST:
 * ------------
 * 1. AUTO SWEEP: Servo quét từ 0° → 180° → 0° (lặp lại)
 * 2. GATE SIMULATION: Mô phỏng cổng đóng/mở (0° ↔ 90°)
 * 3. SERIAL CONTROL: Điều khiển qua Serial Monitor
 *    - Gõ số 0-180: Servo quay đến góc đó
 *    - Gõ 'o' hoặc 'O': Mở cổng (90°)
 *    - Gõ 'c' hoặc 'C': Đóng cổng (0°)
 * 
 * ========================================
 */

#include <ESP32Servo.h>

// ===== CẤU HÌNH =====
#define SERVO_PIN 2           // GPIO 2 (an toàn cho ESP32-CAM)
#define GATE_OPEN_ANGLE 90    // Góc mở cổng (độ)
#define GATE_CLOSE_ANGLE 0    // Góc đóng cổng (độ)
#define SWEEP_DELAY 15        // Delay giữa mỗi bước quét (ms)
#define GATE_DELAY 2000       // Delay giữa đóng/mở cổng (ms)

// ===== CHỌN CHẾ ĐỘ TEST =====
// Uncomment 1 trong 3 dòng dưới đây:
#define TEST_MODE_AUTO_SWEEP      // Chế độ 1: Quét tự động
// #define TEST_MODE_GATE_SIM     // Chế độ 2: Mô phỏng cổng
// #define TEST_MODE_SERIAL       // Chế độ 3: Điều khiển qua Serial

// ===== KHỞI TẠO =====
Servo myServo;
int currentAngle = 0;

void setup() {
  // Khởi tạo Serial
  Serial.begin(115200);
  delay(1000);
  
  Serial.println("\n\n========================================");
  Serial.println("ESP32-CAM SERVO SG90 TEST");
  Serial.println("========================================");
  
  // Khởi tạo Servo
  ESP32PWM::allocateTimer(0);
  ESP32PWM::allocateTimer(1);
  ESP32PWM::allocateTimer(2);
  ESP32PWM::allocateTimer(3);
  
  myServo.setPeriodHertz(50);    // Tần số PWM 50Hz cho Servo
  myServo.attach(SERVO_PIN, 500, 2400); // Gắn Servo vào GPIO 2
  
  Serial.print("✓ Servo đã kết nối tại GPIO ");
  Serial.println(SERVO_PIN);
  
  // Đưa Servo về vị trí ban đầu
  myServo.write(0);
  currentAngle = 0;
  delay(500);
  
  // Hiển thị chế độ test
  #ifdef TEST_MODE_AUTO_SWEEP
    Serial.println("✓ Chế độ: AUTO SWEEP (Quét tự động 0° → 180°)");
    Serial.println("  Servo sẽ quét liên tục...\n");
  #endif
  
  #ifdef TEST_MODE_GATE_SIM
    Serial.println("✓ Chế độ: GATE SIMULATION (Mô phỏng cổng)");
    Serial.println("  Servo sẽ đóng/mở cổng liên tục...\n");
  #endif
  
  #ifdef TEST_MODE_SERIAL
    Serial.println("✓ Chế độ: SERIAL CONTROL (Điều khiển qua Serial)");
    Serial.println("\nCÁCH SỬ DỤNG:");
    Serial.println("  - Gõ số 0-180: Quay đến góc đó");
    Serial.println("  - Gõ 'o' hoặc 'O': Mở cổng (90°)");
    Serial.println("  - Gõ 'c' hoặc 'C': Đóng cổng (0°)");
    Serial.println("\nSẵn sàng nhận lệnh...\n");
  #endif
  
  Serial.println("========================================\n");
}

void loop() {
  #ifdef TEST_MODE_AUTO_SWEEP
    autoSweepMode();
  #endif
  
  #ifdef TEST_MODE_GATE_SIM
    gateSimulationMode();
  #endif
  
  #ifdef TEST_MODE_SERIAL
    serialControlMode();
  #endif
}

// ===== CHẾ ĐỘ 1: AUTO SWEEP =====
void autoSweepMode() {
  // Quét từ 0° đến 180°
  Serial.println("→ Quét từ 0° đến 180°...");
  for (int angle = 0; angle <= 180; angle++) {
    myServo.write(angle);
    currentAngle = angle;
    Serial.print("  Góc hiện tại: ");
    Serial.print(angle);
    Serial.println("°");
    delay(SWEEP_DELAY);
  }
  
  delay(500);
  
  // Quét từ 180° về 0°
  Serial.println("← Quét từ 180° về 0°...");
  for (int angle = 180; angle >= 0; angle--) {
    myServo.write(angle);
    currentAngle = angle;
    Serial.print("  Góc hiện tại: ");
    Serial.print(angle);
    Serial.println("°");
    delay(SWEEP_DELAY);
  }
  
  delay(500);
  Serial.println("---");
}

// ===== CHẾ ĐỘ 2: GATE SIMULATION =====
void gateSimulationMode() {
  // Đóng cổng
  Serial.println("🚫 ĐÓNG CỔNG (Không tuân thủ PPE)");
  myServo.write(GATE_CLOSE_ANGLE);
  currentAngle = GATE_CLOSE_ANGLE;
  Serial.print("  → Servo ở góc: ");
  Serial.print(GATE_CLOSE_ANGLE);
  Serial.println("°");
  delay(GATE_DELAY);
  
  // Mở cổng
  Serial.println("✅ MỞ CỔNG (Tuân thủ PPE)");
  myServo.write(GATE_OPEN_ANGLE);
  currentAngle = GATE_OPEN_ANGLE;
  Serial.print("  → Servo ở góc: ");
  Serial.print(GATE_OPEN_ANGLE);
  Serial.println("°");
  delay(GATE_DELAY);
  
  Serial.println("---");
}

// ===== CHẾ ĐỘ 3: SERIAL CONTROL =====
void serialControlMode() {
  if (Serial.available() > 0) {
    String input = Serial.readStringUntil('\n');
    input.trim();
    
    if (input.length() == 0) return;
    
    // Xử lý lệnh chữ
    if (input.equalsIgnoreCase("o")) {
      Serial.println("✅ Lệnh: MỞ CỔNG");
      moveServo(GATE_OPEN_ANGLE);
    }
    else if (input.equalsIgnoreCase("c")) {
      Serial.println("🚫 Lệnh: ĐÓNG CỔNG");
      moveServo(GATE_CLOSE_ANGLE);
    }
    // Xử lý lệnh số
    else {
      int angle = input.toInt();
      if (angle >= 0 && angle <= 180) {
        Serial.print("🎯 Lệnh: Quay đến góc ");
        Serial.print(angle);
        Serial.println("°");
        moveServo(angle);
      } else {
        Serial.println("❌ Lỗi: Góc phải từ 0-180");
      }
    }
    
    Serial.println("Sẵn sàng nhận lệnh tiếp theo...\n");
  }
}

// ===== HÀM HỖ TRỢ: DI CHUYỂN SERVO =====
void moveServo(int targetAngle) {
  if (targetAngle < 0) targetAngle = 0;
  if (targetAngle > 180) targetAngle = 180;
  
  Serial.print("  Di chuyển từ ");
  Serial.print(currentAngle);
  Serial.print("° → ");
  Serial.print(targetAngle);
  Serial.println("°");
  
  // Di chuyển từ từ để mượt hơn
  if (currentAngle < targetAngle) {
    for (int angle = currentAngle; angle <= targetAngle; angle++) {
      myServo.write(angle);
      delay(10);
    }
  } else {
    for (int angle = currentAngle; angle >= targetAngle; angle--) {
      myServo.write(angle);
      delay(10);
    }
  }
  
  currentAngle = targetAngle;
  Serial.print("  ✓ Đã đến góc: ");
  Serial.print(currentAngle);
  Serial.println("°");
}
