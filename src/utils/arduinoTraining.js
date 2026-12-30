export const arduinoTraining = {
  term: '2026 Güz Dönemi',
  title: 'Arduino Eğitimi',
  summary: 'Dört haftalık bireysel Arduino eğitimi.',
  facts: [
    { label: 'Ders günü', value: 'Cumartesi' },
    { label: 'Ders saati', value: '14:45-16:45' },
    { label: 'Ders konumu', value: 'TM 218' },
    { label: 'Program', value: '4 hafta' },
    { label: 'Çalışma biçimi', value: 'Bireysel' },
  ],
  dailyFlow: [
    { time: '14:45-15:40', label: '1. ders' },
    { time: '15:40-15:55', label: 'Ara' },
    { time: '15:55-16:45', label: '2. ders' },
  ],
  outcomes: [
    'Arduino IDE kurup karta örnek ve özgün kod yükleyebilme',
    'Breadboard üzerinde temel devre kurabilme',
    'Dijital giriş-çıkış, analog okuma ve PWM kullanabilme',
    'HC-SR04, LDR, DHT11 ve KH-09 gibi sensörlerden veri okuyabilme',
    'SG90 servo motoru konum kontrollü sürebilme',
    'L298N ile iki DC motorun yön ve hız kontrolünü yapabilme',
  ],
}

// The coding guide that goes with all four weeks' slides. The PDFs' sizes
// are as Windows shows them (1 MB = 1024 KB).
export const arduinoCodingGuide = {
  file: 'arduino-sunumlari/kodlama-kavramlari.pdf',
  title: 'Arduino kodlama kavramları',
  info: '25 konu · 62 sayfa · PDF · 321 KB',
}

export const arduinoWeeks = [
  {
    week: 1,
    slides: { file: 'arduino-sunumlari/hafta-1.pdf', title: '1. hafta ders sunumu', info: '37 slayt · PDF · 2,9 MB' },
    title: 'Arduino ile ilk devre',
    goal: 'Arduino IDE’yi kurup karta kod yükleme, LED ve butonla ilk giriş-çıkış devresini çalıştırma.',
    lessons: [
      [
        'Mikrodenetleyici nedir? Girdi, işleme, çıktı',
        'Arduino Uno: USB, dijital ve analog pinler, 5 V ve GND',
        'Arduino IDE kurulumu; kart ve port seçimi',
        'CH340 sürücüsü ve Windows kurulumu',
        'Uygulama: Blink’i yükleme ve sürelerini değiştirme',
      ],
      [
        'Breadboard bağlantıları',
        'Gerilim, akım, direnç ve Ohm yasası',
        '330 Ω seri dirençle harici LED',
        'INPUT_PULLUP ile butondan dijital okuma',
        'Uygulama: butona basınca LED yakma',
      ],
    ],
    outcome: 'Çalışan Arduino kurulumu ve buton kontrollü LED devresi.',
    materials: ['Arduino Uno', 'USB kablo', 'Breadboard', 'Jumper', 'LED', '330Ω direnç', 'Buton'],
    code: 'digitalWrite(ledPin, HIGH);',
    simulator: 'buton-led',
  },
  {
    week: 2,
    slides: { file: 'arduino-sunumlari/hafta-2.pdf', title: '2. hafta ders sunumu', info: '36 slayt · PDF · 654 KB' },
    title: 'Analog veri ve sensörler',
    goal: 'Değişen gerilimi sayıya çevirme, sensör verisini Seri Monitör’de izleme ve koşula göre tepki üretme.',
    lessons: [
      [
        'Dijital ve analog sinyal farkı',
        'analogRead ve 0-1023 aralığı',
        'Seri Monitör: Serial.begin, print ve println',
        'PWM, görev döngüsü ve analogWrite',
        'Uygulama: potansiyometre ile LED parlaklığı (map)',
      ],
      [
        'Gerilim bölücü ve LDR ile gece lambası',
        'HC-SR04 ile mesafe ölçümü',
        'DHT11 kütüphanesiyle sıcaklık ve nem',
        'Eşik değeri ve if-else',
        'Uygulama: 15 cm’den yakın engelde buzzer uyarısı',
      ],
    ],
    outcome: 'Sensörü okuyup eşiğe göre LED veya buzzer çalıştıran devre.',
    materials: ['Potansiyometre', 'LED', '330Ω direnç', 'LDR', '10K direnç', 'HC-SR04', 'DHT11', 'Aktif buzzer'],
    code: 'analogWrite(ledPin, parlaklik);',
    simulator: 'mesafe-uyari',
  },
  {
    week: 3,
    slides: { file: 'arduino-sunumlari/hafta-3.pdf', title: '3. hafta ders sunumu', info: '43 slayt · PDF · 853 KB' },
    title: 'Mesafe, sıcaklık ve hareket',
    goal: 'Mesafe, sıcaklık ve nem ölçümüyle karar verme, servo sürme ve KH-09 ile çizgiyi algılama.',
    lessons: [
      [
        'HC-SR04 ile mesafe ölçümü',
        'Eşik değeri ve if-else ile karar verme',
        'Uygulama: mesafeye göre buzzer uyarısı',
        'DHT11 ile sıcaklık, nem ve hatalı okuma kontrolü',
      ],
      [
        'Servo ile DC motorun farkı',
        'SG90 bağlantısı, besleme ve ortak GND',
        'Servo kütüphanesi: 0°, 90° ve 180°',
        'Uygulama: potansiyometre ile servo sürme',
        'KH-09 ile çizgi algılama ve kalibrasyon',
        'Ders sonrası, isteğe bağlı: KH-09 ile RGB LED',
      ],
    ],
    outcome: 'Sensör verisine buzzer, servo veya RGB LED ile tepki veren uygulamalar.',
    materials: ['HC-SR04', 'Aktif buzzer', 'DHT11', 'SG90', 'Potansiyometre', 'KH-09', 'RGB LED'],
    code: 'kol.write(90);',
    simulator: 'servo-pot',
  },
  {
    week: 4,
    slides: { file: 'arduino-sunumlari/hafta-4.pdf', title: '4. hafta ders sunumu', info: '24 slayt · PDF · 2,8 MB' },
    title: 'Kızılötesi sensörden motor kontrolüne',
    goal: 'KH-09’u test etme, L298N ile iki DC motorun yönünü ve hızını kontrol etme. Robot şasisi bu hafta monte edilmez.',
    lessons: [
      [
        'KH-09 nasıl çalışır? Eşik ayarı ve kalibrasyon',
        'DC motorda dönüş yönü ve hız',
        'L298N, H köprüsü ve 5V-EN, ENA, ENB jumper’ları',
        'Pin eşlemesi, motor beslemesi ve ortak GND',
        'Uygulama: tek motorla ileri, dur, geri',
      ],
      [
        '2WD robotun yapısı ve diferansiyel sürüş',
        'İki motoru tek fonksiyonla yönetme',
        'Uygulama: şasi olmadan iki motor testi',
        'Üç sensörden yol tarifi: sol, orta, sağ',
        'Üç KH-09’un Arduino bağlantısı',
      ],
    ],
    outcome: 'İki motorun bağımsız yön ve hız kontrolü.',
    materials: ['Arduino Uno', 'KH-09', 'L298N', '2 TT motor (2WD kitinden)'],
    code: 'analogWrite(ena, 180);',
    simulator: 'motorlar',
  },
]

export const arduinoMaterials = {
  starterKitUrl: 'https://www.elektronikport.com/urun/arduino-uno-super-baslangic-seti-6040',
  robotKitUrl: 'https://www.elektronikport.com/urun/2wd-robot-araba-kiti-arduino',
  starterKit: [
    { name: 'Arduino Uno R3 SMD CH340 (USB kablo dahil)', url: 'https://www.elektronikport.com/urun/arduino-uno-super-baslangic-seti-6040' },
    { name: '830 pin breadboard (16,5 × 5,5 cm)', url: 'https://www.elektronikport.com/kategori/plaket-breadboard' },
    { name: 'Erkek-dişi jumper, 20 cm (20 adet)', url: 'https://www.elektronikport.com/kategori/jumper-kablo' },
    { name: 'Erkek-erkek jumper, 20 cm (20 adet)', url: 'https://www.elektronikport.com/urun/jumper-kablo-erkek-erkek-20-cm-40-adet-1' },
    { name: 'Dişi-dişi jumper, 20 cm (20 adet)', url: 'https://www.elektronikport.com/urun/jumper-kablo-disi-disi-20-cm-40-adet-1' },
    { name: 'SG90 mini servo motor (9 g)', url: 'https://www.elektronikport.com/urun/mini-servo-motor-sg90-9g-arduino' },
    { name: 'HC-SR04 ultrasonik mesafe sensörü', url: 'https://www.elektronikport.com/kategori/mesafe-ve-hareket-sensorleri' },
    { name: 'Aktif buzzer (5 V)', url: 'https://www.elektronikport.com/kategori/buzzer-hoparlor' },
    { name: '10K potansiyometre', url: 'https://www.elektronikport.com/urun/10k-pot-potansiyometre' },
    { name: 'LDR (5 mm, 2 adet)', url: 'https://www.elektronikport.com/urun/ldr-5mm' },
    { name: 'Tact switch buton (4 bacaklı, 5 adet)', url: 'https://www.elektronikport.com/urun/6x6x6-mm-tach-buton-4-bacak-1' },
    { name: 'RGB LED (5 mm, ortak katot, 2 adet)', url: 'https://www.elektronikport.com/urun/arduino-uno-super-baslangic-seti-6040' },
    { name: 'DHT11 sıcaklık ve nem sensörü', url: 'https://www.elektronikport.com/urun/dht11-nem-ve-isi-sensoru-arduino' },
    { name: 'Kırmızı LED (5 mm, 5 adet)', url: 'https://www.elektronikport.com/urun/arduino-uno-super-baslangic-seti-6040' },
    { name: 'Mavi LED (5 mm, 5 adet)', url: 'https://www.elektronikport.com/urun/arduino-uno-super-baslangic-seti-6040' },
    { name: 'Sarı LED (5 mm, 5 adet)', url: 'https://www.elektronikport.com/urun/arduino-uno-super-baslangic-seti-6040' },
    { name: 'Yeşil LED (5 mm, 5 adet)', url: 'https://www.elektronikport.com/urun/arduino-uno-super-baslangic-seti-6040' },
    { name: '1K direnç (¼ W, 5 adet)', url: 'https://www.elektronikport.com/urun/1-kohm-1-4w-direnc-100-adet' },
    { name: '330Ω direnç (¼ W, 5 adet)', url: 'https://www.elektronikport.com/urun/arduino-uno-super-baslangic-seti-6040' },
    { name: '10K direnç (¼ W, 5 adet)', url: 'https://www.elektronikport.com/urun/10-kohm-1-4w-direnc-100-adet' },
    { name: '7 segment display (14 mm, ortak katot)', url: 'https://www.elektronikport.com/urun/14mm-ortak-katot-display-kirmizi' },
    { name: 'Çift taraflı malzeme kutusu', url: 'https://www.elektronikport.com/urun/arduino-uno-super-baslangic-seti-6040' },
  ],
  extras: [
    { name: 'L298N motor sürücü modülü', url: 'https://www.elektronikport.com/urun/l298n-motor-surucu-modulu-h-kopru', count: '1', use: '4. hafta: DC motor kontrolü; yarışma' },
    { name: '2WD robot araba kiti', url: 'https://www.elektronikport.com/urun/2wd-robot-araba-kiti-arduino', count: '1', use: '4. hafta: yalnızca motorları; yarışma: robot montajı' },
    { name: 'KH-09 IR alıcı-verici sensör modülü', url: 'https://www.elektronikport.com/urun/ir-alici-verici-sensor-modulu-1', count: '3', use: '3. ve 4. hafta: çizgi algılama; yarışma: sol, orta ve sağ sensör' },
  ],
  starterKitRemoved: ['LCD ekran (2×16, 5 V 1602)', 'IR uzaktan kumanda ve alıcı (HX1838)'],
  robotKit: [
    { name: 'TT tip redüktörlü DC motor (2 adet)', url: 'https://www.elektronikport.com/urun/2wd-robot-araba-kiti-arduino' },
    { name: 'Tekerlek (2 adet)', url: 'https://www.elektronikport.com/urun/2wd-robot-araba-kiti-arduino' },
    { name: 'Serbest teker / caster (1 adet)', url: 'https://www.elektronikport.com/urun/2wd-robot-araba-kiti-arduino' },
    { name: '2WD robot şasisi', url: 'https://www.elektronikport.com/urun/2wd-robot-araba-kiti-arduino' },
    { name: '4×AA pil yuvası', url: 'https://www.elektronikport.com/urun/2wd-robot-araba-kiti-arduino' },
    { name: 'Vida, somun ve montaj parçaları', url: 'https://www.elektronikport.com/urun/2wd-robot-araba-kiti-arduino' },
  ],
  robotKitNote:
    'Şasi, tekerlek ve motorlar dört haftalık eğitim sırasında monte edilmez; yarışmacılar bunları derslerden bağımsız yarışma etkinliğinde monte eder.',
  consumables: [
    { name: 'Piller', url: 'https://www.elektronikport.com/kategori/pil' },
    { name: 'İzole bant veya kablo bağı', url: 'https://www.elektronikport.com/kategori/bant-ve-sprey-cesitleri' },
  ],
}
