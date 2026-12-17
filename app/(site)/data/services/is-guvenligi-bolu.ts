import { acil } from "./saha-hizmetleri";
import type { ServicePageData } from "./index";

const data: ServicePageData = {
  slug: "is-guvenligi-bolu",
  title: "Bolu’da iş güvenliği uzmanı hizmeti",
  hero: {
    subtitle: "Abant OSGB",
    tagline:
      "Abant OSGB, Bolu iş sağlığı ve güvenliği süreçlerinde mevzuata uygun, ölçülebilir ve sürdürülebilir koruyucu sistemler kuruyor.",
    primaryCta: { label: "Teklif Al", href: "/iletisim" },
  },
  highlights: [
    { label: "Yasal Dayanak", value: "6331 sayılı kanun" },
    { label: "Kapsam", value: "Acil durum planı, KKD yönetimi, periyodik denetim" },
    { label: "Teslim Modeli", value: "Yerinde + doküman teslim" },
    { label: "Bölge", value: "Bolu ve ilçeleri" },
  ],
  toc: [
    "Neleri Kapsıyoruz?",
    "Nasıl Çalışıyoruz?",
    "Teslim Ettiğimiz Dokümanlar",
    "Sektörel Uyarlamalar",
    "Sık Sorulan Sorular",
  ],
  scope: {
    intro:
      "İş yerinizin risk profilini ve mevzuat gerekliliklerini dikkate alarak koruyucu ve önleyici İSG uygulamalarını kurarız.",
    bullets: [
      "Acil durum planlarının hazırlanması ve tatbikat planları",
      "KKD envanteri, zimmet ve eğitimlerin yönetimi",
      "Periyodik kontrol ve saha denetimleri, uygunsuzluk takibi",
    ],
  },
  process: [
    { step: 1, title: "Mevcut Durum Analizi", desc: "Doküman taraması ve saha gözlemleri" },
    { step: 2, title: "Planlama", desc: "Acil durum, eğitim ve denetim takvimi" },
    { step: 3, title: "Uygulama", desc: "Saha uygulamaları, KKD ve prosedürler" },
    { step: 4, title: "Denetim", desc: "Periyodik kontroller ve raporlama" },
    { step: 5, title: "İyileştirme", desc: "Aksiyonlar ve süreklilik" },
  ],
  deliverables: [
    "Acil Durum Planı",
    "Eğitim Planı ve Katılım Kayıtları",
    "KKD Zimmet ve Envanter Kayıtları",
    "Periyodik Kontrol ve Denetim Raporları",
  ],
  sectors: [
    "Gıda ve tarım işleme",
    "Metal/imalat",
    "İnşaat ve şantiye",
    "Lojistik/depoculuk",
    "Eğitim/ofis",
  ],
  faq: [
    {
      q: "İş güvenliği hizmetleri neden zorunludur?",
      a: "6331 sayılı kanun, işverenlere çalışanların güvenliğini sağlama yükümlülüğü getirir ve uygulama kayıtlarıyla ispatlanır.",
    },
    {
      q: "Denetimlerde neler kontrol edilir?",
      a: "Acil durum planı ve ekipleri, eğitim kayıtları, KKD zimmetleri, periyodik kontrol raporları ve saha uygunsuzlukları.",
    },
  ],
  cta: {
    banner: "Bolu’da işletmeniz için İSG uygulamalarını birlikte planlayalım.",
    primary: { label: "Teklif Al", href: "/iletisim" },
    secondary: { label: "Telefon", href: "tel:05323373814" },
  },
  related: [
    { title: acil.title, href: `/hizmetler/${acil.slug}` },
  ],
  seo: {
    title: "Bolu İş Güvenliği Uzmanı Hizmeti",
    description:
      "Abant OSGB, Bolu'da iş sağlığı ve güvenliği uygulamalarında acil durum planı, KKD yönetimi, periyodik denetimler ve mevzuat uyumu sağlar. Ücretsiz keşif için bize ulaşın.",
    keywords: ["Bolu iş güvenliği", "OSGB Bolu", "İSG hizmeti", "mevzuat uyumu"],
  },
};

export default data;
