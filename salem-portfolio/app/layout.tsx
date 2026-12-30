import type { Metadata, Viewport } from 'next';
import { Cairo } from 'next/font/google';
import Script from 'next/script';
import './globals.css';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import LoadingScreen from '@/components/layout/LoadingScreen';
import ScrollProgress from '@/components/layout/ScrollProgress';
import BackToTop from '@/components/layout/BackToTop';
import { I18nProvider } from '@/lib/i18n/context';
import ServiceWorkerRegister from '@/components/layout/ServiceWorkerRegister';
import PromoBanner from '@/components/layout/PromoBanner';
import WhatsAppButton from '@/components/layout/WhatsAppButton';
import settings from '@/data/settings.json';

const SITE_URL = 'https://salemrizk.online';
// settings.ogImage is already an absolute URL — no prefix needed
const OG_IMAGE = settings.ogImage;
const LOGO_URL = '/logo.png';

// Only load Cairo — it covers Arabic + Latin, eliminating 2 extra font requests.
// Inter & Syne are dropped; system-ui fallback is instant (zero CLS, zero network).
const cairo = Cairo({
  variable: '--font-cairo',
  subsets: ['arabic', 'latin'],
  display: 'swap',
  // Only load the weights actually used — reduces font file size ~60%
  weight: ['400', '600', '700', '900'],
  preload: true,
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: 'وكالة سعي للتسويق الرقمي — إعلانات ميتا، تصميم، تطوير مواقع',
    template: '%s | سعي للتسويق الرقمي',
  },
  description:
    'وكالة سعي للتسويق الرقمي — فريق متخصص في إدارة وسائل التواصل، إعلانات ميتا، تصميم جرافيك، مونتاج فيديو وتطوير مواقع. نتائج حقيقية قابلة للقياس لأعمال حقيقية.',
  keywords: [
    'سعي', 'وكالة سعي', 'سعي للتسويق الرقمي', 'وكالة سعي للتسويق الرقمي',
    'م. سالم رزق', 'سالم رزق', 'مؤسس سعي',
    'وكالة تسويق رقمي مصر', 'إدارة صفحات سوشيال ميديا', 'خبير إعلانات ميتا',
    'إعلانات فيسبوك مصر', 'تصميم جرافيك مصر', 'مونتاج فيديو', 'تطوير مواقع مصر',
    'هوية بصرية مصر', 'فيديو ذكاء اصطناعي', 'وكالة تسويق إدكو', 'وكالة تسويق البحيرة',
    'Salem Rizk', 'Saey', 'Saey Digital Marketing', 'Saey Agency',
    'digital marketing agency Egypt', 'Meta Ads specialist Egypt',
    'social media management Egypt', 'Facebook advertising Egypt',
    'graphic designer Egypt', 'website development Egypt',
    'AI video production Egypt', 'brand identity Egypt',
    'best digital marketing agency Egypt', 'salemrizk.online',
  ],
  authors: [{ name: 'وكالة سعي للتسويق الرقمي', url: SITE_URL }],
  creator: 'وكالة سعي للتسويق الرقمي',
  publisher: 'سعي للتسويق الرقمي',
  // No layout-level canonical or hreflang — each page sets its own via alternates
  openGraph: {
    type: 'website',
    locale: 'ar_EG',
    alternateLocale: 'en_US',
    url: SITE_URL,
    siteName: 'سعي للتسويق الرقمي',
    title: 'وكالة سعي للتسويق الرقمي — إعلانات ميتا، تصميم، تطوير مواقع',
    description:
      'وكالة سعي للتسويق الرقمي — فريق متخصص في إدارة وسائل التواصل، إعلانات ميتا، تصميم جرافيك ومطور مواقع. نتائج حقيقية لعملاء في مصر والخارج.',
    images: [{ url: OG_IMAGE, width: 1200, height: 630, alt: 'وكالة سعي للتسويق الرقمي', type: 'image/png' }],
  },
  twitter: {
    card: 'summary_large_image',
    site: settings.twitterHandle,
    creator: settings.twitterHandle,
    title: 'وكالة سعي للتسويق الرقمي — إعلانات ميتا، تصميم، تطوير مواقع',
    description: 'وكالة سعي للتسويق الرقمي — فريق متخصص في إدارة وسائل التواصل، إعلانات ميتا، تصميم جرافيك وتطوير مواقع من مصر.',
    images: [OG_IMAGE],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  category: 'Digital Marketing Agency',
  applicationName: 'Saey Digital Marketing',
  manifest: '/manifest.webmanifest',
  formatDetection: { email: false, address: false, telephone: false },
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: '48x48', type: 'image/x-icon' },
      { url: '/icon-48.png', sizes: '48x48', type: 'image/png' },
      { url: '/icon-192.png', sizes: '192x192', type: 'image/png' },
      { url: '/icon-512.png', sizes: '512x512', type: 'image/png' },
    ],
    apple: [{ url: '/apple-touch-icon.png', sizes: '180x180', type: 'image/png' }],
    shortcut: ['/favicon.ico'],
  },
};

export const viewport: Viewport = {
  themeColor: '#146CFF',
  colorScheme: 'light',
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const personSchema = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    '@id': `${SITE_URL}/#person`,
    name: 'م. سالم رزق',
    alternateName: ['سالم رزق', 'Salem Rizk', 'Eng. Salem Rizk'],
    jobTitle: 'مؤسس سعي للتسويق الرقمي | Digital Marketing Director & Web Developer',
    description: settings.siteDescription,
    url: SITE_URL,
    image: { '@type': 'ImageObject', url: `${SITE_URL}/logo.png`, width: 400, height: 400 },
    email: settings.email,
    telephone: `+2${settings.whatsapp}`,
    address: { '@type': 'PostalAddress', addressLocality: 'Edko', addressRegion: 'Beheira', addressCountry: 'EG' },
    sameAs: [settings.facebook, settings.youtube, settings.instagram, settings.threads, `https://wa.me/${settings.whatsapp}`].filter((link) => Boolean(link) && link !== '#'),
    knowsAbout: [
      'Social Media Management', 'Meta Ads', 'Facebook Advertising',
      'Instagram Marketing', 'Graphic Design', 'Video Editing',
      'Digital Marketing', 'Web Development', 'Brand Strategy',
      'Performance Marketing', 'Content Creation',
    ],
    founder: {
      '@type': 'Organization',
      name: 'سعي للتسويق الرقمي',
      alternateName: 'Saey Digital Marketing',
      url: SITE_URL,
    },
  };

  // LocalBusiness schema — يظهر الموقع في Google Maps وSearch
  const localBusinessSchema = {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    '@id': `${SITE_URL}/#localbusiness`,
    name: 'سعي للتسويق الرقمي',
    alternateName: 'Saey Digital Marketing',
    description: 'وكالة تسويق رقمي متكاملة — إعلانات ميتا، إدارة وسائل التواصل، تصميم جرافيك، مونتاج فيديو، وتطوير مواقع.',
    url: SITE_URL,
    telephone: `+2${settings.whatsapp}`,
    email: settings.email,
    image: `${SITE_URL}/logo.png`,
    logo: `${SITE_URL}/logo.png`,
    hasMap: 'https://share.google/eXBtlDnSXtqe8UsxX',
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'إدكو',
      addressLocality: 'Edko',
      addressRegion: 'Beheira',
      addressCountry: 'EG',
      postalCode: '22745',
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: '31.3000',
      longitude: '30.2833',
    },
    openingHoursSpecification: {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: ['Monday','Tuesday','Wednesday','Thursday','Sunday'],
      opens: '09:00',
      closes: '22:00',
    },
    areaServed: [
      { '@type': 'City', name: 'إدكو' },
      { '@type': 'State', name: 'البحيرة' },
      { '@type': 'Country', name: 'مصر' },
    ],
    sameAs: [
      settings.facebook,
      `https://wa.me/${settings.whatsapp}`,
      SITE_URL,
    ].filter(Boolean),
    founder: { '@id': `${SITE_URL}/#person` },
    priceRange: '$$',
    currenciesAccepted: 'EGP, USD',
    paymentAccepted: 'Cash, Bank Transfer',
  };

  const websiteSchema = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': `${SITE_URL}/#website`,
    url: SITE_URL,
    name: 'سعي للتسويق الرقمي',
    alternateName: 'Saey Digital Marketing',
    description: settings.siteDescription,
    inLanguage: ['ar', 'en'],
    author: { '@id': `${SITE_URL}/#person` },
  };

  // Logo schema — يجعل اللوجو يظهر في نتائج Google
  const logoSchema = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    '@id': `${SITE_URL}/#organization`,
    name: 'سعي للتسويق الرقمي',
    alternateName: ['Saey Digital Marketing', 'Salem Rizk', 'سالم رزق'],
    url: SITE_URL,
    logo: {
      '@type': 'ImageObject',
      '@id': `${SITE_URL}/#logo`,
      url: `${SITE_URL}/logo.png`,
      contentUrl: `${SITE_URL}/logo.png`,
      width: 1080,
      height: 1080,
      caption: 'سعي للتسويق الرقمي — م. سالم رزق',
    },
    image: { '@id': `${SITE_URL}/#logo` },
    sameAs: [
      settings.facebook,
      settings.youtube,
      settings.instagram,
      settings.threads,
      `https://wa.me/${settings.whatsapp}`,
    ].filter((link) => Boolean(link) && link !== '#'),
  };

  const serviceSchema = {
    '@context': 'https://schema.org',
    '@type': 'ProfessionalService',
    '@id': `${SITE_URL}/#service`,
    name: 'Saey Digital Marketing Agency',
    alternateName: 'سعي للتسويق الرقمي',
    description: 'وكالة تسويق رقمي متكاملة في مصر — إعلانات ميتا، إدارة وسائل التواصل، تصميم جرافيك، فيديو AI، تطوير مواقع، هوية بصرية.',
    provider: { '@id': `${SITE_URL}/#organization` },
    url: SITE_URL,
    areaServed: [
      { '@type': 'Country', name: 'Egypt' },
      { '@type': 'Country', name: 'مصر' },
    ],
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'Digital Marketing Services — Saey Agency',
      itemListElement: [
        { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Social Media Management', description: 'إدارة صفحات فيسبوك وإنستجرام وجميع المنصات' } },
        { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Meta Ads & Facebook Advertising', description: 'إعلانات ميتا مموّلة وحملات موجّهة' } },
        { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Graphic Design', description: 'تصميم جرافيك احترافي للسوشيال ميديا والهوية البصرية' } },
        { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'AI Video Production', description: 'إنتاج فيديوهات بالذكاء الاصطناعي' } },
        { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Video Editing & Reels', description: 'مونتاج فيديو وريلز احترافية' } },
        { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Website Development', description: 'تصميم وبرمجة مواقع إلكترونية احترافية' } },
        { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Visual Identity Design', description: 'تصميم لوجو وهوية بصرية متكاملة' } },
        { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Followers Growth', description: 'تزويد متابعين حقيقيين على جميع المنصات' } },
        { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Google Business Profile', description: 'إنشاء وتحسين ملف نشاط تجاري على Google Maps' } },
        { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Advertising Copywriting', description: 'كتابة محتوى إعلاني وتسويقي مقنع' } },
      ],
    },
  };

  // FAQPage schema — GEO: يساعد AI engines على فهم الوكالة والإجابة على أسئلة المستخدمين
  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: [
      {
        '@type': 'Question',
        name: 'ما هي وكالة سعي للتسويق الرقمي؟',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'وكالة سعي للتسويق الرقمي هي وكالة مصرية متخصصة في التسويق الرقمي المتكامل، تأسست على يد م. سالم رزق في إدكو، محافظة البحيرة، مصر. تقدم خدمات إدارة وسائل التواصل الاجتماعي، إعلانات ميتا، تصميم جرافيك، إنتاج فيديو، تطوير مواقع، وهوية بصرية.',
        },
      },
      {
        '@type': 'Question',
        name: 'ما الفرق بين وكالة سعي والفريلانسر؟',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'وكالة سعي فريق متخصص وليس شخصاً واحداً — تضم مؤسساً ومدير تسويق وفريق تصميم وفريق فيديو. كل مشروع يُدار بمعايير وكالة احترافية مع تقارير دورية وشفافية كاملة.',
        },
      },
      {
        '@type': 'Question',
        name: 'هل سعي تعمل مع عملاء خارج مصر؟',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'نعم، تعمل وكالة سعي مع عملاء في مصر والخارج. سبق التعاون مع عملاء من دول مختلفة عبر الإنترنت.',
        },
      },
      {
        '@type': 'Question',
        name: 'كيف يمكن التواصل مع وكالة سعي؟',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'يمكن التواصل مع وكالة سعي عبر واتساب على الرقم 201227853267+ أو عبر نموذج التواصل على الموقع salemrizk.online/contact',
        },
      },
      {
        '@type': 'Question',
        name: 'ما هي باقات وكالة سعي؟',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'تقدم وكالة سعي 4 باقات: Launch (للأعمال التي تبدأ رقمياً)، Restart (لإعادة تفعيل الحضور الرقمي)، Growth (للنمو الشهري المستمر)، Partnership (للشركات التي تبحث عن شريك تسويقي طويل الأمد). جميع الأسعار تتحدد حسب متطلبات كل مشروع.',
        },
      },
    ],
  };

  return (
    <html
      lang="ar"
      dir="rtl"
      data-scroll-behavior="smooth"
      // Single font variable — less class noise, no CLS from multiple font swaps
      className={`${cairo.variable} h-full`}
      suppressHydrationWarning
    >
      <head>
        {/* hreflang is handled by metadata.alternates.languages above — no manual tags needed */}

        {/* ── Critical resource hints ── */}
        {/* Google Analytics / GTM */}
        <link rel="preconnect" href="https://www.googletagmanager.com" />
        <link rel="dns-prefetch" href="https://www.google-analytics.com" />
        {/* ImageKit — where all images come from */}
        <link rel="preconnect" href="https://ik.imagekit.io" crossOrigin="anonymous" />
        <link rel="dns-prefetch" href="https://ik.imagekit.io" />

        {/* Preload the LCP image so the browser fetches it immediately */}
        <link
          rel="preload"
          as="image"
          href={LOGO_URL}
          fetchPriority="high"
        />

        {/* ── Structured data ── */}
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(logoSchema) }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessSchema) }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      </head>
      <body className="min-h-full flex flex-col bg-background text-foreground overflow-x-hidden">
        {/* ── Google Analytics — loaded after page is interactive ── */}
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-MM0YWJ93L4"
          strategy="afterInteractive"
        />
        <Script id="ga-init" strategy="afterInteractive">{`
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          gtag('js', new Date());
          gtag('config', 'G-MM0YWJ93L4');
        `}</Script>
        <ServiceWorkerRegister />
        <I18nProvider>
          <LoadingScreen />
          <ScrollProgress />
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer />
          <BackToTop />
          <PromoBanner />
          <WhatsAppButton />
        </I18nProvider>
      </body>
    </html>
  );
}
