import type { ServicePageData } from "./index";

const contact = { label: "Planlama için iletişime geçin", href: "/iletisim" };
const partners = { title: "Çözüm ortağı hizmetleri", href: "/hizmetler/cozum-ortagi-hizmetleri" };
const risk = { title: "İşyeri risk değerlendirmesi", href: "/hizmetler/risk-analizi-bolu" };

export const mobil: ServicePageData = {
  slug: "mobil-saglik-taramasi-bolu",
  title: "Bolu’da mobil sağlık taraması koordinasyonu",
  hero: {
    tagline: "Mobil sağlık taramalarını ve tetkikleri çözüm ortaklarımız gerçekleştirir. Abant OSGB, işyerinizle hizmet sağlayıcı arasındaki iletişimi ve saha takvimini koordine eder.",
    primaryCta: contact,
  },
  scope: {
    intro: "Abant OSGB’nin mobil sağlık taraması için Bakanlık onayı bulunmuyor. Taramayı yapacak kuruluşu, sunacağı hizmetleri ve teklif koşullarını randevudan önce öğrenebilirsiniz.",
    bullets: [
      "İlk görüşmede işletmenin ilçesini, çalışan sayısını ve vardiya saatlerini paylaşın.",
      "İşyeri hekiminizin belirlediği tetkik türlerini belirtin. İletişim formuna çalışan isimleri, sağlık raporları veya test sonuçları eklemeyin.",
      "Çözüm ortağı, işitme testi veya solunum fonksiyon testi gibi taleplerin hangilerini işyerinde karşılayabileceğini teyit eder.",
    ],
  },
  process: [
    { step: 1, title: "Talep", desc: "Çalışan sayısını vardiyalara göre ayırarak hizmet sağlayıcıya iletiriz." },
    { step: 2, title: "Teklif", desc: "Çözüm ortağı kapsamı ve ücreti bildirir. Teklifi onayladığınızda ziyaret saatlerini birlikte belirleriz." },
    { step: 3, title: "Saha günü", desc: "Çözüm ortağının ekibi taramayı gerçekleştirir ve sonuçların nasıl teslim edileceğini açıklar." },
  ],
  faq: [
    { q: "Taramayı kim faturalandırır?", a: "Sağlık hizmetini sunan çözüm ortağı kendi hizmetini ayrıca faturalandırır." },
    { q: "Gerede’de iki vardiyaya ayrı saat ayrılabilir mi?", a: "Her vardiyanın çalışan sayısını ve saatlerini iletin. Çözüm ortağının müsaitliğine göre ayrı zaman aralıkları planlayabiliriz." },
  ],
  related: [partners, { title: "İşyeri hekimliği", href: "/hizmetler/isyeri-hekimligi-bolu" }],
  seo: {
    title: "Bolu Mobil Sağlık Taraması Koordinasyonu",
    description: "Bolu ve ilçelerinde mobil sağlık taramalarını çözüm ortaklarımız gerçekleştirir. Abant OSGB, işyerinizin vardiyalarına göre saha ziyaretini koordine eder.",
  },
};

export const kontrol: ServicePageData = {
  slug: "periyodik-kontrol-bolu",
  title: "Bolu’da iş ekipmanlarının periyodik kontrolü",
  hero: {
    tagline: "Abant OSGB ekipman listenizi ve ziyaret takvimini düzenler. Kontrolleri çözüm ortaklarımız gerçekleştirir ve raporları kendileri hazırlar.",
    primaryCta: contact,
  },
  scope: {
    intro: "Teklif için her ekipmanın türünü, adedini ve bulunduğu bölümü listeleyin. Aynı modelden birden fazla ekipman varsa envanter numaralarını ekleyin.",
    bullets: [
      "Kaldırma ekipmanları için vinç, forklift ve caraskalları ayrı satırlarda belirtin.",
      "Basınçlı ekipmanlar için kompresör, hava tankı ve kazan bilgilerini paylaşın.",
      "Elektrik ve topraklama tesisatı kontrolleri için bina ve pano sayılarını ekleyin.",
    ],
  },
  process: [
    { step: 1, title: "Envanter", desc: "Listenizi önceki raporlarla karşılaştırarak eklenen veya taşınan ekipmanları belirleriz." },
    { step: 2, title: "Ziyaret", desc: "Çözüm ortağı erişim ve duruş ihtiyacını bildirir. Bakım ekibinizle uygun zaman aralığını seçeriz." },
    { step: 3, title: "Takip", desc: "Çözüm ortağının raporundaki bulguları ekipman numarasıyla eşleştirir, yapılacak işleri işletmenizle takip ederiz." },
  ],
  faq: [
    { q: "Birden fazla tesisi tek listede gönderebilir miyiz?", a: "Evet. Her satıra tesis adresini ve bölüm adını eklerseniz ziyaretleri konuma göre gruplandırabiliriz." },
    { q: "Kontrol ücretini kim belirler?", a: "Çözüm ortağı ekipman türü, adet ve saha koşullarına göre ayrı teklif verir." },
  ],
  related: [partners, risk],
  seo: {
    title: "Bolu Periyodik Kontrol ve Ekipman Planlaması",
    description: "Vinç, forklift, basınçlı ekipman ve tesisat kontrollerini çözüm ortaklarımız yapar. Abant OSGB ile ekipman listenizi ve saha takvimini planlayın.",
  },
};

export const ortam: ServicePageData = {
  slug: "ortam-olcumleri-bolu",
  title: "Bolu’da işyeri ortam ölçümleri",
  hero: {
    tagline: "Ölçüm ve raporlamayı çözüm ortağı laboratuvar yürütür. Abant OSGB, ölçülecek bölümleri ve uygun üretim saatlerini işletmenizle birlikte planlar.",
    primaryCta: contact,
  },
  scope: {
    intro: "Ölçüm talebinde bölüm adıyla birlikte o bölümde yapılan işi de belirtin. Örneğin bir ahşap atölyesinde kesim ve zımparalama işlemleri farklı zamanlarda yapılıyorsa iki çalışma aralığını da paylaşın.",
    bullets: [
      "Gürültü ve titreşim için kullanılan makineyi ve çalışma süresini belirtin.",
      "Toz ve kimyasal maruziyet taleplerinde işlemi ve kullanılan malzemeleri listeleyin.",
      "Aydınlatma ve termal konfor için çalışma alanlarını ve vardiya saatlerini ekleyin.",
    ],
  },
  process: [
    { step: 1, title: "Bölüm listesi", desc: "Saha bilgilerini ve işletmenizin ölçüm taleplerini laboratuvara iletiriz." },
    { step: 2, title: "Ölçüm planı", desc: "Laboratuvar ölçüm yöntemini, noktalarını ve sürelerini belirler. Üretim takviminizle uyumlu bir gün seçeriz." },
    { step: 3, title: "Sonuçlar", desc: "Laboratuvar raporu düzenler. Bulguları risk değerlendirmesi ve alınacak önlemler açısından işletmenizle ele alırız." },
  ],
  faq: [
    { q: "Tüm ölçümler aynı gün yapılabilir mi?", a: "Bu, işlemlerin hangi vardiyada yapıldığına ve ölçüm sürelerine bağlıdır. Laboratuvar, takvimi teklif aşamasında netleştirir." },
    { q: "Eski raporu paylaşmak yararlı mı?", a: "Evet. Önceki ölçüm noktalarını ve sonrasında değişen makineleri birlikte değerlendirebiliriz." },
  ],
  related: [partners, risk],
  seo: {
    title: "Bolu İşyeri Ortam Ölçümleri",
    description: "Bolu’da gürültü, toz, aydınlatma ve kimyasal maruziyet ölçümlerini çözüm ortağı laboratuvar gerçekleştirir. Ziyaretinizi üretim saatlerine göre planlayın.",
  },
};

export const acil: ServicePageData = {
  slug: "acil-durum-plani-bolu",
  title: "Bolu’da işyeri acil durum planı",
  hero: {
    tagline: "Abant OSGB, işyerinizin yerleşimini ve vardiya düzenini inceleyerek ekiplerin görevlerini, iletişim sırasını ve tahliye düzenini işletmenizle birlikte planlar.",
    primaryCta: contact,
  },
  scope: {
    intro: "İlk görüşme için güncel kat planını, bölüm listesini ve vardiya bilgilerini hazırlayın. Önceki bir tatbikatta aksayan noktalar varsa bunları da görüşmeye ekleyin.",
    bullets: [
      "Her bölümde çalışanların yanı sıra ziyaretçi ve taşeronların bulunduğu alanları belirleriz.",
      "Gece ve gündüz vardiyalarında kimlerin görev alabileceğini inceleriz.",
      "Mevcut planla sahadaki çıkışları ve toplanma alanlarını karşılaştırırız.",
    ],
  },
  process: [
    { step: 1, title: "Saha incelemesi", desc: "Üretim, depo ve ofis alanlarını bölüm sorumlularıyla birlikte gezeriz." },
    { step: 2, title: "Planın hazırlanması", desc: "İşyerine özgü senaryoları, ekip görevlerini ve haberleşme zincirini taslakta bir araya getiririz." },
    { step: 3, title: "Gözden geçirme", desc: "Taslağı vardiya sorumlularıyla değerlendirir ve değişiklikleri plana işleriz." },
  ],
  faq: [
    { q: "Mevcut planı güncelleyebilir miyiz?", a: "Mevcut planınızı ve son değişiklikleri paylaşın. Yeni bölümleri, taşınan ekipmanları ve değişen görevleri birlikte inceleyebiliriz." },
    { q: "Tatbikat organizasyonu da dahil mi?", a: "Tatbikat talebinizi ayrıca belirtin. Organizasyonu çözüm ortaklarımızla ayrı bir hizmet olarak planlarız." },
  ],
  related: [risk, { title: "İş güvenliği uzmanı hizmeti", href: "/hizmetler/is-guvenligi-bolu" }],
  seo: {
    title: "Bolu İşyeri Acil Durum Planı ve Tahliye Planlaması",
    description: "Bolu’daki işletmeniz için acil durum planı hazırlayın veya mevcut planı güncelleyin. Saha incelemesi, vardiya görevleri ve tahliye düzenini birlikte ele alalım.",
  },
};
