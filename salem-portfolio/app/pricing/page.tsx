import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowLeft, CheckCircle2, ArrowRight } from 'lucide-react';

const SITE_URL = 'https://salemrizk.online';

export const metadata: Metadata = {
  title: 'الباقات والأسعار | وكالة سعي للتسويق الرقمي',
  description:
    'استعرض باقات وكالة سعي للتسويق الرقمي — ثلاث باقات مرنة بدون عقود إجبارية. إدارة وسائل التواصل، إعلانات ميتا، تصميم جرافيك وتطوير مواقع. اطلب عرض سعر مجاني.',
  alternates: {
    canonical: `${SITE_URL}/pricing`,
    languages: {
      'ar': `${SITE_URL}/pricing`,
      'ar-EG': `${SITE_URL}/pricing`,
      'en': `${SITE_URL}/pricing`,
      'x-default': `${SITE_URL}/pricing`,
    },
  },
  openGraph: {
    type: 'website',
    url: `${SITE_URL}/pricing`,
    title: 'الباقات والأسعار | وكالة سعي للتسويق الرقمي',
    description: 'ثلاث باقات مرنة بدون عقود إجبارية — اطلب عرض سعر مجاني الآن.',
    images: [{ url: `${SITE_URL}/logo.png`, width: 1080, height: 1080, alt: 'وكالة سعي — الباقات والأسعار' }],
  },
  twitter: {
    card: 'summary_large_image',
    site: '@salemrizk',
    title: 'الباقات والأسعار | وكالة سعي',
    description: 'ثلاث باقات مرنة بدون عقود إجبارية.',
    images: [`${SITE_URL}/logo.png`],
  },
};

const plans = [
  {
    id: 'starter',
    name: 'الباقة الأساسية',
    name_en: 'Starter Plan',
    tagline: 'للأعمال التي تبدأ رقمياً',
    tagline_en: 'For businesses starting their digital journey',
    color: '#146CFF',
    features_ar: [
      'إدارة منصة واحدة (فيسبوك أو إنستجرام)',
      'تصميم 15 بوست شهرياً',
      '2 ريلز شهرياً',
      'إدارة التعليقات والرسائل',
      'تقرير أداء شهري',
      'استشارة استراتيجية',
    ],
    features_en: [
      'Management of 1 platform (Facebook or Instagram)',
      '15 designed posts/month',
      '2 Reels/month',
      'Comments & messages management',
      'Monthly performance report',
      'Strategic consultation',
    ],
  },
  {
    id: 'growth',
    name: 'باقة النمو',
    name_en: 'Growth Plan',
    tagline: 'للأعمال التي تريد نتائج أسرع',
    tagline_en: 'For businesses that want faster results',
    badge_ar: 'الأكثر طلباً',
    badge_en: 'Most Popular',
    color: '#6A3DFF',
    highlight: true,
    features_ar: [
      'إدارة منصتين (فيسبوك + إنستجرام)',
      'تصميم 25 بوست شهرياً',
      '5 ريلز شهرياً',
      'إدارة حملات ميتا (إعلانات مدفوعة)',
      'تصميم هوية بصرية (أول شهر)',
      'إدارة التعليقات والرسائل',
      'تقارير أداء أسبوعية',
      'استراتيجية محتوى كاملة',
    ],
    features_en: [
      'Management of 2 platforms (Facebook + Instagram)',
      '25 designed posts/month',
      '5 Reels/month',
      'Meta Ads management',
      'Visual identity design (first month)',
      'Comments & messages management',
      'Weekly performance reports',
      'Full content strategy',
    ],
  },
  {
    id: 'elite',
    name: 'الباقة المتكاملة',
    name_en: 'Elite Plan',
    tagline: 'حضور رقمي شامل ومتكامل',
    tagline_en: 'Complete and comprehensive digital presence',
    color: '#f59e0b',
    features_ar: [
      'إدارة كل المنصات',
      'تصميم غير محدود',
      'ريلز وفيديوهات احترافية',
      'إدارة حملات ميتا متقدمة',
      'تطوير موقع إلكتروني',
      'هوية بصرية متكاملة',
      'تقارير يومية وشهرية',
      'مدير حساب مخصص',
      'أولوية في الرد والتنفيذ',
    ],
    features_en: [
      'Management of all platforms',
      'Unlimited designs',
      'Professional Reels & videos',
      'Advanced Meta Ads management',
      'Website development',
      'Complete visual identity',
      'Daily & monthly reports',
      'Dedicated account manager',
      'Priority response & execution',
    ],
  },
] as const;

const trustSignals = [
  { icon: '✅', ar: 'بدون عقود إجبارية', en: 'No forced contracts' },
  { icon: '⚡', ar: 'رد خلال 24 ساعة', en: '24h response' },
  { icon: '📊', ar: 'تقارير شهرية شفافة', en: 'Transparent reports' },
  { icon: '🎯', ar: 'نتائج أو لا نتائج', en: 'Results or nothing' },
];

const breadcrumbSchema = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'الرئيسية', item: SITE_URL },
    { '@type': 'ListItem', position: 2, name: 'الباقات', item: `${SITE_URL}/pricing` },
  ],
};

export default function PricingPage() {
  return (
    <main dir="rtl" className="min-h-screen bg-[#FBFCFF]">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />

      {/* ── Hero ── */}
      <section className="relative bg-[#07152E] pt-32 pb-20 overflow-hidden">
        <div className="hidden md:block absolute top-0 left-1/4 w-96 h-96 bg-blue-600/10 rounded-full blur-[120px] pointer-events-none" />
        <div className="hidden md:block absolute bottom-0 right-1/4 w-80 h-80 bg-violet-600/10 rounded-full blur-[100px] pointer-events-none" />

        <div className="relative max-w-5xl mx-auto px-6 lg:px-8 text-center text-white">
          <Link href="/" className="inline-flex items-center gap-2 text-white/50 hover:text-white/80 text-sm mb-8 transition-colors">
            <ArrowLeft size={14} />
            العودة للرئيسية
          </Link>

          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 border border-white/20 text-xs font-semibold tracking-widest text-white/70 mb-6">
            باقات وكالة سعي
          </div>

          <h1 className="text-4xl sm:text-5xl md:text-6xl font-black leading-tight mb-5">
            <span className="text-white">باقات مرنة</span>
            <br />
            <span className="bg-gradient-to-r from-[#146CFF] to-[#6A3DFF] bg-clip-text text-transparent">
              بدون عقود إجبارية
            </span>
          </h1>

          <p className="text-white/60 text-lg max-w-2xl mx-auto leading-relaxed mb-10">
            كل باقة مصممة لمرحلة مختلفة من نمو عملك. الأسعار تختلف حسب متطلبات مشروعك — اطلب عرض سعر مجاني.
          </p>

          {/* Trust signals strip */}
          <div className="flex flex-wrap justify-center gap-3">
            {trustSignals.map((s) => (
              <span key={s.ar} className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/10 border border-white/15 text-white/70 text-xs font-semibold">
                <span>{s.icon}</span> {s.ar}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* ── Plans ── */}
      <section className="max-w-6xl mx-auto px-6 lg:px-8 py-20">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {plans.map((plan) => (
            <div
              key={plan.id}
              className={`relative rounded-3xl border-2 bg-white overflow-hidden flex flex-col ${'highlight' in plan && plan.highlight
                  ? 'border-violet-400 shadow-2xl shadow-violet-100/60 scale-[1.02]'
                  : 'border-blue-100 hover:border-blue-200 hover:shadow-xl hover:shadow-blue-100/40'
              } transition-all duration-300`}
            >
              {/* Badge */}
              {'badge_ar' in plan && plan.badge_ar && (
                <div className="absolute top-5 left-5 px-3 py-1 rounded-full text-xs font-black text-white" style={{ background: plan.color }}>
                  {plan.badge_ar}
                </div>
              )}

              {/* Top accent */}
              <div className="h-1.5 w-full" style={{ background: `linear-gradient(90deg, ${plan.color}, ${plan.color}80)` }} />

              <div className="p-8 flex flex-col flex-1">
                {/* Name */}
                <div className="mb-5">
                  <h2 className="text-xl font-black text-saey-navy">{plan.name}</h2>
                  <p className="text-saey-muted text-xs mt-1">{plan.tagline}</p>
                </div>

                {/* Price placeholder */}
                <div className="rounded-2xl px-5 py-4 mb-6 text-center border" style={{ backgroundColor: `${plan.color}10`, borderColor: `${plan.color}25` }}>
                  <p className="text-saey-muted text-xs mb-1">السعر يبدأ من</p>
                  <p className="font-black text-lg" style={{ color: plan.color }}>حسب المتطلبات</p>
                  <p className="text-saey-muted text-xs mt-1">اطلب عرض سعر مجاني</p>
                </div>

                {/* Features */}
                <ul className="space-y-3 flex-1 mb-8">
                  {plan.features_ar.map((f, fi) => (
                    <li key={fi} className="flex items-start gap-2.5">
                      <CheckCircle2 size={16} className="flex-shrink-0 mt-0.5" style={{ color: plan.color }} />
                      <span className="text-saey-muted text-sm leading-relaxed">{f}</span>
                    </li>
                  ))}
                </ul>

                {/* CTA */}
                <Link
                  href="/contact"
                  className="flex items-center justify-center gap-2 w-full py-3.5 rounded-xl font-bold text-sm transition-all duration-200 hover:-translate-y-0.5 active:scale-95"
                  style={
                    'highlight' in plan && plan.highlight
                      ? { background: `linear-gradient(135deg, ${plan.color}, ${plan.color}cc)`, color: '#fff', boxShadow: `0 6px 24px ${plan.color}40` }
                      : { backgroundColor: `${plan.color}10`, color: plan.color, border: `2px solid ${plan.color}30` }
                  }
                >
                  اطلب عرض سعر
                  <ArrowRight size={15} className="rotate-180" />
                </Link>
              </div>
            </div>
          ))}
        </div>

        {/* Custom plan */}
        <div className="mt-10 rounded-3xl bg-[#07152E] p-10 text-center text-white">
          <p className="text-white/60 text-sm font-semibold tracking-widest uppercase mb-3">باقة مخصصة</p>
          <h2 className="text-2xl sm:text-3xl font-black mb-3">مشروعك يستحق استراتيجية مخصصة</h2>
          <p className="text-white/60 max-w-xl mx-auto mb-8">
            لو مشروعك مختلف أو ما وجدت الباقة المناسبة — تواصل معنا وسنصمم لك حلاً يناسب أهدافك وميزانيتك بالضبط.
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 px-8 py-4 rounded-xl bg-saey-blue hover:bg-blue-700 text-white font-bold transition-all duration-200 hover:shadow-xl hover:shadow-blue-900/40 hover:-translate-y-0.5"
          >
            صمم باقتك المخصصة
            <ArrowRight size={18} className="rotate-180" />
          </Link>
        </div>

        {/* Back */}
        <div className="text-center mt-12">
          <Link href="/" className="text-saey-muted hover:text-saey-navy text-sm transition-colors">
            ← العودة للرئيسية
          </Link>
        </div>
      </section>
    </main>
  );
}
