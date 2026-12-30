// The simulator's exercises, following the training's slides week by week
// (public/arduino-sunumlari); week 5 is the competition, 6 extras that are
// not in the slides. Each starts with
// an empty sketch and its parts placed but unwired. Blink's answer is here,
// the others are in answers.json.

// Breadboard layouts: the board sits beside the digital header and parts
// sit in its lower half (rows f-j), next to the Uno.
const P = 0.254
const BOARD = { id: 'bb', type: 'breadboard', position: [0, -9], rotation: 0 }
const col = (n) => (n - 32) * P
const row = Object.fromEntries(['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h', 'i', 'j'].map((name, i) => [name, i < 5 ? -0.381 - (4 - i) * P : 0.381 + (i - 5) * P]))
// A resistor standing from row j into the bottom - rail.
const toRail = (row.j + 2.413) / 2
const onBoard = (x, z) => [BOARD.position[0] + x, BOARD.position[1] + z]

// What building the 2WD chassis connects: battery to the L298N's power
// terminal, the left motor to OUT1/OUT2, the right one to OUT3/OUT4.
const CHASSIS_WIRES = [
  { id: 'pil+', from: { part: 'pil', pin: 'PLUS' }, to: { part: 'driver', pin: 'VS' } },
  { id: 'pil-', from: { part: 'pil', pin: 'MINUS' }, to: { part: 'driver', pin: 'GND' } },
  { id: 'mL1', from: { part: 'motorL', pin: 'M1' }, to: { part: 'driver', pin: 'OUT1' } },
  { id: 'mL2', from: { part: 'motorL', pin: 'M2' }, to: { part: 'driver', pin: 'OUT2' } },
  { id: 'mR1', from: { part: 'motorR', pin: 'M1' }, to: { part: 'driver', pin: 'OUT3' } },
  { id: 'mR2', from: { part: 'motorR', pin: 'M2' }, to: { part: 'driver', pin: 'OUT4' } },
]

const carCircuit = {
  parts: [
    { id: 'driver', type: 'motorDriver', position: [0, 0] },
    { id: 'ir-left', type: 'irSensor', position: [0, 0] },
    { id: 'ir-center', type: 'irSensor', position: [0, 0] },
    { id: 'ir-right', type: 'irSensor', position: [0, 0] },
    { id: 'pil', type: 'battery', position: [0, 0] },
    { id: 'motorL', type: 'ttMotor', position: [0, 0] },
    { id: 'motorR', type: 'ttMotor', position: [0, 0] },
  ],
  // The battery pack and the motors are screwed into the L298N's terminals
  // when the chassis is built; students wire the driver and sensors to the
  // Uno.
  wires: CHASSIS_WIRES,
}

export const EXAMPLES = [
  {
    id: 'blink',
    week: 1,
    title: 'Blink',
    summary: 'Karttaki dahili LED’i (LED_BUILTIN, D13’teki L LED’i) 1 saniye yakıp 1 saniye söndür. Kablo gerekmez.',
    mode: 'bench',
    code: `// Görev: Karttaki dahili LED’i (LED_BUILTIN, D13’teki L LED’i) 1 saniye
// yakıp 1 saniye söndür. Kablo gerekmez.

void setup() {

}

void loop() {

}
`,
    circuit: { parts: [], wires: [] },
    // The first exercise; its answer is open to everyone.
    answer: {
      code: `// Hafta 1: İlk program. LED_BUILTIN, Uno'da D13 pinidir.
void setup() {
  pinMode(LED_BUILTIN, OUTPUT);
}

void loop() {
  digitalWrite(LED_BUILTIN, HIGH); // LED'i yak
  delay(1000);                     // 1000 ms = 1 saniye
  digitalWrite(LED_BUILTIN, LOW);  // LED'i söndür
  delay(1000);
}
`,
      wires: [],
    },
  },
  {
    id: 'breadboard-led',
    week: 1,
    title: 'Harici LED’i yakıp söndür',
    summary: 'Breadboard’daki LED’i 330 Ω dirençle D8’e bağla ve yarım saniyede bir yakıp söndür.',
    mode: 'bench',
    code: `// Görev: Breadboard’daki LED’i 330 Ω dirençle D8’e bağla ve yarım
// saniyede bir yakıp söndür.

void setup() {

}

void loop() {

}
`,
    circuit: {
      parts: [
        BOARD,
        { id: 'r1', type: 'resistor', position: onBoard(col(19), row.h), rotation: 0, props: { ohms: 330 } },
        { id: 'led1', type: 'bareLed', position: onBoard(col(21.5), row.f), rotation: 0, props: { color: 'red' } },
      ],
      wires: [],
    },
  },
  {
    id: 'buton-led',
    week: 1,
    title: 'Butona basınca LED yansın',
    summary: 'Butona basılı tutunca LED yansın, bırakınca sönsün. Buton D7 ile GND arasına, LED 330 Ω dirençle D8’e. Ayrı direnç yok: INPUT_PULLUP kullan.',
    mode: 'bench',
    code: `// Görev: Butona basılı tutunca LED yansın, bırakınca sönsün. Buton D7 ile
// GND arasına, LED 330 Ω dirençle D8’e. Ayrı direnç yok: INPUT_PULLUP
// kullan.

void setup() {

}

void loop() {

}
`,
    circuit: {
      parts: [
        BOARD,
        // The button straddles the channel: columns 11 and 13 join when pressed.
        { id: 'btn', type: 'tactButton', position: onBoard(col(12), 0), rotation: 0 },
        { id: 'r1', type: 'resistor', position: onBoard(col(19), row.h), rotation: 0, props: { ohms: 330 } },
        { id: 'led1', type: 'bareLed', position: onBoard(col(21.5), row.f), rotation: 0, props: { color: 'green' } },
      ],
      wires: [],
    },
  },
  {
    id: 'pot-seri',
    week: 2,
    title: 'Potansiyometreyi Seri Monitör’de izle',
    summary: 'Potansiyometrenin değerini 100 ms’de bir okuyup Seri Monitör’e yaz. Dış uçlar 5 V ve GND’ye, orta uç A0’a. Potu seçip çevirince sayı 0 ile 1023 arasında değişir.',
    mode: 'bench',
    code: `// Görev: Potansiyometrenin değerini 100 ms’de bir okuyup Seri Monitör’e
// yaz. Dış uçlar 5 V ve GND’ye, orta uç A0’a. Potu seçip çevirince sayı
// 0 ile 1023 arasında değişir.

void setup() {

}

void loop() {

}
`,
    circuit: {
      parts: [
        BOARD,
        { id: 'pot', type: 'potentiometer', position: onBoard(col(10), row.j), rotation: 0 },
      ],
      wires: [],
    },
  },
  {
    id: 'pot-pwm',
    week: 2,
    title: 'Potansiyometre ile LED parlaklığı',
    summary: 'Potansiyometreyle LED’in parlaklığını ayarla; okunan değeri ve PWM değerini Seri Monitör’e yaz. Pot A0’a, LED 330 Ω dirençle PWM’li D9’a. 0-1023 aralığını map() ile 0-255’e çevir.',
    mode: 'bench',
    code: `// Görev: Potansiyometreyle LED’in parlaklığını ayarla; okunan değeri ve
// PWM değerini Seri Monitör’e yaz. Pot A0’a, LED 330 Ω dirençle PWM’li
// D9’a. 0-1023 aralığını map() ile 0-255’e çevir.

void setup() {

}

void loop() {

}
`,
    circuit: {
      parts: [
        BOARD,
        // The pot's legs in j8, j10 and j12, its shaft towards you.
        { id: 'pot', type: 'potentiometer', position: onBoard(col(10), row.j), rotation: 0 },
        { id: 'r1', type: 'resistor', position: onBoard(col(19), row.h), rotation: 0, props: { ohms: 330 } },
        { id: 'led1', type: 'bareLed', position: onBoard(col(21.5), row.f), rotation: 0, props: { color: 'yellow' } },
      ],
      wires: [],
    },
  },
  {
    id: 'ldr-gece-lambasi',
    week: 2,
    title: 'LDR ile gece lambası',
    summary: 'Ortam karardığında LED yansın (analogRead 400’ün altı karanlık), ışık değerini Seri Monitör’e yaz. LDR ile 10 kΩ direnç bir gerilim bölücü kurar; orta noktaları A0’a, LED 330 Ω dirençle D6’ya. Işığı LDR’yi seçip kaydırıcıyla değiştir.',
    mode: 'bench',
    code: `// Görev: Ortam karardığında LED yansın (analogRead 400’ün altı
// karanlık), ışık değerini Seri Monitör’e yaz. LDR ile 10 kΩ direnç bir
// gerilim bölücü kurar; orta noktaları A0’a, LED 330 Ω dirençle D6’ya.
// Işığı LDR’yi seçip kaydırıcıyla değiştir.

void setup() {

}

void loop() {

}
`,
    circuit: {
      parts: [
        BOARD,
        { id: 'ldr', type: 'ldr', position: onBoard(col(9.5), row.f), rotation: 0 },
        { id: 'r2', type: 'resistor', position: onBoard(col(12), row.h), rotation: 0, props: { ohms: 10000 } },
        { id: 'r1', type: 'resistor', position: onBoard(col(19), row.h), rotation: 0, props: { ohms: 330 } },
        { id: 'led1', type: 'bareLed', position: onBoard(col(21.5), row.f), rotation: 0, props: { color: 'white' } },
      ],
      wires: [],
    },
    inputs: { ldr: { light: 70 } },
  },
  {
    id: 'mesafe-olcum',
    week: 2,
    title: 'HC-SR04 ile mesafe ölçümü',
    summary: 'HC-SR04 ile mesafeyi santimetre olarak ölçüp Seri Monitör’e yaz; yankı gelmezse “Yanki yok” yaz. TRIG D10’a, ECHO D11’e. Engeli sensörü seçip kaydırıcıyla yaklaştır.',
    mode: 'bench',
    code: `// Görev: HC-SR04 ile mesafeyi santimetre olarak ölçüp Seri Monitör’e
// yaz; yankı gelmezse “Yanki yok” yaz. TRIG D10’a, ECHO D11’e. Engeli
// sensörü seçip kaydırıcıyla yaklaştır.

void setup() {

}

void loop() {

}
`,
    circuit: {
      parts: [
        { id: 'sonar', type: 'ultrasonic', position: [-7, -2], rotation: -90 },
      ],
      wires: [],
    },
    inputs: { sonar: { distance: 35 } },
  },
  {
    id: 'mesafe-uyari',
    week: 2,
    title: 'HC-SR04 ile buzzer uyarısı',
    summary: 'HC-SR04 ile mesafeyi ölçüp Seri Monitör’e yaz; engel 15 cm’den yakınsa aktif buzzer ötsün, yankı yoksa sussun. TRIG D10’a, ECHO D11’e, buzzer D6’ya. Engeli sensörü seçip kaydırıcıyla yaklaştır.',
    mode: 'bench',
    code: `// Görev: HC-SR04 ile mesafeyi ölçüp Seri Monitör’e yaz; engel 15 cm’den
// yakınsa aktif buzzer ötsün, yankı yoksa sussun. TRIG D10’a, ECHO
// D11’e, buzzer D6’ya. Engeli sensörü seçip kaydırıcıyla yaklaştır.

void setup() {

}

void loop() {

}
`,
    circuit: {
      parts: [
        { id: 'sonar', type: 'ultrasonic', position: [-7, -2], rotation: -90 },
        BOARD,
        { id: 'buzzer', type: 'buzzer', position: onBoard(col(22.5), row.g), rotation: 0 },
      ],
      wires: [],
    },
    inputs: { sonar: { distance: 35 } },
  },
  {
    id: 'dht11',
    week: 2,
    title: 'DHT11 sıcaklık ve nem',
    summary: 'DHT11’den sıcaklık ve nemi 2 saniyede bir okuyup Seri Monitör’e yaz; ölçüm geçersizse hata mesajı göster. S (DATA) ucu D4’e.',
    mode: 'bench',
    code: `// Görev: DHT11’den sıcaklık ve nemi 2 saniyede bir okuyup Seri
// Monitör’e yaz; ölçüm geçersizse hata mesajı göster. S (DATA) ucu
// D4’e.

void setup() {

}

void loop() {

}
`,
    circuit: {
      parts: [{ id: 'dht', type: 'dht11', position: [1.6, -6.8], rotation: 180 }],
      wires: [],
    },
  },
  {
    id: 'servo-aci',
    week: 3,
    title: 'Servo ile 0°, 90° ve 180°',
    summary: 'Servoyu sırayla 0°, 90° ve 180°’ye gönder; her konumda 1 saniye beklesin. Servo sinyali D9’a.',
    mode: 'bench',
    code: `// Görev: Servoyu sırayla 0°, 90° ve 180°’ye gönder; her konumda 1 saniye
// beklesin. Servo sinyali D9’a.

void setup() {

}

void loop() {

}
`,
    circuit: {
      parts: [{ id: 'servo', type: 'servo', position: [0.5, -8], rotation: 180 }],
      wires: [],
    },
  },
  {
    id: 'servo-pot',
    week: 3,
    title: 'Potansiyometre ile servo',
    summary: 'Potansiyometreyi çevirince servo 0-180° arasında aynı oranda dönsün. Servo sinyali D9’a, pot A0’a.',
    mode: 'bench',
    code: `// Görev: Potansiyometreyi çevirince servo 0-180° arasında aynı oranda
// dönsün. Servo sinyali D9’a, pot A0’a.

void setup() {

}

void loop() {

}
`,
    circuit: {
      parts: [
        BOARD,
        { id: 'servo', type: 'servo', position: [-7.5, -1], rotation: 90 },
        { id: 'pot', type: 'potentiometer', position: onBoard(col(10), row.j), rotation: 0 },
      ],
      wires: [],
    },
  },
  {
    id: 'kh09-okuma',
    week: 3,
    title: 'KH-09 ile çizgi algılama',
    summary: 'KH-09’un çıkışını D2’den okuyup Seri Monitör’e yaz. Açık zeminde ve siyah çizgide hangi değeri verdiğini bul; zemini sensörü seçip değiştir.',
    mode: 'bench',
    code: `// Görev: KH-09’un çıkışını D2’den okuyup Seri Monitör’e yaz. Açık
// zeminde ve siyah çizgide hangi değeri verdiğini bul; zemini sensörü
// seçip değiştir.

void setup() {

}

void loop() {

}
`,
    circuit: {
      parts: [{ id: 'ir', type: 'irSensor', position: [3.3, -7.5], rotation: 180 }],
      wires: [],
    },
  },
  {
    id: 'kh09-servo',
    week: 3,
    title: 'KH-09 ile servo',
    summary: 'KH-09 siyah çizgiyi görünce servo 30°’ye, açık zeminde 130°’ye gitsin. Sensör D2’ye, servo sinyali D9’a.',
    mode: 'bench',
    code: `// Görev: KH-09 siyah çizgiyi görünce servo 30°’ye, açık zeminde 130°’ye
// gitsin. Sensör D2’ye, servo sinyali D9’a.

void setup() {

}

void loop() {

}
`,
    circuit: {
      parts: [
        { id: 'ir', type: 'irSensor', position: [3.8, -7.5], rotation: 180 },
        { id: 'servo', type: 'servo', position: [-1.5, -8], rotation: 180 },
      ],
      wires: [],
    },
  },
  {
    id: 'ir-rgb',
    week: 3,
    title: 'KH-09 ile RGB LED (isteğe bağlı)',
    summary: 'KH-09 siyah çizgiyi görünce RGB LED kırmızı, açık zeminde yeşil yansın. Sensör D2’ye; kırmızı D11’e, yeşil D10’a, mavi D9’a, her renk ayrı 330 Ω dirençle.',
    mode: 'bench',
    code: `// Görev: KH-09 siyah çizgiyi görünce RGB LED kırmızı, açık zeminde
// yeşil yansın. Sensör D2’ye; kırmızı D11’e, yeşil D10’a, mavi D9’a,
// her renk ayrı 330 Ω dirençle.

void setup() {

}

void loop() {

}
`,
    circuit: {
      parts: [
        { id: 'ir', type: 'irSensor', position: [6.5, -1.5], rotation: 0 },
        BOARD,
        // The LED in the top half; each colour leg reaches the bottom half
        // through its own 330 Ω resistor across the channel.
        { id: 'rgb', type: 'rgbLed', position: onBoard(col(21.5), row.b), rotation: 0 },
        ...[['rR', 20], ['rG', 22], ['rB', 23]].map(([id, n]) => ({ id, type: 'resistor', position: onBoard(col(n), (row.d + row.f) / 2), rotation: 90, props: { ohms: 330 } })),
      ],
      wires: [],
    },
  },
  {
    id: 'yedi-segment',
    week: 6,
    title: '7 segment sayaç',
    summary: 'Gösterge her saniye 0’dan 9’a kadar saysın. a-g segmentleri D2-D8’e; COM, 330 Ω dirençle GND’ye.',
    mode: 'bench',
    code: `// Görev: Gösterge her saniye 0’dan 9’a kadar saysın. a-g segmentleri
// D2-D8’e; COM, 330 Ω dirençle GND’ye.

void setup() {

}

void loop() {

}
`,
    circuit: {
      parts: [
        BOARD,
        // Across the channel: its top legs in row d, the bottom ones in row h.
        { id: 'seg', type: 'sevenSegment', position: onBoard(col(12), (row.d + row.h) / 2), rotation: 0 },
        { id: 'r1', type: 'resistor', position: onBoard(col(12), toRail), rotation: 90, props: { ohms: 330 } },
      ],
      wires: [],
    },
  },
  {
    id: 'tek-motor',
    week: 4,
    title: 'Tek motorla ileri, dur, geri',
    summary: 'L298N ile tek motoru 1 saniye ileri, sonra dur, 1 saniye geri, sonra dur komutlarıyla çalıştır; hız PWM 180. Motor OUT1-OUT2’ye; ENA D5, IN1 D8, IN2 D9. Motoru 4×AA pil besler: + ucu L298N’in VS (+12V) ucuna, - ucu GND’sine; GND’yi Arduino GND’siyle ortakla.',
    mode: 'bench',
    code: `// Görev: L298N ile tek motoru 1 saniye ileri, sonra dur, 1 saniye geri,
// sonra dur komutlarıyla çalıştır; hız PWM 180. Motor OUT1-OUT2’ye; ENA
// D5, IN1 D8, IN2 D9. Motoru 4×AA pil besler: + ucu L298N’in VS (+12V)
// ucuna, - ucu GND’sine; GND’yi Arduino GND’siyle ortakla.

void setup() {

}

void loop() {

}
`,
    circuit: {
      parts: [
        { id: 'driver', type: 'motorDriver', position: [0, -9.5], rotation: 180 },
        { id: 'motorL', type: 'ttMotor', position: [-9.5, -9.5], rotation: -90 },
        { id: 'pil', type: 'battery', position: [9.5, -3], rotation: 0 },
      ],
      wires: [],
    },
  },
  {
    id: 'motorlar',
    week: 4,
    title: 'İki motoru fonksiyonla yönet',
    summary: 'İki motoru sırayla ileri, dur, geri, sola, sağa ve dur komutlarıyla çalıştır; hepsini sur(sol, sag) fonksiyonuyla yönet: işaret yönü, mutlak değer PWM’i belirlesin. Sol motor OUT1-OUT2’ye, sağ motor OUT3-OUT4’e; ENA D5, IN1 D8, IN2 D9, ENB D6, IN3 D10, IN4 D11. Motorları 4×AA pil besler: + ucu L298N’in VS (+12V) ucuna, - ucu GND’sine; GND’yi Arduino GND’siyle ortakla.',
    mode: 'bench',
    code: `// Görev: İki motoru sırayla ileri, dur, geri, sola, sağa ve dur
// komutlarıyla çalıştır; hepsini sur(sol, sag) fonksiyonuyla yönet:
// işaret yönü, mutlak değer PWM’i belirlesin. Sol motor OUT1-OUT2’ye,
// sağ motor OUT3-OUT4’e; ENA D5, IN1 D8, IN2 D9, ENB D6, IN3 D10, IN4
// D11. Motorları 4×AA pil besler: + ucu L298N’in VS (+12V) ucuna, - ucu
// GND’sine; GND’yi Arduino GND’siyle ortakla.

void setup() {

}

void loop() {

}
`,
    circuit: {
      parts: [
        { id: 'driver', type: 'motorDriver', position: [0, -9.5], rotation: 180 },
        { id: 'motorL', type: 'ttMotor', position: [-9.5, -9.5], rotation: -90 },
        { id: 'motorR', type: 'ttMotor', position: [9.5, -9.5], rotation: 90 },
        { id: 'pil', type: 'battery', position: [9.5, -3], rotation: 0 },
      ],
      wires: [],
    },
  },
  {
    id: 'robot-araba',
    week: 5,
    title: 'Çizgi izleyen robot',
    summary: 'Yarışma arabası çizgiyi izlesin. L298N ve üç KH-09 sensörü takılı ama bağlı değil; “Araba kabloları”ndan bağla: ENA D5, IN1 D8, IN2 D9, ENB D6, IN3 D10, IN4 D11; sol, orta, sağ sensör D2, D3, D4. 4×AA pil L298N’e bağlı; L298N GND’sini Arduino GND’sine bağla. KH-09 siyah çizgide HIGH, beyaz zeminde LOW verir. İstersen “Bağlantıları göster” ile kabloları hazır kurabilirsin; kod sana kalmış.',
    mode: 'car',
    code: `// Görev: Yarışma arabası çizgiyi izlesin. L298N ve üç KH-09 sensörü takılı
// ama bağlı değil; “Araba kabloları”ndan bağla: ENA D5, IN1 D8, IN2 D9,
// ENB D6, IN3 D10, IN4 D11; sol, orta, sağ sensör D2, D3, D4. 4×AA pil
// L298N’e bağlı; L298N GND’sini Arduino GND’sine bağla. KH-09 siyah çizgide
// HIGH, beyaz zeminde LOW verir.

void setup() {

}

void loop() {

}
`,
    circuit: { parts: [], wires: [] },
    carCircuit,
  },
  {
    id: 'bos',
    week: 0,
    title: 'Boş proje',
    summary: 'Kendi devrenizi kurun: “Parça ekle” ile parça seçin, pinlerine tıklayıp Uno’ya bağlayın.',
    mode: 'bench',
    code: `void setup() {
  // bir kez çalışır
}

void loop() {
  // sürekli tekrar eder
}
`,
    circuit: { parts: [], wires: [] },
  },
]

export const CAR_PARTS = carCircuit.parts

// Small, stable hash so a sketch can be matched with its precompiled hex.
export function sketchHash(code) {
  let hash = 0x811c9dc5
  for (let i = 0; i < code.length; i += 1) {
    hash ^= code.charCodeAt(i)
    hash = Math.imul(hash, 0x01000193) >>> 0
  }
  return hash.toString(16).padStart(8, '0')
}
