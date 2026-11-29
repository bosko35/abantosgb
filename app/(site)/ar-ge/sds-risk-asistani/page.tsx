import type { Metadata } from 'next'
import Link from 'next/link'
import { FileSearch, AlertTriangle, ClipboardCheck, UserCheck, ShieldCheck, BookOpen, Lock, ChevronRight } from 'lucide-react'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'

const siteUrl = 'https://abantosgb.com'
const pageUrl = `${siteUrl}/ar-ge/sds-risk-asistani`

export const metadata: Metadata = {
  title: 'SDS Risk Asistanı: Yapay Zekâ Destekli Kimyasal Risk Değerlendirmesi',
  description:
    'Güvenlik bilgi formlarından (SDS) tehlike ifadeleri ve sınır değerleri çıkaran, uzman onaylı kimyasal risk değerlendirmesi taslağı hazırlayan Ar-Ge projemiz. Deri ve kimya sektörü, Bolu.',
  keywords: [
    'SDS risk değerlendirmesi',
    'güvenlik bilgi formu',
    'kimyasal risk değerlendirmesi',
    'tabakhane kimyasal',
    'yapay zekâ İSG',
    'Abant OSGB',
  ],
  alternates: { canonical: pageUrl },
  openGraph: {
    title: 'SDS Risk Asistanı | Abant OSGB',
    description: 'Güvenlik bilgi formlarından uzman onaylı kimyasal risk değerlendirmesi taslağı.',
    url: pageUrl,
    siteName: 'Abant OSGB',
    locale: 'tr_TR',
  },
}

const breadcrumbJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Abant OSGB', item: siteUrl },
    { '@type': 'ListItem', position: 2, name: 'Ar-Ge', item: `${siteUrl}/ar-ge/sds-risk-asistani` },
    { '@type': 'ListItem', position: 3, name: 'SDS Risk Asistanı', item: pageUrl },
  ],
} as const

const status = [
  { label: 'Aşama', value: 'Geliştirme ve saha denemesi' },
  { label: 'Deneme', value: 'Bugüne kadar 235 güvenlik bilgi formu' },
  { label: 'İlk kullanım alanı', value: 'Deri ve deri kimyasalları, Gerede Deri İhtisas OSB' },
  { label: 'Destek', value: "TÜBİTAK 1507 KOBİ Ar-Ge Başlangıç Destek Programı'nın bir sonraki çağrısına başvurmayı planlıyoruz" },
]

const steps = [
  {
    icon: FileSearch,
    title: "SDS'yi okur",
    text: 'Türkçe veya İngilizce, taranmış ya da dijital PDF güvenlik bilgi formlarından ürün adını, tehlike ifadelerini (H-ifadeleri), maruziyet sınır değerlerini ve karışım bileşenlerini çıkarır.',
  },
  {
    icon: AlertTriangle,
    title: 'Eksikleri gösterir',
    text: 'Formda eksik bölüm, eski tarih ya da birbiriyle çelişen bilgi varsa işaretler. Tedarikçiden yeni form istenmesi gereken ürünleri listeler.',
  },
  {
    icon: ClipboardCheck,
    title: 'Risk taslağı önerir',
    text: 'Kimyasalın kullanıldığı bölüm ve işlem bilgisiyle bir risk puanı ve önlem önerisi hazırlar.',
  },
  {
    icon: UserCheck,
    title: 'Uzman onaylar',
    text: 'Uzman öneriyi kabul eder, düzeltir ya da reddeder. Onaylanmayan hiçbir sonuç rapora girmez.',
  },
]

const principles = [
  {
    icon: ShieldCheck,
    title: 'Karar uzmanda',
    text: 'Araç taslak hazırlar; risk puanını ve önlemi iş güvenliği uzmanı onaylar.',
  },
  {
    icon: BookOpen,
    title: 'Kaynak gösterir',
    text: "Her bilginin SDS'nin hangi bölümünden alındığı görünür, böylece uzman kontrol edebilir.",
  },
  {
    icon: Lock,
    title: 'Veri işletmede kalır',
    text: 'Müşteri SDS’leri ve envanter bilgileri yalnızca o işletmenin değerlendirmesi için kullanılır.',
    kvkkLink: true,
  },
]

const team = [
  { name: 'Doç. Dr. Sanaz Lakestani Sarkarati', role: 'Çevre mühendisi. Proje yürütücüsü.' },
  {
    name: 'Ayhan Milli',
    role: 'A Sınıfı İş Güvenliği Uzmanı, Bolu Abant İzzet Baysal Üniversitesi öğretim görevlisi, Marmara Üniversitesi İş Güvenliği doktora öğrencisi. Deri sektöründe Fine-Kinney risk değerlendirmesi üzerine yayını var. Bolu Abant İzzet Baysal Üniversitesi ile yapılan sözleşme kapsamında akademik danışman; ürün tasarımı ve yazılım.',
  },
  { name: 'Abant OSGB iş güvenliği uzmanları ve işyeri hekimi', role: 'Aracı sahada deneyen ve sonuçlarını kontrol eden ekip.' },
]

const faqs = [
  {
    q: 'Yapay zekâ risk değerlendirmesini tek başına mı yapıyor?',
    a: "Hayır. 6331 sayılı Kanun'a göre risk değerlendirmesi işveren adına, iş güvenliği uzmanı ve işyeri hekiminin katılımıyla yapılır. Araç yalnızca SDS'deki bilgileri düzenler ve bir taslak önerir. Sorumluluk ve son karar uzmandadır.",
  },
  {
    q: "Hangi SDS'leri okuyabiliyor?",
    a: 'Türkçe ve İngilizce, dijital ya da taranmış PDF formları. Okunamayan veya eksik bölümler kullanıcıya ayrıca gösterilir.',
  },
  {
    q: 'Ne zaman kullanıma açılacak?',
    a: 'Şu an kendi müşterilerimizde deniyoruz. Dış kullanıcılarla deneme için iletişim formundan başvurabilirsiniz.',
  },
]

const faqJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faqs.map(({ q, a }) => ({
    '@type': 'Question',
    name: q,
    acceptedAnswer: { '@type': 'Answer', text: a },
  })),
} as const

export default function SdsRiskAsistaniPage() {
  return (
    <>
      <Navbar />
      <main className="pt-28 md:pt-36 pb-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />
          <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
          <nav aria-label="Sayfa konumu" className="mb-6">
            <ol className="flex flex-wrap items-center gap-2 text-sm font-medium text-brand-text/70">
              <li>
                <Link href="/" className="text-brand-navy transition-colors hover:text-brand-gold">www.abantosgb.com</Link>
              </li>
              <li aria-hidden><ChevronRight className="h-4 w-4 text-brand-text/50" /></li>
              <li>Ar-Ge</li>
              <li aria-hidden><ChevronRight className="h-4 w-4 text-brand-text/50" /></li>
              <li className="font-semibold text-brand-navy">SDS Risk Asistanı</li>
            </ol>
          </nav>

          <header className="max-w-3xl">
            <p className="text-sm font-medium text-emerald-600">Abant OSGB · Ar-Ge</p>
            <h1 className="mt-1 text-3xl md:text-5xl font-bold text-brand-navy">SDS Risk Asistanı</h1>
            <p className="mt-3 text-xl font-semibold text-brand-navy/80">
              Güvenlik bilgi formlarından kimyasal risk değerlendirmesine: uzman onaylı, yapay zekâ destekli taslak
            </p>
            <p className="mt-4 text-lg text-brand-text/75 leading-relaxed">
              Tabakhane, kimya ve boya gibi çok tehlikeli işyerlerinde onlarca, bazen yüzlerce kimyasal kullanılır. Her birinin
              güvenlik bilgi formu (SDS) okunmalı, tehlike ifadeleri ve maruziyet sınır değerleri risk değerlendirmesine
              aktarılmalıdır. Bu iş bugün elle yapılıyor. Uzun sürüyor ve dikkat dağıldığında hata yapılabiliyor.
            </p>
            <p className="mt-3 text-lg text-brand-text/75 leading-relaxed">
              SDS Risk Asistanı&apos;nı bu işi hızlandırmak için geliştiriyoruz. Son kararı her zaman iş güvenliği uzmanı verir.
            </p>
          </header>

          {/* Durum */}
          <section aria-label="Proje durumu" className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {status.map(({ label, value }) => (
              <div key={label} className="rounded-2xl border border-brand-navy/10 bg-white/80 p-5 shadow-soft backdrop-blur-md">
                <div className="text-xs font-semibold uppercase tracking-wide text-brand-text/60">{label}</div>
                <div className="mt-1 font-semibold text-brand-navy">{value}</div>
              </div>
            ))}
          </section>

          {/* Ne yapıyor */}
          <section className="mt-14">
            <h2 className="text-2xl md:text-3xl font-semibold text-brand-navy">Ne yapıyor?</h2>
            <ol className="mt-6 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
              {steps.map(({ icon: Icon, title, text }, i) => (
                <li key={title} className="rounded-2xl border border-white/40 bg-white/80 p-6 shadow-soft backdrop-blur-md">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-brand-gradient text-white">
                    <Icon className="h-5 w-5" aria-hidden />
                  </span>
                  <div className="mt-4 text-xs font-semibold text-brand-gold">Adım {i + 1}</div>
                  <h3 className="mt-1 text-lg font-semibold text-brand-navy">{title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-brand-text/75">{text}</p>
                </li>
              ))}
            </ol>
          </section>

          {/* Neden */}
          <section className="mt-14 max-w-3xl">
            <h2 className="text-2xl md:text-3xl font-semibold text-brand-navy">Neden geliştiriyoruz?</h2>
            <p className="mt-4 text-brand-text/75 leading-relaxed">
              Abant OSGB olarak Gerede Deri İhtisas OSB&apos;deki tabakhanelere ve Bolu&apos;daki sanayi işletmelerine İSG hizmeti
              veriyoruz. Kimyasal envanteri çıkarmak ve SDS&apos;leri risk değerlendirmesine işlemek sahadaki en çok zaman alan
              işlerden biri. Aracı önce kendi işimizde kullanıyor, sonuçlarını uzmanlarımızın elle yaptığı değerlendirmelerle
              karşılaştırıyoruz. Bugüne kadar 235 güvenlik bilgi formu üzerinde deneme yaptık.
            </p>
            <p className="mt-3 text-brand-text/75 leading-relaxed">
              Kendi operasyonumuz için daha önce iki araç geliştirdik ve bunları her gün kullanıyoruz: İSG-KATİP sözleşme
              kayıtlarını kontrol eden bir ön kontrol aracı ve personel ile saha takip uygulaması. SDS Risk Asistanı, başka
              OSGB&apos;lerin ve sanayi işletmelerinin de kullanması için tasarladığımız ilk ürün.
            </p>
          </section>

          {/* İlkeler */}
          <section className="mt-14">
            <h2 className="text-2xl md:text-3xl font-semibold text-brand-navy">İlkelerimiz</h2>
            <div className="mt-6 grid gap-6 md:grid-cols-3">
              {principles.map(({ icon: Icon, title, text, kvkkLink }) => (
                <article key={title} className="rounded-2xl border border-white/40 bg-white/80 p-6 shadow-soft backdrop-blur-md">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-brand-navy/5 text-brand-navy">
                    <Icon className="h-5 w-5" aria-hidden />
                  </span>
                  <h3 className="mt-4 text-lg font-semibold text-brand-navy">{title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-brand-text/75">
                    {text}
                    {kvkkLink ? (
                      <>
                        {' '}Ayrıntılar için{' '}
                        <Link href="/kvkk" className="font-medium text-brand-navy underline hover:text-brand-gold">
                          KVKK Aydınlatma Metni
                        </Link>
                        .
                      </>
                    ) : null}
                  </p>
                </article>
              ))}
            </div>
          </section>

          {/* Ekip */}
          <section className="mt-14">
            <h2 className="text-2xl md:text-3xl font-semibold text-brand-navy">Ekip</h2>
            <ul className="mt-6 grid gap-4 md:grid-cols-3">
              {team.map(({ name, role }) => (
                <li key={name} className="rounded-2xl border border-brand-navy/10 bg-white/80 p-5 shadow-soft backdrop-blur-md">
                  <div className="font-semibold text-brand-navy">{name}</div>
                  <p className="mt-1 text-sm leading-relaxed text-brand-text/70">{role}</p>
                </li>
              ))}
            </ul>
          </section>

          {/* Çağrı */}
          <section className="mt-14 rounded-2xl bg-brand-navy p-8 text-white md:p-10">
            <h2 className="text-2xl md:text-3xl font-semibold">Birlikte çalışmak ister misiniz?</h2>
            <p className="mt-4 max-w-3xl text-white/80 leading-relaxed">
              Tabakhane, kimya ya da boya sektöründe çalışıyor ve kimyasal envanterinizi düzenlemek istiyorsanız deneme
              kullanıcılarımız arasında yer alabilirsiniz. Başka bir OSGB iseniz ve aracı kendi işinizde kullanmak istiyorsanız
              bize yazın.
            </p>
            <div className="mt-6">
              <Link href="/iletisim" className="btn-primary btn-cta">İletişime Geç</Link>
            </div>
          </section>

          {/* SSS */}
          <section className="mt-14 max-w-3xl">
            <h2 className="text-2xl md:text-3xl font-semibold text-brand-navy">Sık sorulan sorular</h2>
            <div className="mt-6 space-y-4">
              {faqs.map(({ q, a }) => (
                <details key={q} className="rounded-xl border border-brand-navy/10 bg-white/80 p-5 shadow-soft">
                  <summary className="cursor-pointer font-semibold text-brand-navy">{q}</summary>
                  <p className="mt-3 text-sm leading-relaxed text-brand-text/75">{a}</p>
                </details>
              ))}
            </div>
          </section>

          {/* English summary */}
          <section lang="en" className="mt-14 max-w-3xl border-t border-brand-navy/10 pt-10">
            <h2 className="text-xl md:text-2xl font-semibold text-brand-navy">SDS Risk Assistant: English summary</h2>
            <p className="mt-4 text-sm leading-relaxed text-brand-text/75">
              Abant OSGB is an authorised occupational health and safety provider in Bolu, Türkiye (Ministry of Labour
              authorisation OSGB-5019). We serve leather tanneries in the Gerede Leather Organised Industrial Zone and other
              industrial companies in the region.
            </p>
            <p className="mt-3 text-sm leading-relaxed text-brand-text/75">
              We are building the SDS Risk Assistant, a tool that reads chemical Safety Data Sheets (Turkish or English, scanned
              or digital), extracts hazard statements, exposure limits and mixture data, flags missing or inconsistent
              information, and drafts a chemical risk assessment. A certified safety professional reviews and approves every
              result; nothing goes into a report without that approval.
            </p>
            <p className="mt-3 text-sm leading-relaxed text-brand-text/75">
              The tool is in development and is being tested in our own client work; so far we have tested it on 235 Safety Data
              Sheets. We plan to apply to TÜBİTAK&apos;s 1507 SME R&amp;D programme with this project in its next call. We
              already use two internal tools in daily operations: a compliance checker for İSG-KATİP, Türkiye&apos;s national OHS
              services registry, and a personnel and field-work tracking application.
            </p>
            <p className="mt-3 text-sm leading-relaxed text-brand-text/75">
              Team: Assoc. Prof. Dr. Sanaz Lakestani Sarkarati, environmental engineer (project lead); Ayhan Milli, Class A safety
              specialist, university lecturer and PhD student in occupational safety (academic advisor under a contract with Bolu
              Abant İzzet Baysal University); and our safety specialists and occupational physician.
            </p>
            <p className="mt-3 text-sm leading-relaxed text-brand-text/75">
              Contact:{' '}
              <a href="mailto:info@abantosgb.com" className="font-medium text-brand-navy underline hover:text-brand-gold">
                info@abantosgb.com
              </a>
            </p>
          </section>
        </div>
      </main>
      <Footer />
    </>
  )
}
