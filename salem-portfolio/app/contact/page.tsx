import type { Metadata } from 'next';
import dynamic from 'next/dynamic';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';

const SITE_URL = 'https://salemrizk.online';

export const metadata: Metadata = {
  title: 'تواصل معنا | وكالة سعي للتسويق الرقمي',
  description:
    'تواصل مع وكالة سعي للتسويق الرقمي — اطلب عرض سعر مجاني أو استشارة. فريقنا يرد خلال 24 ساعة على واتساب أو الإيميل.',
  alternates: {
    canonical: `${SITE_URL}/contact`,
    languages: {
      'ar': `${SITE_URL}/contact`,
      'ar-EG': `${SITE_URL}/contact`,
      'en': `${SITE_URL}/contact`,
      'x-default': `${SITE_URL}/contact`,
    },
  },
  openGraph: {
    type: 'website',
    url: `${SITE_URL}/contact`,
    title: 'تواصل معنا | وكالة سعي للتسويق الرقمي',
    description: 'اطلب عرض سعر مجاني — فريقنا يرد خلال 24 ساعة.',
    images: [{ url: `${SITE_URL}/logo.png`, width: 1080, height: 1080, alt: 'وكالة سعي — تواصل معنا' }],
  },
  twitter: {
    card: 'summary_large_image',
    site: '@salemrizk',
    title: 'تواصل مع وكالة سعي',
    description: 'اطلب عرض سعر مجاني — رد خلال 24 ساعة.',
    images: [`${SITE_URL}/logo.png`],
  },
};

const breadcrumbSchema = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'الرئيسية', item: SITE_URL },
    { '@type': 'ListItem', position: 2, name: 'تواصل معنا', item: `${SITE_URL}/contact` },
  ],
};

// Lazy-load the contact section (it's a client component)
const ContactSection = dynamic(() => import('@/components/sections/Contact'), {
  loading: () => <div className="py-32 bg-saey-gray animate-pulse" />,
});

export default function ContactPage() {
  return (
    <main dir="rtl" className="min-h-screen bg-[#FBFCFF]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />

      {/* ── Hero ── */}
      <section className="relative bg-[#07152E] pt-32 pb-16 overflow-hidden">
        <div className="hidden md:block absolute top-0 left-1/4 w-96 h-96 bg-blue-600/10 rounded-full blur-[120px] pointer-events-none" />
        <div className="hidden md:block absolute bottom-0 right-1/4 w-80 h-80 bg-violet-600/10 rounded-full blur-[100px] pointer-events-none" />

        <div className="relative max-w-4xl mx-auto px-6 lg:px-8 text-center text-white">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-white/50 hover:text-white/80 text-sm mb-8 transition-colors"
          >
            <ArrowLeft size={14} />
            العودة للرئيسية
          </Link>

          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 border border-white/20 text-xs font-semibold tracking-widest text-white/70 mb-6">
            وكالة سعي للتسويق الرقمي
          </div>

          <h1 className="text-4xl sm:text-5xl font-black leading-tight mb-4">
            <span className="text-white">هيا نبني</span>
            {' '}
            <span className="bg-gradient-to-r from-[#146CFF] to-[#6A3DFF] bg-clip-text text-transparent">
              شيئاً استثنائياً
            </span>
          </h1>

          <p className="text-white/60 text-lg max-w-xl mx-auto leading-relaxed">
            أرسل لنا تفاصيل مشروعك وسنتواصل معك على واتساب خلال 24 ساعة بعرض سعر مخصص.
          </p>

          {/* Quick trust signals */}
          <div className="flex flex-wrap justify-center gap-3 mt-8">
            {['⚡ رد خلال 24 ساعة', '✅ بدون عقود', '🎯 عرض مجاني'].map((s) => (
              <span key={s} className="px-3 py-1.5 rounded-full bg-white/10 border border-white/15 text-white/70 text-xs font-semibold">
                {s}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* ── Contact Form Section ── */}
      <ContactSection />
    </main>
  );
}
