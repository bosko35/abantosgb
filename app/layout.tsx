import type { Metadata } from 'next'
import { Analytics } from '@vercel/analytics/next'
import { SpeedInsights } from '@vercel/speed-insights/next'
import FloatingWhatsApp from '@/components/FloatingWhatsApp'
import './globals.css'
// Inter font is imported globally via app/globals.css

const siteUrl = 'https://abantosgb.com'
const organizationJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'ProfessionalService',
  '@id': `${siteUrl}#organization`,
  name: 'Abant OSGB',
  legalName: 'Abant Ortak Sağlık ve Güvenlik Birimi Limited Şirketi',
  taxID: '0012772427',
  vatID: '0012772427',
  url: siteUrl,
  description:
    'Abant OSGB, Bolu iş sağlığı ve güvenliği hizmetlerinde risk analizi, iş güvenliği uzmanlığı, İSG eğitimleri ve danışmanlık sunar.',
  image: `${siteUrl}/brand/logo-horizontal.png`,
  logo: `${siteUrl}/brand/logo-mark.png`,
  email: 'info@abantosgb.com',
  telephone: '+905323373814',
  address: {
    '@type': 'PostalAddress',
    streetAddress: 'Aktaş Mah. Taşhancılar Cd. No:31 B/22',
    addressLocality: 'Bolu',
    addressRegion: 'Bolu',
    postalCode: '14100',
    addressCountry: 'TR',
  },
  geo: { '@type': 'GeoCoordinates', latitude: 40.7293945, longitude: 31.6101212 },
  openingHoursSpecification: [
    {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
      opens: '09:00',
      closes: '18:00',
    },
  ],
  sameAs: [
    'https://www.instagram.com/abantosgb',
    'https://www.linkedin.com/company/abantosgb',
    'https://yandex.com.tr/maps/org/abant_osgb/16330991671/',
    'https://www.google.com/maps/search/?api=1&query=Abant%20OSGB%2C%20Bolu&query_place_id=ChIJEUzpNas_nUARBPEpcU7cxWc',
  ],
  areaServed: [
    { '@type': 'AdministrativeArea', name: 'Bolu' },
    ...['Bolu Merkez', 'Gerede', 'Mudurnu', 'Mengen', 'Göynük', 'Yeniçağa', 'Dörtdivan', 'Seben', 'Kıbrıscık'].map(
      (name) => ({ '@type': 'City', name, containedInPlace: { '@type': 'AdministrativeArea', name: 'Bolu' } }),
    ),
  ],
  knowsAbout: ['İş sağlığı ve güvenliği', 'İş güvenliği uzmanlığı', 'İşyeri hekimliği', 'Risk değerlendirmesi', 'Acil durum eylem planı', 'İSG eğitimleri'],
  priceRange: '$$',
  foundingDate: '2025-09-18',
  hasCredential: {
    '@type': 'EducationalOccupationalCredential',
    name: 'OSGB Yetki Belgesi OSGB-5019',
    credentialCategory: 'Yetki Belgesi',
    recognizedBy: { '@type': 'GovernmentOrganization', name: 'T.C. Çalışma ve Sosyal Güvenlik Bakanlığı' },
    dateCreated: '2025-10-31',
  },
  hasMap: 'https://www.google.com/maps/search/?api=1&query=Abant%20OSGB%2C%20Bolu&query_place_id=ChIJEUzpNas_nUARBPEpcU7cxWc',
} as const

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: 'Bolu OSGB | İş Güvenliği Uzmanı ve İşyeri Hekimi – Abant OSGB',
    template: '%s | Abant OSGB',
  },
  description:
    "Abant OSGB, Bolu'da Bakanlık yetkili ortak sağlık ve güvenlik birimidir (OSGB-5019). Bolu Merkez, Gerede, Mudurnu, Mengen ve diğer ilçelerde iş güvenliği uzmanı, işyeri hekimi, risk değerlendirmesi ve İSG eğitimleri.",
  keywords: [
    'Abant OSGB',
    'Bolu Abant OSGB',
    'iş sağlığı ve güvenliği',
    'risk analizi Bolu',
    'İSG eğitimleri',
    'iş güvenliği uzmanı',
  ],
  category: 'professional services',
  applicationName: 'Abant OSGB',
  alternates: {
    canonical: '/',
  },
  openGraph: {
    type: 'website',
    locale: 'tr_TR',
    url: siteUrl,
    siteName: 'Abant OSGB',
    title: 'Abant OSGB | Bolu İş Sağlığı ve Güvenliği Hizmetleri',
    description:
      "Abant OSGB, Bolu'da iş sağlığı ve güvenliği risk analizi, iş güvenliği uzmanı görevlendirmesi ve İSG eğitimleri sunar.",
    images: [
      {
        url: `${siteUrl}/brand/logo-horizontal.png`,
        width: 1200,
        height: 630,
        alt: 'Abant OSGB',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Abant OSGB | Bolu İş Sağlığı ve Güvenliği Hizmetleri',
    description: "Bolu ve çevresinde Abant OSGB'den iş sağlığı ve güvenliği risk analizi, danışmanlık ve eğitim hizmetleri.",
    images: [`${siteUrl}/brand/logo-horizontal.png`],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-snippet': -1,
      'max-image-preview': 'large',
      'max-video-preview': -1,
    },
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="tr" className="scroll-smooth">
      <head>
        <script
          id="organization-schema"
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
        />
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(c,l,a,r,i,t,y){c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);})(window, document, "clarity", "script", "u7bpjeeodm");`,
          }}
        />
      </head>
      <body className="bg-brand-gray text-brand-text">
        {children}
        <FloatingWhatsApp />
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  )
}
