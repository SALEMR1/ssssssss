'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';
import { fadeIn, staggerContainer } from '@/lib/animations';
import SectionHeader from '@/components/ui/SectionHeader';
import { ArrowRight, Rocket, RefreshCw, TrendingUp, Handshake, CheckCircle2, X, Send, Loader2 } from 'lucide-react';
import { useI18n } from '@/lib/i18n/context';
import settings from '@/data/settings.json';
import { plans as planDefinitions, type PlanDefinition } from '@/data/plans';

const planIcons = { Rocket, RefreshCw, TrendingUp, Handshake };

type Plan = Omit<PlanDefinition, 'icon'> & { icon: React.ElementType };

const plans: Plan[] = planDefinitions.map((plan) => ({
  ...plan,
  icon: planIcons[plan.icon],
}));

// ── Request Modal ─────────────────────────────────────────────────────────
function RequestModal({ plan, onClose }: { plan: Plan; onClose: () => void }) {
  const { lang, isRTL } = useI18n();
  const [form, setForm] = useState({
    name: '', business: '', phone: '', social: '',
    type: '', stage: '', goals: '',
  });
  const [loading,   setLoading]   = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error,     setError]     = useState('');

  const setF = (k: keyof typeof form, v: string) => setForm(f => ({ ...f, [k]: v }));

  const INPUT = 'w-full px-4 py-3 rounded-xl bg-saey-gray border border-blue-100 text-saey-navy placeholder-saey-muted/50 focus:outline-none focus:border-saey-blue focus:ring-2 focus:ring-saey-blue/20 transition-colors text-sm';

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
          service: `${lang === 'ar' ? plan.tag : plan.tag_en}`,
          message: `اسم النشاط: ${form.business || '—'}\nرابط السوشيال ميديا: ${form.social || '—'}\nنوع النشاط: ${form.type || '—'}\nالمرحلة الحالية: ${form.stage || '—'}\nالأهداف: ${form.goals || '—'}`,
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

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[9990] bg-black/60 backdrop-blur-sm flex items-center justify-center p-4"
      onClick={onClose}
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 20 }}
        transition={{ type: 'spring', stiffness: 380, damping: 30 }}
        className="w-full max-w-lg bg-white rounded-3xl shadow-2xl overflow-hidden max-h-[90vh] overflow-y-auto"
        onClick={e => e.stopPropagation()}
        dir={isRTL ? 'rtl' : 'ltr'}
      >
        {/* Header */}
        <div className="p-6 border-b border-blue-50 flex items-center justify-between sticky top-0 bg-white z-10">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-saey-blue flex items-center justify-center">
              <plan.icon size={18} className="text-white" />
            </div>
            <div>
              <p className="text-xs text-saey-muted font-medium">{lang === 'ar' ? plan.tag : plan.tag_en}</p>
              <h3 className="text-saey-navy font-black text-base">{lang === 'ar' ? 'اطلب الباقة' : 'Request Plan'}</h3>
            </div>
          </div>
          <button onClick={onClose} className="w-8 h-8 rounded-full bg-saey-gray flex items-center justify-center text-saey-muted hover:text-saey-navy transition-colors">
            <X size={16} />
          </button>
        </div>

        <div className="p-6">
          {submitted ? (
            <div className="text-center py-8">
              <div className="w-16 h-16 rounded-full bg-blue-50 border border-blue-100 flex items-center justify-center mx-auto mb-4">
                <CheckCircle2 size={32} className="text-saey-blue" />
              </div>
              <h4 className="text-xl font-black text-saey-navy mb-2">
                {lang === 'ar' ? 'تم استلام طلبك!' : 'Request Received!'}
              </h4>
              <p className="text-saey-muted mb-2">
                {lang === 'ar' ? 'سيتواصل معك فريق سعي على واتساب قريباً.' : 'The Saey team will contact you on WhatsApp soon.'}
              </p>
              <a
                href={`https://wa.me/${settings.whatsapp}?text=${encodeURIComponent(lang === 'ar' ? `مرحباً، أرسلت طلب للحصول على ${plan.tag} من موقع سعي` : `Hello, I requested the ${plan.tag_en} from the Saey website`)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 mt-4 px-5 py-2.5 rounded-xl bg-green-500 text-white text-sm font-semibold hover:bg-green-600 transition-colors"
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
                  {lang === 'ar' ? 'اسم النشاط التجاري' : 'Business Name'}
                </label>
                <input type="text" placeholder={lang === 'ar' ? 'اسم مشروعك أو شركتك' : 'Your project or company name'} value={form.business} onChange={e => setF('business', e.target.value)} className={INPUT} />
              </div>

              <div>
                <label className="text-xs font-semibold text-saey-navy mb-1.5 block">
                  {lang === 'ar' ? 'رابط صفحاتك على السوشيال ميديا' : 'Social Media Links'}
                </label>
                <input type="text" placeholder={lang === 'ar' ? 'فيسبوك، إنستجرام...' : 'Facebook, Instagram...'} value={form.social} onChange={e => setF('social', e.target.value)} className={INPUT} />
              </div>

              <div>
                <label className="text-xs font-semibold text-saey-navy mb-1.5 block">
                  {lang === 'ar' ? 'نوع النشاط التجاري' : 'Business Type'}
                </label>
                <input type="text" placeholder={lang === 'ar' ? 'مطعم، متجر ملابس، عيادة...' : 'Restaurant, clothing store, clinic...'} value={form.type} onChange={e => setF('type', e.target.value)} className={INPUT} />
              </div>

              <div>
                <label className="text-xs font-semibold text-saey-navy mb-1.5 block">
                  {lang === 'ar' ? 'ما المرحلة الحالية لمشروعك؟' : "What's your project's current stage?"}
                </label>
                <select value={form.stage} onChange={e => setF('stage', e.target.value)} className={INPUT + ' appearance-none'}>
                  <option value="">{lang === 'ar' ? 'اختر...' : 'Select...'}</option>
                  <option value="لا يوجد حضور رقمي بعد">{lang === 'ar' ? 'لا يوجد حضور رقمي بعد' : 'No digital presence yet'}</option>
                  <option value="يوجد صفحات لكن غير نشطة">{lang === 'ar' ? 'يوجد صفحات لكن غير نشطة' : 'Have pages but inactive'}</option>
                  <option value="يوجد حضور لكن لا نتائج">{lang === 'ar' ? 'يوجد حضور لكن لا نتائج' : 'Have presence but no results'}</option>
                  <option value="نشاط قائم ويريد التوسع">{lang === 'ar' ? 'نشاط قائم ويريد التوسع' : 'Active and want to scale'}</option>
                  <option value="شركة تبحث عن شريك تسويقي">{lang === 'ar' ? 'شركة تبحث عن شريك تسويقي' : 'Company seeking marketing partner'}</option>
                </select>
              </div>

              <div>
                <label className="text-xs font-semibold text-saey-navy mb-1.5 block">
                  {lang === 'ar' ? 'ما أهدافك من التعاون مع سعي؟' : 'What are your goals with Saey?'}
                </label>
                <textarea rows={3} placeholder={lang === 'ar' ? 'أخبرنا ما تريد تحقيقه...' : 'Tell us what you want to achieve...'} value={form.goals} onChange={e => setF('goals', e.target.value)} className={INPUT + ' resize-none'} />
              </div>

              {error && <p className="text-rose-500 text-sm">{error}</p>}

              <button
                type="submit"
                disabled={loading}
                className="btn-primary w-full py-4 disabled:opacity-70"
              >
                {loading
                  ? <><Loader2 size={18} className="animate-spin" /> {lang === 'ar' ? 'جاري الإرسال...' : 'Sending...'}</>
                  : <><Send size={16} /> {lang === 'ar' ? plan.cta : plan.cta_en}</>
                }
              </button>
              <p className="text-center text-xs text-saey-muted">
                {lang === 'ar' ? 'سيتواصل معك فريقنا على واتساب خلال 24 ساعة' : 'Our team will contact you on WhatsApp within 24 hours'}
              </p>
            </form>
          )}
        </div>
      </motion.div>
    </motion.div>
  );
}

// ── Main Component ────────────────────────────────────────────────────────
export default function Pricing() {
  const { lang, isRTL } = useI18n();
  const [activePlan, setActivePlan] = useState<Plan | null>(null);

  return (
    <>
      <section id="pricing" aria-label="باقات سعي" className="relative py-20 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <SectionHeader
            badge={lang === 'ar' ? 'اختر نوع تعاونك' : 'Choose Your Collaboration'}
            title={lang === 'ar' ? 'مشروعك في ' : 'Your Project at '}
            highlight={lang === 'ar' ? 'أي مرحلة؟' : 'Which Stage?'}
            subtitle={
              lang === 'ar'
                ? 'سعي لا تبيع مجرد خدمات — تقدم حلولاً تسويقية تناسب مرحلة كل مشروع. اختر ما يناسبك وانطلق.'
                : 'Saey doesn\'t just sell services — it offers marketing solutions that fit each project\'s stage. Choose what suits you and get started.'
            }
          />

          {/* Plans grid */}
          <motion.div
            variants={staggerContainer(0.1, 0)}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: '-50px' }}
            className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6"
          >
            {plans.map((plan, i) => {
              const Icon = plan.icon;
              return (
                <motion.div
                  key={plan.id}
                  variants={fadeIn('up', i * 0.08)}
                  className={`relative rounded-2xl bg-white overflow-hidden flex flex-col border transition-colors cursor-default
                    ${plan.highlight ? 'border-saey-blue' : 'border-slate-200 hover:border-blue-200'}`}
                >
                  {plan.highlight && (
                    <div className="absolute top-4 end-4 px-3 py-1 rounded-md text-xs font-black text-white z-10 bg-saey-blue">
                      {lang === 'ar' ? 'الأكثر طلباً' : 'Most Popular'}
                    </div>
                  )}

                  <div className="p-7 flex flex-col flex-1">
                    <div className="flex items-start gap-3 mb-5 mt-1">
                      <div className="w-12 h-12 rounded-lg bg-blue-50 border border-blue-100 flex items-center justify-center flex-shrink-0 text-saey-blue">
                        <Icon size={22} />
                      </div>
                      <div>
                        <p className="text-[11px] font-bold uppercase tracking-widest mb-0.5 text-saey-blue">
                          {lang === 'ar' ? plan.tag : plan.tag_en}
                        </p>
                        <h3 className="text-2xl font-black text-saey-navy leading-none">{plan.name}</h3>
                      </div>
                    </div>

                    <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold mb-4 self-start bg-blue-50 text-saey-blue border border-blue-100">
                      {lang === 'ar' ? plan.for : plan.for_en}
                    </div>

                    <blockquote className="text-saey-navy font-semibold text-sm leading-relaxed mb-5 italic border-r-2 pr-3 border-saey-blue">
                      «{lang === 'ar' ? plan.message : plan.message_en}»
                    </blockquote>

                    <ul className="space-y-2.5 flex-1 mb-6">
                      {(lang === 'ar' ? plan.values : plan.values_en).map((v, vi) => (
                        <li key={vi} className="flex items-start gap-2">
                          <CheckCircle2 size={14} className="flex-shrink-0 mt-0.5 text-saey-blue" />
                          <span className="text-saey-muted text-xs leading-relaxed">{v}</span>
                        </li>
                      ))}
                    </ul>

                    <p className="text-center text-xs text-saey-muted mb-3">
                      {lang === 'ar'
                        ? 'التفاصيل والسعر يتحددان حسب نشاطك'
                        : 'Details & pricing based on your business'}
                    </p>

                    <button
                      onClick={() => setActivePlan(plan)}
                      className={`flex items-center justify-center gap-2 w-full py-3.5 rounded-xl font-bold text-sm ${plan.highlight ? 'btn-primary' : 'btn-secondary'}`}
                    >
                      {lang === 'ar' ? plan.cta : plan.cta_en}
                      <ArrowRight size={14} className={isRTL ? 'rotate-180' : ''} />
                    </button>
                  </div>
                </motion.div>
              );
            })}
          </motion.div>

          {/* Trust signals */}
          <motion.div
            variants={fadeIn('up', 0)}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="mt-10 grid grid-cols-2 md:grid-cols-4 gap-4"
          >
            {[
              { icon: CheckCircle2, ar: 'بدون عقود إجبارية',  en: 'No forced contracts' },
              { icon: Handshake, ar: 'رد خلال 24 ساعة',    en: '24h response' },
              { icon: TrendingUp, ar: 'تقارير شفافة دورية',  en: 'Transparent reports' },
              { icon: Handshake, ar: 'شراكة حقيقية طويلة', en: 'Real long-term partnership' },
            ].map((item) => (
              <div key={item.ar} className="flex items-center gap-2.5 px-4 py-3 rounded-xl bg-saey-gray border border-slate-200 text-sm font-semibold text-saey-navy">
                <item.icon size={16} className="text-saey-blue flex-shrink-0" />
                <span>{lang === 'ar' ? item.ar : item.en}</span>
              </div>
            ))}
          </motion.div>

          {/* Bottom CTA */}
          <motion.div
            variants={fadeIn('up', 0)}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="mt-10 rounded-2xl bg-saey-navy p-10 text-center text-white"
          >
            <p className="text-white/60 text-sm font-semibold tracking-widest uppercase mb-3">
              {lang === 'ar' ? 'مش لاقي الباقة المناسبة؟' : "Can't find the right plan?"}
            </p>
            <h3 className="text-2xl sm:text-3xl font-black mb-3">
              {lang === 'ar' ? 'مشروعك يستحق حلاً مخصصاً' : 'Your project deserves a custom solution'}
            </h3>
            <p className="text-white/60 max-w-xl mx-auto mb-8">
              {lang === 'ar'
                ? 'تواصل معنا وسنفهم احتياجاتك ونصمم لك حلاً يناسب وضعك وأهدافك بالضبط.'
                : "Contact us and we'll understand your needs and design a solution that fits your situation exactly."}
            </p>
            <Link
              href="/contact"
              className="btn-primary text-base px-8 py-4"
            >
              {lang === 'ar' ? 'تحدث مع فريق سعي' : 'Talk to Saey Team'}
              <ArrowRight size={18} className={isRTL ? 'rotate-180' : ''} />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Request Modal */}
      <AnimatePresence>
        {activePlan && (
          <RequestModal plan={activePlan} onClose={() => setActivePlan(null)} />
        )}
      </AnimatePresence>
    </>
  );
}
