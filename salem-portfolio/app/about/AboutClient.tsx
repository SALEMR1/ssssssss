'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import { useI18n } from '@/lib/i18n/context';
import { fadeIn, staggerContainer } from '@/lib/animations';
import {
  ArrowLeft, ArrowRight, TrendingUp, Users, Target,
  Lightbulb, Shield, Zap, CheckCircle2, MapPin,
  Heart, Award, Rocket
} from 'lucide-react';

// ── Stats ──────────────────────────────────────────────────────────────────
const stats = [
  { value: '+3',   label_ar: 'سنوات خبرة',      label_en: 'Years Experience', color: 'text-saey-blue'   },
  { value: '+6',   label_ar: 'عملاء نشطون',      label_en: 'Active Clients',  color: 'text-saey-violet' },
  { value: '+48',  label_ar: 'حملة إعلانية',     label_en: 'Ad Campaigns',    color: 'text-rose-500'    },
  { value: '+3.2M',label_ar: 'إجمالي الوصول',   label_en: 'Total Reach',     color: 'text-emerald-600' },
];

// ── Values ──────────────────────────────────────────────────────────────────
const values = [
  {
    icon: Target,
    title_ar: 'النتائج أولاً',
    title_en: 'Results First',
    desc_ar: 'كل قرار نتخذه مبني على البيانات والأداء الفعلي. لا نهتم بالمظاهر — نهتم بما يحقق أهدافك.',
    desc_en: 'Every decision we make is based on data and actual performance. We care about results, not appearances.',
    color: '#146CFF',
    bg: 'bg-blue-50',
    border: 'border-blue-200',
  },
  {
    icon: Shield,
    title_ar: 'الشفافية الكاملة',
    title_en: 'Full Transparency',
    desc_ar: 'تقارير واضحة وأرقام حقيقية. لا وعود فارغة — فقط نتائج موثقة وقابلة للقياس.',
    desc_en: 'Clear reports and real numbers. No empty promises — only documented and measurable results.',
    color: '#6A3DFF',
    bg: 'bg-violet-50',
    border: 'border-violet-200',
  },
  {
    icon: Lightbulb,
    title_ar: 'الإبداع الاستراتيجي',
    title_en: 'Strategic Creativity',
    desc_ar: 'الإبداع عندنا ليس مجرد جمال بصري — هو أداة استراتيجية تخدم هدف تجاري واضح.',
    desc_en: "Creativity for us isn't just visual beauty — it's a strategic tool serving a clear business goal.",
    color: '#f59e0b',
    bg: 'bg-amber-50',
    border: 'border-amber-200',
  },
  {
    icon: Zap,
    title_ar: 'التنفيذ السريع',
    title_en: 'Fast Execution',
    desc_ar: 'نحترم وقتك. التسليم في الموعد المحدد، والاستجابة السريعة، والعمل بكفاءة عالية.',
    desc_en: 'We respect your time. On-time delivery, quick response, and high-efficiency work.',
    color: '#10b981',
    bg: 'bg-emerald-50',
    border: 'border-emerald-200',
  },
];

// ── Timeline ────────────────────────────────────────────────────────────────
const timeline = [
  {
    icon: Rocket,
    color: '#146CFF',
    bg: 'bg-blue-50',
    border: 'border-blue-200',
    label_ar: 'البداية — صناعة المحتوى',
    label_en: 'The Start — Content Creation',
    key: 'bio1',
  },
  {
    icon: Award,
    color: '#6A3DFF',
    bg: 'bg-violet-50',
    border: 'border-violet-200',
    label_ar: 'الخبرة الحقيقية',
    label_en: 'Real-World Experience',
    key: 'bio2',
  },
  {
    icon: Users,
    color: '#f59e0b',
    bg: 'bg-amber-50',
    border: 'border-amber-200',
    label_ar: 'قيادة المؤسسات',
    label_en: 'Leading Organizations',
    key: 'bio3',
  },
  {
    icon: TrendingUp,
    color: '#10b981',
    bg: 'bg-emerald-50',
    border: 'border-emerald-200',
    label_ar: 'نتائج قابلة للقياس',
    label_en: 'Measurable Results',
    key: 'bio4',
  },
  {
    icon: Heart,
    color: '#f43f5e',
    bg: 'bg-rose-50',
    border: 'border-rose-200',
    label_ar: 'توسّع المحفظة',
    label_en: 'Portfolio Expansion',
    key: 'bio5',
  },
  {
    icon: CheckCircle2,
    color: '#146CFF',
    bg: 'bg-blue-50',
    border: 'border-blue-200',
    label_ar: 'تأسيس وكالة سعي',
    label_en: 'Founding Saey Agency',
    key: 'bio6',
  },
];

export default function AboutClient() {
  const { t, lang, isRTL } = useI18n();
  const data = t.aboutPage;

  return (
    <div className="min-h-screen bg-white overflow-hidden">

      {/* ── Hero ─────────────────────────────────────────────────────────── */}
      <section className="relative pt-32 pb-24 overflow-hidden" aria-label="من نحن">
        <div className="absolute inset-0 bg-saey-gray" />
        <div className="absolute inset-0 bg-[radial-gradient(circle,_#146CFF0D_1px,_transparent_1px)] bg-[size:40px_40px] pointer-events-none" />
        <div className="hidden md:block absolute top-0 right-0 w-[500px] h-[500px] bg-blue-100/50 rounded-full blur-[100px] pointer-events-none" />
        <div className="hidden md:block absolute bottom-0 left-0 w-[400px] h-[400px] bg-violet-100/40 rounded-full blur-[100px] pointer-events-none" />
        <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-white to-transparent pointer-events-none" />

        <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
          {/* Back link */}
          <motion.div initial={{ opacity: 0, x: isRTL ? 20 : -20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.5 }} className="mb-12">
            <Link href="/" className="inline-flex items-center gap-2 text-saey-muted hover:text-saey-blue transition-colors text-sm font-medium group">
              {isRTL
                ? <><ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />{t.nav.home}</>
                : <><ArrowLeft size={16} className="group-hover:-translate-x-1 transition-transform" />{t.nav.home}</>
              }
            </Link>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">

            {/* Left — Agency visual */}
            <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.7 }} className="relative">
              <div className="relative rounded-3xl overflow-hidden shadow-2xl shadow-blue-100/60 ring-1 ring-blue-100 bg-saey-gray">
                <Image
                  src="https://ik.imagekit.io/effect/sa.jpg"
                  alt="م. سالم رزق — مؤسس وكالة سعي"
                  width={800}
                  height={1000}
                  unoptimized
                  className="w-full h-auto object-contain"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  priority
                />
                <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-saey-navy/60 to-transparent" />
                {/* Founder tag */}
                <div className="absolute bottom-5 left-5 right-5">
                  <div className="bg-white/95 backdrop-blur-sm rounded-2xl px-5 py-3 shadow-lg">
                    <p className="text-saey-navy font-black text-lg leading-tight">م. سالم رزق</p>
                    <p className="text-saey-blue text-sm font-semibold mt-0.5">
                      {lang === 'ar' ? 'مؤسس ومدير وكالة سعي للتسويق الرقمي' : 'Founder & Director of Saey Digital Marketing Agency'}
                    </p>
                    <div className="flex items-center gap-1.5 mt-1.5 text-saey-muted text-xs">
                      <MapPin size={11} className="text-saey-blue flex-shrink-0" />
                      {lang === 'ar' ? 'محافظة البحيرة، إدكو 🇪🇬' : 'Beheira Governorate, Edko 🇪🇬'}
                    </div>
                  </div>
                </div>
              </div>

              {/* Agency logo card */}
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.6 }}
                className="absolute -top-4 -left-4 hidden md:flex items-center gap-3 bg-white border border-blue-100 rounded-2xl px-4 py-3 shadow-lg shadow-blue-100/50"
              >
                <div className="w-10 h-10 rounded-xl overflow-hidden">
                  <Image src="/logo.png" alt="سعي" width={40} height={40} className="w-full h-full object-cover" />
                </div>
                <div>
                  <div className="text-sm font-black text-saey-navy">{lang === 'ar' ? 'وكالة سعي' : 'Saey Agency'}</div>
                  <div className="text-xs text-saey-muted">{lang === 'ar' ? 'تأسست 2024' : 'Est. 2024'}</div>
                </div>
              </motion.div>
            </motion.div>

            {/* Right — Agency info */}
            <motion.div variants={staggerContainer()} initial="hidden" animate="show" className="space-y-8">
              <motion.div variants={fadeIn('up', 0)}>
                <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-semibold tracking-widest uppercase mb-6 border border-blue-200 bg-blue-50 text-saey-blue">
                  <span className="w-1.5 h-1.5 rounded-full bg-saey-blue animate-pulse" />
                  {lang === 'ar' ? 'وكالة سعي للتسويق الرقمي' : 'Saey Digital Marketing Agency'}
                </span>
                <h1 className="text-4xl md:text-5xl lg:text-6xl font-black text-saey-navy leading-[1.1] tracking-tight">
                  {data.heading}
                </h1>
              </motion.div>

              {/* Stats */}
              <motion.div variants={fadeIn('up', 0.1)} className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {stats.map((s) => (
                  <div key={s.label_ar} className="bg-white border border-blue-100 rounded-2xl p-4 text-center shadow-sm hover:shadow-md hover:border-blue-200 transition-all duration-300">
                    <div className={`text-2xl font-black ${s.color}`}>{s.value}</div>
                    <div className="text-xs text-saey-muted mt-1 leading-tight">
                      {lang === 'ar' ? s.label_ar : s.label_en}
                    </div>
                  </div>
                ))}
              </motion.div>

              {/* Mission statement */}
              <motion.div variants={fadeIn('up', 0.2)} className="p-6 rounded-2xl bg-saey-gray border border-blue-100">
                <p className="text-xs font-black text-saey-blue uppercase tracking-widest mb-2">
                  {lang === 'ar' ? 'مهمتنا' : 'Our Mission'}
                </p>
                <p className="text-saey-navy font-semibold leading-relaxed">
                  {lang === 'ar'
                    ? 'نبني حضوراً رقمياً حقيقياً يُحوِّل متابعين إلى عملاء — بأدوات احترافية، واستراتيجيات مثبتة، ونتائج قابلة للقياس.'
                    : 'We build real digital presences that convert followers into customers — with professional tools, proven strategies, and measurable results.'}
                </p>
              </motion.div>

              {/* CTAs */}
              <motion.div variants={fadeIn('up', 0.3)} className="flex flex-col sm:flex-row gap-3 pt-2">
                <Link href="/contact"
                  className="flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl bg-saey-blue text-white font-semibold hover:bg-blue-700 hover:shadow-xl hover:shadow-blue-200 transition-all duration-300 hover:-translate-y-0.5">
                  <CheckCircle2 size={16} />
                  {lang === 'ar' ? 'اطلب عرض سعر' : 'Get a Quote'}
                </Link>
                <Link href="/projects"
                  className="flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl bg-white border-2 border-blue-200 text-saey-navy font-semibold hover:border-saey-blue hover:shadow-lg hover:shadow-blue-100 transition-all duration-300">
                  {lang === 'ar' ? 'استعرض أعمالنا' : 'View Our Work'}
                </Link>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── Values ───────────────────────────────────────────────────────── */}
      <section className="py-24 bg-white" aria-label="قيمنا">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <motion.div variants={fadeIn('up', 0)} initial="hidden" whileInView="show" viewport={{ once: true }} className="text-center mb-16">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-semibold tracking-widest uppercase mb-6 border border-blue-200 bg-blue-50 text-saey-blue">
              <span className="w-1.5 h-1.5 rounded-full bg-saey-blue animate-pulse" />
              {lang === 'ar' ? 'قيمنا' : 'Our Values'}
            </span>
            <h2 className="text-4xl md:text-5xl font-black text-saey-navy">
              {lang === 'ar' ? 'ما يميزنا ' : 'What Makes Us '}
              <span className="bg-gradient-to-r from-saey-blue to-saey-violet bg-clip-text text-transparent">
                {lang === 'ar' ? 'مختلفين' : 'Different'}
              </span>
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((v, i) => {
              const Icon = v.icon;
              return (
                <motion.div
                  key={v.title_ar}
                  variants={fadeIn('up', i * 0.08)}
                  initial="hidden"
                  whileInView="show"
                  viewport={{ once: true }}
                  whileHover={{ y: -6 }}
                  className={`rounded-3xl bg-white border-2 ${v.border} p-7 hover:shadow-xl transition-all duration-500`}
                >
                  <div className={`w-14 h-14 rounded-2xl ${v.bg} flex items-center justify-center mb-5`}>
                    <Icon size={24} style={{ color: v.color }} />
                  </div>
                  <h3 className="text-lg font-black text-saey-navy mb-3">
                    {lang === 'ar' ? v.title_ar : v.title_en}
                  </h3>
                  <p className="text-saey-muted text-sm leading-relaxed">
                    {lang === 'ar' ? v.desc_ar : v.desc_en}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── Story Timeline ───────────────────────────────────────────────── */}
      <section className="py-24 bg-saey-gray" aria-label="قصة سعي">
        <div className="max-w-4xl mx-auto px-6 lg:px-8">
          <motion.div variants={fadeIn('up', 0)} initial="hidden" whileInView="show" viewport={{ once: true }} className="text-center mb-16">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-semibold tracking-widest uppercase mb-6 border border-blue-200 bg-blue-50 text-saey-blue">
              <span className="w-1.5 h-1.5 rounded-full bg-saey-blue animate-pulse" />
              {lang === 'ar' ? 'قصة سعي' : 'Saey Story'}
            </span>
            <h2 className="text-4xl md:text-5xl font-black text-saey-navy">
              {lang === 'ar' ? 'من البداية ' : 'From the Start '}
              <span className="bg-gradient-to-r from-saey-blue to-saey-violet bg-clip-text text-transparent">
                {lang === 'ar' ? 'إلى الوكالة' : 'to the Agency'}
              </span>
            </h2>
          </motion.div>

          <div className="relative">
            <div className="absolute right-[28px] top-0 bottom-0 w-px bg-gradient-to-b from-saey-blue/20 via-saey-blue/10 to-transparent hidden md:block" />
            <div className="space-y-8">
              {timeline.map((item, i) => {
                const Icon = item.icon;
                return (
                  <motion.div
                    key={item.key}
                    variants={fadeIn('up', i * 0.08)}
                    initial="hidden"
                    whileInView="show"
                    viewport={{ once: true }}
                    className="relative flex gap-6 items-start"
                  >
                    <div className={`relative z-10 w-14 h-14 rounded-2xl ${item.bg} border-2 ${item.border} flex items-center justify-center flex-shrink-0 shadow-sm`}>
                      <Icon size={22} style={{ color: item.color }} />
                      <div className="absolute -right-[21px] top-1/2 -translate-y-1/2 w-3 h-3 rounded-full ring-4 ring-saey-gray hidden md:block" style={{ backgroundColor: item.color }} />
                    </div>
                    <div className="flex-1 bg-white border border-blue-100 rounded-2xl p-6 shadow-sm hover:shadow-lg hover:border-blue-200 transition-all duration-300">
                      <span className="inline-block text-xs font-black tracking-widest uppercase mb-3 px-3 py-1 rounded-lg" style={{ backgroundColor: `${item.color}15`, color: item.color, border: `1px solid ${item.color}30` }}>
                        {lang === 'ar' ? item.label_ar : item.label_en}
                      </span>
                      <p className="text-saey-navy text-base leading-relaxed">
                        {data[item.key as keyof typeof data]}
                      </p>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* ── CTA Banner ───────────────────────────────────────────────────── */}
      <section className="py-20 bg-white" aria-label="تواصل معنا">
        <div className="max-w-4xl mx-auto px-6 lg:px-8">
          <motion.div
            variants={fadeIn('up', 0)} initial="hidden" whileInView="show" viewport={{ once: true }}
            className="relative rounded-3xl overflow-hidden border border-blue-200 p-12 text-center shadow-sm"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-blue-50 via-white to-violet-50" />
            <div className="relative">
              <div className="w-16 h-16 rounded-2xl bg-saey-blue/10 border border-blue-200 flex items-center justify-center mx-auto mb-6">
                <Rocket size={28} className="text-saey-blue" />
              </div>
              <h2 className="text-3xl md:text-4xl font-black text-saey-navy mb-4">
                {lang === 'ar' ? 'جاهز تبدأ مع سعي؟' : 'Ready to Start with Saey?'}
              </h2>
              <p className="text-saey-muted text-lg mb-8 max-w-xl mx-auto">
                {lang === 'ar'
                  ? 'علامتك التجارية تستحق وكالة تفهمها وتبني لها استراتيجية تحقق نتائج حقيقية. هيا نتحدث.'
                  : 'Your brand deserves an agency that understands it and builds a strategy that delivers real results. Let\'s talk.'}
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link href="/contact"
                  className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-2xl bg-saey-blue text-white font-semibold hover:bg-blue-700 hover:shadow-xl hover:shadow-blue-200 transition-all duration-300 hover:-translate-y-0.5">
                  <CheckCircle2 size={18} />
                  {lang === 'ar' ? 'اطلب عرض سعر' : 'Get a Quote'}
                </Link>
                <Link href="/projects"
                  className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-2xl bg-white border-2 border-blue-200 text-saey-navy font-semibold hover:border-saey-blue transition-all duration-300">
                  {lang === 'ar' ? 'استعرض أعمالنا' : 'View Our Work'}
                </Link>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

    </div>
  );
}
