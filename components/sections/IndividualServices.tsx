'use client';

import { useState, type ElementType } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { fadeIn, staggerContainer } from '@/lib/animations';
import SectionHeader from '@/components/ui/SectionHeader';
import {
  X, Send, Loader2, CheckCircle2, Stamp, Palette, Clapperboard, Video,
  LayoutGrid, Monitor, MapPin, PenLine, Target,
} from 'lucide-react';
import { useI18n } from '@/lib/i18n/context';
import settings from '@/data/settings.json';

interface Service {
  id: string;
  icon: ElementType;
  name: string;
  name_en: string;
  desc: string;
  desc_en: string;
}

const services: Service[] = [
  {
    id: 'logo',
    icon: Stamp,
    name: 'تصميم لوجو',
    name_en: 'Logo Design',
    desc: 'شعار احترافي يعبر عن هوية نشاطك التجاري ويمنحك تميزاً حقيقياً في السوق.',
    desc_en: 'A professional logo that expresses your business identity and gives you real distinction in the market.',
  },
  {
    id: 'identity',
    icon: Palette,
    name: 'تصميم هوية بصرية',
    name_en: 'Visual Identity',
    desc: 'هوية متكاملة تعكس شخصية علامتك التجارية — ألوان، خطوط، قوالب، وكل ما تحتاجه.',
    desc_en: 'Complete identity reflecting your brand personality — colors, fonts, templates, and everything you need.',
  },
  {
    id: 'ai-video',
    icon: Clapperboard,
    name: 'فيديوهات بالذكاء الاصطناعي',
    name_en: 'AI Videos',
    desc: 'إنتاج فيديوهات إعلانية وإبداعية مذهلة باستخدام أحدث تقنيات الذكاء الاصطناعي.',
    desc_en: 'Stunning advertising and creative videos using the latest AI technologies.',
  },
  {
    id: 'video-production',
    icon: Video,
    name: 'تصوير وإنتاج فيديوهات',
    name_en: 'Video Production',
    desc: 'تصوير احترافي للمنتجات والخدمات والفيديوهات الإعلانية في موقع العميل أو حسب الاتفاق.',
    desc_en: 'Professional filming for products, services and promotional videos at the client\'s location or as agreed.',
  },
  {
    id: 'social-designs',
    icon: LayoutGrid,
    name: 'تصميمات السوشيال ميديا',
    name_en: 'Social Media Designs',
    desc: 'منشورات وإعلانات ومواد بصرية احترافية مصممة خصيصاً لمنصاتك وجمهورك.',
    desc_en: 'Professional posts, ads, and visual materials designed specifically for your platforms and audience.',
  },
  {
    id: 'website',
    icon: Monitor,
    name: 'إنشاء موقع إلكتروني',
    name_en: 'Website Development',
    desc: 'تصميم وبرمجة مواقع احترافية سريعة وعصرية للشركات والمشروعات والأفراد.',
    desc_en: 'Design and development of professional, fast, modern websites for companies, projects and individuals.',
  },
  {
    id: 'google-maps',
    icon: MapPin,
    name: 'ملف نشاط على Google Maps',
    name_en: 'Google Business Profile',
    desc: 'إعداد وتجهيز ملفك التجاري على Google لتظهر في نتائج البحث والخرائط المحلية.',
    desc_en: 'Setup and optimize your Google Business Profile to appear in search results and local maps.',
  },
  {
    id: 'copywriting',
    icon: PenLine,
    name: 'كتابة المحتوى الإعلاني',
    name_en: 'Advertising Copywriting',
    desc: 'نصوص تسويقية وإعلانية مقنعة تتحدث بلغة جمهورك وتحرك العميل نحو القرار.',
    desc_en: 'Persuasive marketing and advertising copy that speaks your audience\'s language and moves them to action.',
  },
  {
    id: 'ads-setup',
    icon: Target,
    name: 'إعداد الحملات الإعلانية',
    name_en: 'Ad Campaign Setup',
    desc: 'تجهيز وإعداد حملات إعلانية مموّلة على ميتا وجوجل وفق أهدافك وميزانيتك.',
    desc_en: 'Setup and launch paid ad campaigns on Meta and Google according to your goals and budget.',
  },
];

function ServiceModal({ service, onClose }: { service: Service; onClose: () => void }) {
  const { lang, isRTL } = useI18n();
  const [form, setForm] = useState({ name: '', phone: '', business: '', desc: '', extra: '' });
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');
  const Icon = service.icon;

  const setF = (k: keyof typeof form, v: string) => setForm(f => ({ ...f, [k]: v }));
  const INPUT = 'w-full px-4 py-3 rounded-xl bg-saey-gray border border-slate-200 text-saey-navy placeholder-saey-muted/50 focus:outline-none focus:border-saey-blue focus:ring-2 focus:ring-saey-blue/20 transition-colors text-sm';

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.phone) return;
    setLoading(true);
    setError('');
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: form.name,
          phone: form.phone,
          email: '',
          service: `خدمة فردية: ${lang === 'ar' ? service.name : service.name_en}`,
          message: `اسم النشاط: ${form.business || '—'}\n\nوصف الطلب:\n${form.desc || '—'}\n\nتفاصيل إضافية:\n${form.extra || '—'}`,
        }),
      });
      if (res.ok) setSubmitted(true);
      else setError(lang === 'ar' ? 'حدث خطأ. حاول مجدداً.' : 'An error occurred. Please try again.');
    } catch {
      setError(lang === 'ar' ? 'تعذّر الاتصال.' : 'Connection failed.');
    } finally {
      setLoading(false);
    }
  };

  const serviceName = lang === 'ar' ? service.name : service.name_en;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[9990] bg-black/50 flex items-center justify-center p-4"
      onClick={onClose}
    >
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: 16 }}
        className="w-full max-w-md bg-white rounded-2xl shadow-xl overflow-hidden max-h-[90vh] overflow-y-auto"
        onClick={e => e.stopPropagation()}
        dir={isRTL ? 'rtl' : 'ltr'}
      >
        <div className="p-5 border-b border-slate-200 flex items-center justify-between sticky top-0 bg-white z-10">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-blue-50 border border-blue-100 flex items-center justify-center text-saey-blue">
              <Icon size={18} />
            </div>
            <div>
              <p className="text-[11px] font-bold text-saey-muted uppercase tracking-wide">
                {lang === 'ar' ? 'خدمة فردية' : 'Individual Service'}
              </p>
              <h3 className="text-saey-navy font-black text-base leading-tight">{serviceName}</h3>
            </div>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-saey-gray flex items-center justify-center text-saey-muted hover:text-saey-navy transition-colors"
          >
            <X size={16} />
          </button>
        </div>

        <div className="p-5">
          {submitted ? (
            <div className="text-center py-8">
              <div className="w-16 h-16 rounded-full bg-blue-50 border border-blue-100 flex items-center justify-center mx-auto mb-4">
                <CheckCircle2 size={32} className="text-saey-blue" />
              </div>
              <h4 className="text-xl font-black text-saey-navy mb-2">
                {lang === 'ar' ? 'تم استلام طلبك!' : 'Request Received!'}
              </h4>
              <p className="text-saey-muted text-sm mb-5">
                {lang === 'ar'
                  ? 'سيتواصل معك فريق سعي خلال 24 ساعة بعرض سعر مناسب.'
                  : 'The Saey team will contact you within 24 hours with a suitable quote.'}
              </p>
              <a
                href={`https://wa.me/${settings.whatsapp}?text=${encodeURIComponent(`مرحباً، أرسلت طلب خدمة "${serviceName}" من موقع سعي`)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#128C7E] text-white text-sm font-semibold hover:bg-[#0f7a6e] transition-colors"
              >
                {lang === 'ar' ? 'تابع على واتساب' : 'Follow up on WhatsApp'}
              </a>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-semibold text-saey-navy mb-1.5 block">
                    {lang === 'ar' ? 'الاسم *' : 'Name *'}
                  </label>
                  <input required type="text" placeholder={lang === 'ar' ? 'اسمك الكريم' : 'Your name'} value={form.name} onChange={e => setF('name', e.target.value)} className={INPUT} />
                </div>
                <div>
                  <label className="text-xs font-semibold text-saey-navy mb-1.5 block">
                    {lang === 'ar' ? 'رقم الهاتف / واتساب *' : 'Phone / WhatsApp *'}
                  </label>
                  <input required type="tel" placeholder="01xxxxxxxxx" value={form.phone} onChange={e => setF('phone', e.target.value)} className={INPUT} />
                </div>
              </div>
              <div>
                <label className="text-xs font-semibold text-saey-navy mb-1.5 block">
                  {lang === 'ar' ? 'اسم النشاط التجاري (اختياري)' : 'Business Name (optional)'}
                </label>
                <input type="text" placeholder={lang === 'ar' ? 'اسم مشروعك أو شركتك' : 'Your project or company name'} value={form.business} onChange={e => setF('business', e.target.value)} className={INPUT} />
              </div>
              <div>
                <label className="text-xs font-semibold text-saey-navy mb-1.5 block">
                  {lang === 'ar' ? 'صف ما تحتاجه *' : 'Describe what you need *'}
                </label>
                <textarea required rows={3} placeholder={lang === 'ar' ? `أخبرنا تفاصيل طلبك لـ "${serviceName}"...` : `Tell us about your "${serviceName}" request...`} value={form.desc} onChange={e => setF('desc', e.target.value)} className={INPUT + ' resize-none'} />
              </div>
              <div>
                <label className="text-xs font-semibold text-saey-navy mb-1.5 block">
                  {lang === 'ar' ? 'تفاصيل إضافية تساعدنا' : 'Additional details that help us'}
                </label>
                <textarea rows={2} placeholder={lang === 'ar' ? 'مثال: الألوان المفضلة، المرجعية، الموعد المطلوب...' : 'Example: preferred colors, references, deadline...'} value={form.extra} onChange={e => setF('extra', e.target.value)} className={INPUT + ' resize-none'} />
              </div>
              {error && <p className="text-rose-500 text-sm">{error}</p>}
              <button type="submit" disabled={loading} className="btn-primary w-full py-3.5 disabled:opacity-70">
                {loading
                  ? <><Loader2 size={16} className="animate-spin" /> {lang === 'ar' ? 'جاري الإرسال...' : 'Sending...'}</>
                  : <><Send size={15} /> {lang === 'ar' ? 'إرسال الطلب' : 'Send Request'}</>}
              </button>
              <p className="text-center text-xs text-saey-muted">
                {lang === 'ar' ? 'سنتواصل معك بعرض سعر مناسب خلال 24 ساعة' : 'We will contact you with a suitable quote within 24 hours'}
              </p>
            </form>
          )}
        </div>
      </motion.div>
    </motion.div>
  );
}

export default function IndividualServices() {
  const { lang } = useI18n();
  const [activeService, setActiveService] = useState<Service | null>(null);

  return (
    <>
      <section id="individual-services" aria-label="الخدمات الفردية" className="relative py-20 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <SectionHeader
            badge={lang === 'ar' ? 'خدمات فردية' : 'Individual Services'}
            title={lang === 'ar' ? 'كل ما تحتاجه ' : 'Everything You Need '}
            highlight={lang === 'ar' ? 'في مكان واحد' : 'In One Place'}
            subtitle={
              lang === 'ar'
                ? 'سواء كنت تبدأ مشروعك أو تطور نشاطك الحالي، تقدم لك سعي خدمات رقمية وإبداعية يمكنك طلبها بشكل مستقل وفق احتياجاتك — بدون أي اشتراك شهري.'
                : 'Whether you\'re starting your project or developing your current business, Saey offers digital and creative services you can request independently according to your needs — no monthly subscription required.'
            }
          />

          <motion.div
            variants={staggerContainer(0.07, 0)}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: '-50px' }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5"
          >
            {services.map((service) => {
              const Icon = service.icon;
              return (
                <motion.div key={service.id} variants={fadeIn('up', 0)} className="brand-surface rounded-2xl p-6 flex flex-col">
                  <div className="w-11 h-11 rounded-lg bg-blue-50 border border-blue-100 flex items-center justify-center mb-5 text-saey-blue">
                    <Icon size={20} />
                  </div>
                  <h3 className="text-lg font-black text-saey-navy mb-2">
                    {lang === 'ar' ? service.name : service.name_en}
                  </h3>
                  <p className="text-saey-muted text-sm leading-relaxed flex-1 mb-5">
                    {lang === 'ar' ? service.desc : service.desc_en}
                  </p>
                  <p className="text-xs text-saey-muted mb-3">
                    {lang === 'ar' ? 'السعر حسب متطلبات المشروع' : 'Price based on project requirements'}
                  </p>
                  <button onClick={() => setActiveService(service)} className="btn-secondary w-full py-3 text-sm">
                    {lang === 'ar' ? 'اطلب الخدمة' : 'Request Service'}
                  </button>
                </motion.div>
              );
            })}
          </motion.div>

          <motion.div variants={fadeIn('up', 0)} initial="hidden" whileInView="show" viewport={{ once: true }} className="mt-10 text-center p-8 rounded-2xl bg-saey-gray border border-slate-200">
            <p className="text-saey-navy font-bold text-lg mb-2">
              {lang === 'ar' ? 'تحتاج أكثر من خدمة واحدة؟' : 'Need more than one service?'}
            </p>
            <p className="text-saey-muted text-sm mb-4">
              {lang === 'ar'
                ? 'استعرض باقاتنا الشهرية للحصول على تعاون متكامل وموفر أكثر.'
                : 'Explore our monthly plans for a more complete and cost-effective collaboration.'}
            </p>
            <a href="#pricing" className="btn-primary text-sm px-6 py-2.5">
              {lang === 'ar' ? 'استعرض الباقات' : 'View Plans'}
            </a>
          </motion.div>
        </div>
      </section>

      <AnimatePresence>
        {activeService && (
          <ServiceModal service={activeService} onClose={() => setActiveService(null)} />
        )}
      </AnimatePresence>
    </>
  );
}
