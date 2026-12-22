import { lineRobotCompetition } from './lineRobotCompetition.js'

export const events = [
  {
    id: 'cizgi-izleyen-robot-yarismasi-2026',
    title: 'Çizgi İzleyen Robot Yarışması',
    type: 'Yarışma',
    date: '28 Kasım 2026',
    location: 'TOBB ETÜ, ST-1 (Sosyal Tesisler Binası)',
    status: 'closed',
    requiresApplication: false,
    summary:
      'Kendi kurdukları çizgi izleyen robotlarla yarışmacıların Kolay, Orta ve Zor parkurlarda yarıştığı yarışma 28 Kasım 2026’da yapıldı. Birinciliği, üç parkuru da bitirerek toplam 66,9 saniye alan sarhoş kazandı.',
    body: [
      'ROGOYATO’nun ödüllü Çizgi İzleyen Robot Yarışması 28 Kasım 2026 Cumartesi günü TOBB ETÜ Sosyal Tesisler Binası’nda (ST-1) yapıldı. Yarışmacılar robotlarını yarış gününe kadar kendi zamanlarında hazırladı.',
      'Yarış günü sabah teknik danışma ve pistler kurulduktan sonra deneme sürüşleriyle başladı. Sıralama turlarında robotlar gerçek boyutunda basılmış Kolay (5,8 m), Orta (8,7 m) ve Zor (9,8 m) parkurlarda yarıştı; her robotun her parkurda üç deneme hakkı vardı ve en iyi denemesi sayıldı. Sıralama, üç parkurun sürelerinin toplamına göre yapıldı.',
      'Birinci sarhoş üç parkuru da bitirerek toplam 66,9 saniye aldı; Bal-istik Füze üç parkuru da bitirerek 157 saniyeyle ikinci, JetBot 678,7 saniyeyle üçüncü oldu. Dereceye girenlere ödül sponsorumuz Westonya’nın 3B baskı kupaları verildi.',
    ],
    results: lineRobotCompetition.results,
    coverImage: 'events/2026-11-28-cizgi-izleyen-robot/cover.webp',
    galleryImages: [
      'events/2026-11-28-cizgi-izleyen-robot/gallery-01.webp',
      'events/2026-11-28-cizgi-izleyen-robot/gallery-02.webp',
      'events/2026-11-28-cizgi-izleyen-robot/gallery-03.webp',
      'events/2026-11-28-cizgi-izleyen-robot/gallery-04.webp',
      'events/2026-11-28-cizgi-izleyen-robot/gallery-05.webp',
      'events/2026-11-28-cizgi-izleyen-robot/gallery-06.webp',
      'events/2026-11-28-cizgi-izleyen-robot/gallery-07.webp',
      { src: 'events/2026-11-28-cizgi-izleyen-robot/gallery-08.webp', caption: 'Birincilik: sarhoş' },
      { src: 'events/2026-11-28-cizgi-izleyen-robot/gallery-09.webp', caption: 'İkincilik: Bal-istik Füze' },
      { src: 'events/2026-11-28-cizgi-izleyen-robot/gallery-10.webp', caption: 'Üçüncülük: JetBot' },
    ],
    videos: [
      { src: 'events/2026-11-28-cizgi-izleyen-robot/video-kolay.mp4', poster: 'events/2026-11-28-cizgi-izleyen-robot/video-kolay.webp', caption: 'Kolay parkurda bir deneme' },
      { src: 'events/2026-11-28-cizgi-izleyen-robot/video-orta.mp4', poster: 'events/2026-11-28-cizgi-izleyen-robot/video-orta.webp', caption: 'Orta parkurda bir deneme' },
      { src: 'events/2026-11-28-cizgi-izleyen-robot/video-zor.mp4', poster: 'events/2026-11-28-cizgi-izleyen-robot/video-zor.webp', caption: 'Zor parkurda bir deneme' },
      { src: 'events/2026-11-28-cizgi-izleyen-robot/video-anlar.mp4', poster: 'events/2026-11-28-cizgi-izleyen-robot/video-anlar.webp', caption: 'Yarış gününden anlar' },
    ],
    agenda: [
      'Yarış gününe kadar: Robotların hazırlanması (katılımcıların kendi zamanında)',
      '28 Kasım 10:00–14:45: Teknik danışma; pistler kurulduktan sonra deneme sürüşleri',
      '28 Kasım 15:00: Sıralama turları',
      'Sonuçların açıklanması ve ödül töreni',
    ],
    notes: [
      'Yarışma herkese açıktı; tek başına ya da en fazla üç kişilik takımlarla katılındı.',
      'Yarışma TOBB ETÜ’de, Sosyal Tesisler Binası’nda (ST-1) yapıldı; gün boyunca çay ve kahve ikramı vardı.',
    ],
    link: { to: '/yarisma/cizgi-izleyen-robot', label: 'Yarışma sayfası: kurallar, program ve ödüller' },
    applicationDeadline: null,
    applicationNote: null,
  },
  {
    id: 'arduino-egitimi-2026-guz',
    title: 'Arduino Eğitimi',
    type: 'Eğitim',
    date: '24 Ekim – 21 Kasım 2026',
    location: 'TOBB ETÜ, TM 218',
    status: 'closed',
    requiresApplication: false,
    summary:
      'Dört hafta boyunca cumartesi günleri, Arduino’yu hiç bilmeyenlerin ilk koddan iki motorlu robot kontrolüne kadar ilerlediği uygulamalı eğitim.',
    body: [
      '2026 Güz döneminde dört hafta süren Arduino Eğitimi’nde katılımcılar her cumartesi 14:45–16:45 arasında TM 218’de bir araya geldi.',
      'Eğitimde Arduino IDE kurulumu ve ilk programlardan başlanarak breadboard devreleri, dijital ve analog girişler, PWM, HC-SR04, LDR, DHT11 ve KH-09 sensörleri, SG90 servo ve L298N ile iki DC motorun kontrolü uygulamalı olarak işlendi.',
      'Katılımcılar dersler arasında sitemizdeki tarayıcı tabanlı Arduino simülatörüyle pratik yaptı. Eğitimin ardından katılımcılar Çizgi İzleyen Robot Yarışması’nda öğrendiklerini sınıyor.',
    ],
    coverImage: 'events/2026-10-24-arduino-egitimi/cover.webp',
    galleryImages: [
      'events/2026-10-24-arduino-egitimi/gallery-01.webp',
      'events/2026-10-24-arduino-egitimi/gallery-02.webp',
      'events/2026-10-24-arduino-egitimi/gallery-03.webp',
      'events/2026-10-24-arduino-egitimi/gallery-04.webp',
      'events/2026-10-24-arduino-egitimi/gallery-05.webp',
      'events/2026-10-24-arduino-egitimi/gallery-07.webp',
    ],
    agenda: [
      '1. hafta: Kurulum, Arduino temelleri ve temel elektronik',
      '2. hafta: Analog girişler, PWM ve temel sensörler',
      '3. hafta: Servo, yardımcı bileşenler ve kontrol mantığı',
      '4. hafta: L298N ve DC motor kontrolü',
    ],
    notes: [
      'Eğitim içerikleri, malzeme listesi ve simülatör Arduino Eğitimi sayfasında açık.',
    ],
    link: { to: '/arduino', label: 'Arduino Eğitimi sayfası' },
    applicationDeadline: null,
    applicationNote: null,
  },
  {
    id: 'rogoyato-tanisma-toplantisi-2025',
    title: 'ROGOYATO Tanışma Toplantısı',
    type: 'Tanışma Toplantısı',
    date: '11 Ekim 2025',
    location: 'Kocatepe Coffee 1919, Beştepe',
    status: 'closed',
    requiresApplication: false,
    summary:
      '2025-2026 güz dönemine başlarken yeni üyelerle tanıştığımız, sıcak ve yoğun katılımlı bir buluşma gerçekleştirdik.',
    body: [
      'Yeni döneme birlikte başlamak için düzenlediğimiz ROGOYATO Tanışma Toplantısı, 11 Ekim 2025 tarihinde Kocatepe Coffee 1919, Beştepe’de gerçekleşti.',
      'Toplantıda topluluk yapımızı, dönem hedeflerimizi, proje ve takım çalışma modelimizi yeni katılımcılarla paylaştık. Etkinlik boyunca üretim kültürümüzü, teknik eğitim yaklaşımımızı ve yarışma odaklı çalışma düzenimizi konuşma fırsatı bulduk.',
      'Katılımcılara sağlanan kahve indirimiyle daha sıcak ve samimi bir ortam oluştu; etkinlik sonunda yeni döneme birlikte güçlü bir başlangıç yapmış olduk. Katılım sağlayan herkese ve bizi ağırlayan @bestepecoffe1919 ekibine teşekkür ederiz.',
    ],
    coverImage: 'events/2025-10-11-rogoyato-tanisma/cover.webp',
    galleryImages: [
      'events/2025-10-11-rogoyato-tanisma/gallery-01.webp',
      'events/2025-10-11-rogoyato-tanisma/gallery-02.webp',
      'events/2025-10-11-rogoyato-tanisma/gallery-03.webp',
      'events/2025-10-11-rogoyato-tanisma/gallery-04.webp',
      'events/2025-10-11-rogoyato-tanisma/gallery-05.webp',
    ],
    agenda: [
      'Topluluk tanıtımı ve dönem başlangıç sunumu',
      'Takımlar, projeler ve eğitim planı hakkında bilgilendirme',
      'Soru-cevap ve serbest networking bölümü',
    ],
    notes: [
      'Etkinlik, yeni dönem üye kazanımı ve topluluk içi etkileşim için başlangıç buluşması olarak arşivlendi.',
      'Tanışma toplantısı sonrasında proje ve eğitim süreçlerine katılım ivmesi artırıldı.',
    ],
    applicationDeadline: null,
    applicationNote: null,
  },
  {
    id: 'cs-girlies-november-hackathon-2025',
    title: 'CS Girlies November Hackathon 2025',
    type: 'Hackathon',
    date: '14–16 Kasım 2025',
    location: 'TOBB ETÜ, TM107',
    status: 'closed',
    requiresApplication: false,
    summary:
      'CS Girlies’in düzenlediği, “Building Fun Learning Tools for Students” temalı November Hackathon 2025’e TOBB ETÜ’de ev sahipliği yaptık; katılımcılar üç gün boyunca TM107’de fikir geliştirdi, tasarladı ve kod yazdı.',
    body: [
      'CS Girlies’in düzenlediği November Hackathon 2025’in TOBB ETÜ’deki buluşmasına TOBB ETÜ ROGOYATO olarak ev sahipliği yaptık: organizatörlerle görüşerek etkinliği okulumuza getirdik, salonu ve çalışma ortamını sağladık. 14–16 Kasım 2025 tarihlerinde TM107’de gerçekleşen etkinliğin teması “Building Fun Learning Tools for Students” idi; katılımcılar üç gün boyunca öğrenciler için eğlenceli öğrenme araçları üzerine fikir geliştirdi, tasarladı ve kod yazdı.',
      'Kendi takımıyla gelenlerin yanı sıra bireysel başvuranları da uygun ekiplerle eşleştirdik; yazılımcı, tasarımcı ve fikir üreticisi farklı profilleri aynı masada buluşturduk.',
      'Hackathon boyunca hem bolca eğlenildi hem de kod yazıldı. Katılan herkese teşekkür ederiz; sonraki hackathonlarda görüşmek üzere!',
    ],
    coverImage: 'events/2025-11-14-cs-girlies-hackathon/cover.webp',
    galleryImages: [
      'events/2025-11-14-cs-girlies-hackathon/gallery-01.webp',
      'events/2025-11-14-cs-girlies-hackathon/gallery-02.webp',
      'events/2025-11-14-cs-girlies-hackathon/gallery-03.webp',
      'events/2025-11-14-cs-girlies-hackathon/gallery-04.webp',
      'events/2025-11-14-cs-girlies-hackathon/gallery-05.webp',
      'events/2025-11-14-cs-girlies-hackathon/gallery-06.webp',
    ],
    agenda: [
      'Takımların oluşturulması ve bireysel katılımcıların eşleştirilmesi',
      'Tema üzerine fikir geliştirme ve tasarım',
      'Kodlama ve prototip geliştirme',
    ],
    notes: [
      'Hackathon CS Girlies tarafından düzenlendi; TOBB ETÜ’deki buluşmaya ROGOYATO TM107’de ev sahipliği yaptı.',
      'Takımlar farklı profillerden katılımcıların eşleştirilmesiyle oluşturuldu.',
    ],
    applicationDeadline: null,
    applicationNote: null,
  },
  {
    id: 'intecro-robotics-teknik-gezi',
    title: "Intecro Robotics Teknik Gezisi",
    type: 'Teknik Gezi',
    date: '5 Mart 2026',
    location: 'Intecro Robotics',
    status: 'closed',
    requiresApplication: false,
    summary:
      'TOBB ETÜ ROGOYATO olarak ilk teknik gezimizi Intecro Robotics\'e düzenledik.',
    body: [
      'TOBB ETÜ ROGOYATO olarak ilk teknik gezimizi Intecro Robotics\'e düzenledik.',
      'Intecro, havacılıktan savunma sanayiine, denizcilikten otomotive kadar pek çok ağır sanayi sektörü için devasa robotik kaynak, kesim ve otomasyon sistemleri tasarlayıp kuran bir şirket. Gezi boyunca bu dev robot kollarının nasıl programlandığını, akıllı fabrika yazılımlarının ve otonom montaj hatlarının gerçekte nasıl çalıştığını yerinde inceleme şansımız oldu.',
      'Bizi ağırlayan ve üretim süreçleriyle ilgili tüm merak ettiklerimizi samimiyetle cevaplayan @intecro ekibine çok teşekkür ederiz.',
    ],
    coverImage: 'events/2026-03-05-intecro/main-photo.webp',
    galleryImages: [
      'events/2026-03-05-intecro/img-20260325-wa0003.webp',
      'events/2026-03-05-intecro/img-20260325-wa0004.webp',
      'events/2026-03-05-intecro/img-20260325-wa0005.webp',
      'events/2026-03-05-intecro/img-20260325-wa0006.webp',
      'events/2026-03-05-intecro/img-20260325-wa0007.webp',
      'events/2026-03-05-intecro/img-20260325-wa0008.webp',
      'events/2026-03-05-intecro/img-20260325-wa0009.webp',
      'events/2026-03-05-intecro/img-20260325-wa0011.webp',
    ],
    agenda: [
      'Firma tanıtımı ve üretim alanı gezisi',
      'Robotik kaynak ve otomasyon hatlarının incelenmesi',
      'Soru-cevap ve teknik sohbet',
    ],
    notes: [
      'Gezi, topluluğun ilk teknik gezi etkinliği olarak arşive eklendi.',
      'Katılımcılar üretim süreçlerini sahada gözlemleme fırsatı buldu.',
    ],
    applicationDeadline: null,
    applicationNote: null,
  },
]

export const competitionHighlights = [
  {
    id: 'udham-fikir-yerkon-2026',
    year: '2026',
    title: 'UDHAM Ar-Ge Fikir Yarışması | YERKON',
    result: 'Mansiyon Ödülü',
    badge: 'Mansiyon',
    stage: 'Mansiyon ödülü kazanıldı',
    detail:
      'YERKON takımımız, Ulaştırma ve Altyapı Bakanlığı Ulaştırma, Denizcilik ve Haberleşme Araştırmaları Merkezi Başkanlığı’nın (UDHAM) düzenlediği Ulaşan ve Erişen Türkiye 2053 Üniversiteler Arası Ar-Ge Fikir Yarışması’nda, GNSS’e alternatif karasal konumlandırma sistemi projesi YERKON ile mansiyon ödülü aldı.',
  },
  {
    id: 'teknofest-canbot-2025',
    year: '2026',
    title: 'TEKNOFEST Akıllı Ulaşım | CanBot',
    result: 'Ön Değerlendirme',
    score: '82.66',
    stage: 'Rapor aşaması başarıyla tamamlandı',
    detail:
      'CanBot projemiz ile Akıllı Ulaşım kategorisinde teknik rapor aşamasında güçlü bir başlangıç performansı yakaladık. Sistem mimarisi, karar algoritmaları ve saha uyarlaması başlıklarında net bir proje çerçevesi sunduk.',
  },
  {
    id: 'teknofest-serit-ihlali-2025',
    year: '2026',
    title: 'Kural Dışı Şerit Değiştirme Tespiti',
    result: 'Ön Değerlendirme',
    score: '79.33',
    stage: 'Analiz ve modelleme çıktıları tamamlandı',
    detail:
      'Görüntü işleme ve yapay zeka tabanlı yaklaşım ile şerit ihlali tespiti üzerine çalışan ekibimiz, ilk fazda ölçülebilir bir teknik çıktı seti ortaya koydu. Proje, veri işleme ve karar desteği hatlarında geliştirme ivmesini koruyor.',
  },
]

export const achievementStats = [
  {
    label: 'Topluluk Ölçeği',
    value: '500+',
    note: 'Kısa sürede sürdürülebilir büyüme gösteren aktif üye yapısı',
  },
  {
    label: 'Aktif Takım',
    value: '5',
    note: 'Savaşan İHA’dan sürü robotlarına uzanan aktif takım yapısı',
  },
  {
    label: 'Proje Hattı',
    value: '12',
    note: 'Mini sumodan otonom araç projelerine uzanan ürün yelpazesi',
  },
  {
    label: 'Teknik Eğitim',
    value: '6',
    note: '5 tamamlanan, 1 planlanan dönemlik teknik eğitim akışı',
  },
]

export const teamTracks = [
  {
    name: 'Savaşan İHA Takımı',
    focus: 'Otonom uçuş, hedef tespiti ve kilitlenme yapabilen İHA sistemleri',
    url: 'https://rogoyato.github.io/ikarus/',
  },
  {
    name: 'Nörobotik',
    focus: 'Beyin sinyallerini işleyen beyin-bilgisayar arayüzü uygulamaları',
  },
  {
    name: 'YERKON Takımı',
    focus: 'GNSS’e alternatif karasal konumlandırma sistemleri',
    url: 'https://yerkon.com',
  },
  {
    name: 'Sürü Robot Takımı',
    focus: 'Birbiriyle haberleşerek ortak görev yürüten çoklu robot sistemleri',
  },
  {
    name: 'AraşTr Takımı',
    focus: 'Akademik araştırma, literatür taraması ve yeni proje fikirlerinin geliştirilmesi',
  },
]

export const trainingRoadmap = [
  {
    term: '2023-2024 Güz',
    title: 'Cesium Eğitimi',
    status: 'Tamamlandı',
  },
  {
    term: '2024-2025 Güz',
    title: 'Arduino Robotik Kodlama Eğitimi',
    status: 'Tamamlandı',
  },
  {
    term: '2025-2026 Güz',
    title: 'Arduino Robotik Kodlama Eğitimi',
    status: 'Tamamlandı',
  },
  {
    term: '2025-2026 Bahar',
    title: 'PCB Tasarım Eğitimi',
    status: 'Tamamlandı',
  },
  {
    term: '2026-2027 Güz',
    title: 'Arduino Robotik Kodlama Eğitimi',
    status: 'Tamamlandı',
    link: '/arduino',
  },
  {
    term: '2026-2027 Bahar',
    title: '3 Boyutlu Yazıcı Eğitimi',
    status: 'Planlandı',
  },
]

export const participationHighlights = [
  'TEKNOFEST ve SUAS gibi ulusal ve uluslararası yarışmalara odaklanan proje gruplarımızla dönem boyunca yarışma hazırlıklarını aktif olarak sürdürüyoruz.',
  'Hackathonlarda çok takımlı çalışma modelimizle hızlı prototipleme pratiğimizi geliştiriyoruz.',
  'Teknik geliştirmeyi raporlama ve sunum disipliniyle birlikte yürütüyoruz.',
]

export const teamMembers = [
  {
    name: 'Mehmet Gönül',
    role: 'Başkan',
    photo: 'team/mehmet-gonul.webp',
  },
  {
    name: 'Elif Özge Yavuz',
    role: 'Başkan Yardımcısı',
    photo: 'team/elif-ozge-yavuz.webp',
  },
  {
    name: 'Ayşenur Kurt',
    role: 'YK Üyesi',
    photo: 'team/aysenur-kurt.webp',
  },
  {
    name: 'Hatice Melike Aydın',
    role: 'YK Üyesi',
    photo: 'team/hatice-melike-aydin.webp',
  },
  {
    name: 'İrem Aydın',
    role: 'YK Üyesi',
    photo: 'team/irem-aydin.webp',
  },
  {
    name: 'Kutsal Türkeroğlu',
    role: 'YK Üyesi',
    photo: 'team/kutsal-turkeroglu.webp',
  },
  {
    name: 'Mustafa Göktürk Binay',
    role: 'YK Üyesi',
    photo: 'team/mustafa-gokturk-binay.webp',
  },
  {
    name: 'S. Sıla Altay',
    role: 'YK Üyesi',
    photo: 'team/sila-altay.webp',
  },
  {
    name: 'Yavuz Selim Oktar',
    role: 'YK Üyesi',
    photo: 'team/yavuz-selim-oktar.webp',
  },
]
