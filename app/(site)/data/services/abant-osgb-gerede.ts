import type { ServicePageData } from "./index";

const data: ServicePageData = {
  slug: "abant-osgb-gerede",
  title: "Gerede'de OSGB hizmeti: iş güvenliği uzmanı ve işyeri hekimi",
  hero: {
    subtitle: "Abant OSGB · Gerede",
    tagline:
      "Deri İhtisas OSB'deki tabakhaneden D-100 üzerindeki dinlenme tesisine kadar, Gerede'deki işyerlerine yerinde iş sağlığı ve güvenliği hizmeti.",
    primaryCta: { label: "Teklif Al", href: "/iletisim" },
    secondaryCta: { label: "Yasal Süreyi Hesapla", href: "/hesaplama" },
  },
  highlights: [
    { label: "Bölge", value: "Deri İhtisas OSB, Gerede OSB ve ilçe merkezi" },
    { label: "Öne çıkan sektör", value: "Deri işleme ve deri kimyasalları" },
    { label: "Tabakhanenin tehlike sınıfı", value: "Çok tehlikeli (NACE 15.11)" },
    { label: "Yetki belgesi", value: "OSGB-5019" },
  ],
  toc: [
    "Gerede'de neleri kapsıyoruz?",
    "Nasıl çalışıyoruz?",
    "Teslim ettiğimiz dokümanlar",
    "Gerede'de hizmet verdiğimiz işyeri türleri",
    "Sık sorulan sorular",
    "İlgili sayfalar",
  ],
  scope: {
    intro:
      "Gerede'de iki ayrı sanayi bölgesi var ve ikisinin riskleri aynı değil. Deri İhtisas OSB'de kimyasal, ıslak zemin, döner dolap ve atık su öne çıkar. Gerede OSB'de ise metal, tekstil, gıda ve orman ürünleri tesisleri çalışır; orada makine, toz, gürültü ve istifleme konuşulur. Risk değerlendirmesini hazır şablonla değil, tesisinizi bölüm bölüm gezerek hazırlıyoruz. Ekibimizin deri sektöründe saha ve akademik deneyimi var. Tabakhanede bölüm bölüm baktıklarımız:",
    bullets: [
      "Ham deri deposu: elle taşıma, tuz, biyolojik etkenler, forklift ve yaya yolu",
      "Islak işlemler ve dolaplar: sülfürlü ve asitli çözeltilerin karışması, hidrojen sülfür gazı, kapak açıkken çalışma, enerji kesme ve kilitleme",
      "Sıkma, yarma, tıraş ve zımpara: makine koruyucuları, acil durdurma, deri tozu, gürültü",
      "Boya ve finisaj: çözücü buharı, havalandırma, yangın ve patlama riski",
      "Kimyasal deposu: güvenlik bilgi formları (SDS), birbirine karışmaması gereken ürünler, dökülme seti, göz ve boy duşu",
      "Arıtma, kanal ve havuzlar: kapalı alan izni, gaz ölçümü, kurtarma planı",
    ],
  },
  process: [
    { step: 1, title: "Keşif", desc: "Tesisi geziyoruz. Çalışan sayınız, NACE kodunuz, kimyasal listeniz ve son risk değerlendirmenizin tarihi elinizdeyse iş hızlanır." },
    { step: 2, title: "Teklif ve sözleşme", desc: "Yasal asgari süreyi hesaplıyoruz. Uzman, hekim ve gerekiyorsa diğer sağlık personeli görevlendirmesi İSG-KATİP üzerinden yapılıyor." },
    { step: 3, title: "Risk değerlendirmesi ve acil durum planı", desc: "Her bölüm için tehlike, önlem, sorumlu kişi ve tarih yazılıyor." },
    { step: 4, title: "Düzenli ziyaret", desc: "Gerede aylık rotamızda; ziyaret günlerini önceden birlikte belirliyoruz." },
    { step: 5, title: "Takip", desc: "Açık kalan eksikleri, eğitimleri ve muayene tarihlerini izliyoruz." },
  ],
  deliverables: [
    "Bölüm bazında risk değerlendirmesi raporu",
    "Kimyasal dökülme ve gaz çıkışı senaryolarını içeren acil durum planı",
    "Kimyasal envanteri ve SDS takip listesi",
    "Döner dolap, pres, tıraş ve yarma için güvenli çalışma talimatları",
    "Kapalı alan çalışma izni formu",
    "Yıllık çalışma planı ve eğitim kayıtları",
    "Sağlık gözetimi kayıtları",
    "Tespit ve öneri defteri kayıtları",
  ],
  sectors: [
    "Tabakhaneler ve yarı mamul deri işleyen tesisler",
    "Deri kimyasalları depoları ve uygulama laboratuvarları",
    "Yapımı süren fabrikalar ve şantiyeler",
    "Gerede OSB'deki metal, tekstil, gıda ve orman ürünleri tesisleri",
    "D-100 üzerindeki akaryakıt istasyonları, lokantalar ve dinlenme tesisleri",
    "İlçe merkezindeki mağaza, ofis, atölye ve hizmet işletmeleri",
  ],
  faq: [
    {
      q: "Tabakhaneler hangi tehlike sınıfında?",
      a: "Deri ve kürkün tabaklanması, işlenmesi ve boyanması (NACE 15.11) çok tehlikeli sınıftadır. Deriden çanta, saraciye ve ayakkabı imalatı tehlikeli, yalnızca deri toptan ticareti ise az tehlikeli sınıfta yer alır. Belirleyici olan, işyerinizdeki asıl iş ve SGK kaydınızdaki NACE kodudur; ilk görüşmede birlikte kontrol ederiz.",
    },
    {
      q: "Tabakhanem için ayda kaç saat uzman ve hekim gerekir?",
      a: "Çok tehlikeli sınıfta çalışan başına ayda en az 40 dakika iş güvenliği uzmanı ve 15 dakika işyeri hekimi süresi gerekir. 25 çalışanı olan bir tabakhanede bu, ayda en az 16 saat 40 dakika uzman, 6 saat 15 dakika hekim ve 4 saat 10 dakika diğer sağlık personeli demektir. Kendi sayınız için süre hesaplama sayfamızı kullanabilirsiniz.",
    },
    {
      q: "Diğer sağlık personeli zorunlu mu?",
      a: "Çok tehlikeli sınıfta 10 ve üzeri çalışanı olan işyerlerinde zorunludur. Tam süreli işyeri hekimi görevlendirilen işyerlerinde bu zorunluluk aranmaz.",
    },
    {
      q: "Risk değerlendirmesi, eğitim ve muayene ne sıklıkla yenilenir?",
      a: "Çok tehlikeli sınıfta risk değerlendirmesi ve acil durum planı en geç iki yılda bir, periyodik muayene en geç yılda bir yenilenir. Temel eğitim yılda en az bir kez, en az 8 ders saati olarak tekrarlanır. Tatbikat da en geç yılda bir yapılır. Yeni makine, yeni kimyasal ya da iş kazası gibi durumlarda bu süreler beklenmez.",
    },
    {
      q: "Deri OSB'de fabrikam henüz inşaat aşamasında. Ne zaman başlamalıyım?",
      a: "Risk değerlendirmesi yönetmeliğe göre tasarım veya kuruluş aşamasında başlar. Dolap yerleşimi, kimyasal deposu, havalandırma ve atık su hattı daha projedeyken ele alınırsa sonradan yapılacak değişikliğin masrafı azalır. Bina inşaatı da çok tehlikeli sınıftadır ve şantiyede ayrıca iş güvenliği uzmanı ve işyeri hekimi görevlendirilmesi gerekir.",
    },
    {
      q: "Bakım duruşunda arıtma, kanal ve havuz temizliği için ne yapmalıyız?",
      a: "Bu alanlara izin formu, gaz ölçümü ve havalandırma olmadan girilmemelidir. Dışarıda gözcü bulunmalı, kurtarma ekipmanı hazır olmalı ve gaz ölçümü iş boyunca sürmelidir. Hidrojen sülfür yüksek derişimde koku duyusunu körelttiği için \"koku yok\" demek güvenli demek değildir. Duruş tarihinizi önceden bildirirseniz izin formlarını ve çalışan bilgilendirmesini birlikte hazırlarız.",
    },
    {
      q: "Ortam ölçümü ve sağlık taramalarını siz mi yapıyorsunuz?",
      a: "Hangi ölçüm ve tetkikin gerektiğini uzmanımız ve hekimimiz belirler. Ölçümleri yetkili laboratuvarlar, mobil sağlık taramalarını çözüm ortaklarımız yapar; planlamayı biz yürütürüz.",
    },
  ],
  related: [
    { title: "Deri ve Kimya Sektöründe İSG", href: "/hizmetler/deri-ve-kimya-sektorunde-isg" },
    { title: "Süre Hesaplama", href: "/hesaplama" },
    { title: "Bolu İşyeri Hekimliği", href: "/hizmetler/isyeri-hekimligi-bolu" },
    { title: "Bolu Risk Analizi", href: "/hizmetler/risk-analizi-bolu" },
    { title: "Çözüm Ortağı Hizmetleri (ölçüm, tetkik)", href: "/hizmetler/cozum-ortagi-hizmetleri" },
    { title: "Ar-Ge projemiz – SDS Risk Asistanı", href: "/ar-ge/sds-risk-asistani" },
    { title: "Bolu'daki OSGB hizmetlerimiz (ana sayfa)", href: "/" },
  ],
  cta: {
    banner: "Gerede'deki işyeriniz için teklif alın.",
    primary: { label: "Teklif Al", href: "/iletisim" },
    secondary: { label: "0532 337 38 14", href: "tel:05323373814" },
  },
  seo: {
    title: "Gerede OSGB Hizmeti: İş Güvenliği Uzmanı ve İşyeri Hekimi",
    description:
      "Gerede Deri İhtisas OSB, Gerede OSB ve ilçe merkezindeki işyerlerine iş güvenliği uzmanı ve işyeri hekimi. Tabakhaneye özel risk değerlendirmesi. OSGB-5019.",
    keywords: ["Gerede OSGB", "Gerede iş güvenliği uzmanı", "Gerede işyeri hekimi", "Gerede Deri OSB", "tabakhane iş güvenliği", "Abant OSGB"],
  },
};

export default data;
