'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { staggerContainer, fadeIn } from '@/lib/animations';
import SectionHeader from '@/components/ui/SectionHeader';
import { MessageCircle, Globe, MapPin, ArrowRight, Loader2, CheckCircle2, Send } from 'lucide-react';
import { useI18n } from '@/lib/i18n/context';
import settings from '@/data/settings.json';

const contactIcons = [MessageCircle, Globe, MapPin];

const INPUT_CLASS = 'w-full px-4 py-3 rounded-xl bg-saey-gray border text-saey-navy placeholder-saey-muted/50 focus:outline-none focus:border-saey-blue focus:ring-2 focus:ring-saey-blue/20 transition-colors duration-200 text-sm';
const INPUT_VALID   = 'border-blue-100';
const INPUT_INVALID = 'border-rose-400 focus:border-rose-400 focus:ring-rose-100';

function isValidEmail(v: string) { return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v); }
function isValidPhone(v: string) { return /^[0-9+\s\-()]{7,20}$/.test(v.trim()); }

// Budget ranges
const BUDGETS_AR = [
  'أقل من 1,000 جنيه',
  '1,000 — 3,000 جنيه',
  '3,000 — 7,000 جنيه',
  '7,000 — 15,000 جنيه',
  'أكثر من 15,000 جنيه',
  'نناقش الميزانية معاً',
];

const BUDGETS_EN = [
  'Less than 1,000 EGP',
  '1,000 — 3,000 EGP',
  '3,000 — 7,000 EGP',
  '7,000 — 15,000 EGP',
  'More than 15,000 EGP',
  "Let's discuss the budget",
];

export default function Contact() {
  const { t, lang } = useI18n();
  const budgets = lang === 'ar' ? BUDGETS_AR : BUDGETS_EN;

  const [form, setForm] = useState({
    name: '', email: '', phone: '', service: '',
    budget: '', businessType: '', message: '',
  });
  const [touched,   setTouched]   = useState<Record<string, boolean>>({});
  const [submitted, setSubmitted] = useState(false);
  const [loading,   setLoading]   = useState(false);
  const [error,     setError]     = useState('');

  const setField = (k: keyof typeof form, v: string) => setForm(f => ({ ...f, [k]: v }));
  const touch    = (k: string) => setTouched(t => ({ ...t, [k]: true }));

  const errors = {
    name:    touched.name    && form.name.trim().length < 2         ? 'الاسم قصير جداً'          : '',
    email:   touched.email   && form.email && !isValidEmail(form.email) ? 'بريد إلكتروني غير صحيح' : '',
    phone:   touched.phone   && !isValidPhone(form.phone)            ? 'رقم هاتف غير صحيح'        : '',
    message: touched.message && form.message.trim().length < 10      ? 'التفاصيل قصيرة جداً'      : '',
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setTouched({ name: true, email: true, phone: true, message: true });
    if (errors.name || errors.email || errors.phone || errors.message) return;

    setLoading(true);
    setError('');
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      if (res.ok) {
        setSubmitted(true);
        setForm({ name: '', email: '', phone: '', service: '', budget: '', businessType: '', message: '' });
        setTouched({});
      } else {
        setError('حدث خطأ أثناء الإرسال. حاول مرة أخرى.');
      }
    } catch {
      setError('تعذّر الاتصال. تحقق من الإنترنت وحاول مجدداً.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="contact" aria-label="تواصل معنا" className="relative py-32 bg-saey-gray overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_left,_rgba(37,99,235,0.06)_0%,_transparent_50%)] pointer-events-none" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_rgba(91,78,232,0.04)_0%,_transparent_50%)] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <SectionHeader badge={t.contact.badge} title={t.contact.title} highlight={t.contact.highlight} subtitle={t.contact.subtitle} />

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12">

          {/* ── Left: Contact info ── */}
          <motion.div variants={staggerContainer(0.08, 0)} initial="hidden" whileInView="show" viewport={{ once: true }} className="lg:col-span-2 space-y-6">

            {/* Ready card */}
            <motion.div variants={fadeIn('up', 0)} className="rounded-3xl bg-white border border-blue-100 p-8">
              <h3 className="text-2xl font-black text-saey-navy mb-3">{t.contact.readyTitle}</h3>
              <p className="text-saey-muted leading-relaxed">{t.contact.readySub}</p>
            </motion.div>

            {/* WhatsApp quick CTA */}
            <motion.a
              variants={fadeIn('up', 0.05)}
              href={`https://wa.me/${settings.whatsapp}?text=${encodeURIComponent('مرحباً، أريد الاستفسار عن خدمات وكالة سعي 👋')}`}
              target="_blank" rel="noopener noreferrer"
              className="flex items-center gap-4 p-5 rounded-2xl border-2 border-green-200 bg-green-50 hover:border-green-400 hover:shadow-md transition-all duration-300 group"
            >
              <div className="w-12 h-12 rounded-xl bg-green-500 flex items-center justify-center flex-shrink-0 shadow-md shadow-green-200">
                <svg width={22} height={22} viewBox="0 0 24 24" fill="white" aria-hidden="true">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                </svg>
              </div>
              <div className="flex-1">
                <p className="text-green-800 font-bold text-sm">تواصل سريع عبر واتساب</p>
                <p className="text-green-600 text-xs mt-0.5">رد فوري من فريق سعي</p>
              </div>
              <ArrowRight size={16} className="text-green-500 group-hover:text-green-700 transition-colors" />
            </motion.a>

            {/* Contact links */}
            {t.contact.links
              .filter((link) => {
                const isThreads   = link.label.includes('ثريد')    || link.label.includes('Threads');
                const isLinkedIn  = link.label.includes('لينكدإن') || link.label.includes('LinkedIn');
                const isInstagram = link.label.includes('إنستجرام')|| link.label.includes('Instagram');
                if (isLinkedIn  && !settings.linkedin)  return false;
                if (isInstagram && !settings.instagram) return false;
                if (isThreads) return false;
                // Skip WhatsApp — already shown above
                if (link.label.includes('واتساب') || link.label.includes('WhatsApp')) return false;
                return true;
              })
              .map((link, i) => {
                const isLocation = link.label.includes('الموقع') || link.label.includes('Location');
                const Icon = isLocation ? MapPin : contactIcons[i + 1] || Globe;
                const getHref = (label: string) => {
                  if (label.includes('فيسبوك')   || label.includes('Facebook'))  return settings.facebook;
                  if (label.includes('إنستجرام') || label.includes('Instagram')) return settings.instagram;
                  if (label.includes('ثريد')     || label.includes('Threads'))   return settings.threads;
                  if (label.includes('لينكدإن')  || label.includes('LinkedIn'))  return settings.linkedin;
                  if (label.includes('الموقع')   || label.includes('Location'))  return settings.locationUrl || `https://maps.google.com/?q=${encodeURIComponent(settings.location)}`;
                  return '#';
                };
                return (
                  <motion.a key={link.label} href={getHref(link.label)} target="_blank" rel="noopener noreferrer"
                    variants={fadeIn('up', i * 0.05)} whileHover={{ x: 4 }}
                    className="flex items-center gap-4 p-4 rounded-2xl border border-blue-100 bg-white transition-colors duration-300 hover:border-blue-300 hover:shadow-md group"
                    aria-label={link.label}>
                    <div className="w-10 h-10 rounded-xl bg-blue-50 flex items-center justify-center text-saey-blue"><Icon size={18} /></div>
                    <div>
                      <p className="text-xs text-saey-muted font-medium">{link.label}</p>
                      <p className="text-saey-navy text-sm font-semibold">{link.value}</p>
                    </div>
                    <ArrowRight size={14} className="ml-auto text-saey-muted group-hover:text-saey-blue transition-colors" />
                  </motion.a>
                );
              })}
          </motion.div>

          {/* ── Right: Quote Request Form ── */}
          <motion.div variants={fadeIn('left', 0)} initial="hidden" whileInView="show" viewport={{ once: true }} className="lg:col-span-3">
            <div className="rounded-3xl bg-white border border-blue-100 p-8 md:p-10 shadow-sm">
              <h3 className="text-2xl font-bold text-saey-navy mb-2">{t.contact.formTitle}</h3>
              <p className="text-saey-muted text-sm mb-8">أرسل لنا تفاصيل مشروعك وسنتواصل معك على واتساب خلال 24 ساعة.</p>

              {submitted ? (
                <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="flex flex-col items-center justify-center py-16 text-center">
                  <div className="w-16 h-16 rounded-full bg-emerald-50 border-2 border-emerald-200 flex items-center justify-center mb-4">
                    <CheckCircle2 size={32} className="text-emerald-500" />
                  </div>
                  <h4 className="text-xl font-bold text-saey-navy mb-2">{t.contact.successTitle}</h4>
                  <p className="text-saey-muted">{t.contact.successSub}</p>
                  <div className="mt-4 px-5 py-3 rounded-xl bg-green-50 border border-green-200 text-green-700 text-sm font-medium">
                    📱 سيتواصل معك فريق سعي على واتساب قريباً
                  </div>
                  <button onClick={() => setSubmitted(false)} className="mt-6 text-sm text-saey-muted hover:text-saey-navy underline transition-colors">
                    إرسال طلب آخر
                  </button>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">

                  {/* Row 1: Name + Phone */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div className="space-y-1.5">
                      <label htmlFor="contact-name" className="text-sm font-medium text-saey-navy">{t.contact.nameLabel} *</label>
                      <input id="contact-name" type="text" required autoComplete="name"
                        placeholder={t.contact.namePlaceholder} value={form.name}
                        onChange={e => setField('name', e.target.value)} onBlur={() => touch('name')}
                        aria-invalid={!!errors.name} aria-describedby={errors.name ? 'err-name' : undefined}
                        className={`${INPUT_CLASS} ${errors.name ? INPUT_INVALID : INPUT_VALID}`}
                      />
                      {errors.name && <p id="err-name" className="text-xs text-rose-500">{errors.name}</p>}
                    </div>
                    <div className="space-y-1.5">
                      <label htmlFor="contact-phone" className="text-sm font-medium text-saey-navy">{t.contact.phoneLabel} *</label>
                      <input id="contact-phone" type="tel" required autoComplete="tel"
                        placeholder={t.contact.phonePlaceholder} value={form.phone}
                        onChange={e => setField('phone', e.target.value)} onBlur={() => touch('phone')}
                        aria-invalid={!!errors.phone} aria-describedby={errors.phone ? 'err-phone' : undefined}
                        className={`${INPUT_CLASS} ${errors.phone ? INPUT_INVALID : INPUT_VALID}`}
                      />
                      {errors.phone && <p id="err-phone" className="text-xs text-rose-500">{errors.phone}</p>}
                    </div>
                  </div>

                  {/* Row 2: Email + Service */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div className="space-y-1.5">
                      <label htmlFor="contact-email" className="text-sm font-medium text-saey-navy">{t.contact.emailLabel}</label>
                      <input id="contact-email" type="email" autoComplete="email"
                        placeholder={t.contact.emailPlaceholder} value={form.email}
                        onChange={e => setField('email', e.target.value)} onBlur={() => touch('email')}
                        aria-invalid={!!errors.email} aria-describedby={errors.email ? 'err-email' : undefined}
                        className={`${INPUT_CLASS} ${errors.email ? INPUT_INVALID : INPUT_VALID}`}
                      />
                      {errors.email && <p id="err-email" className="text-xs text-rose-500">{errors.email}</p>}
                    </div>
                    <div className="space-y-1.5">
                      <label htmlFor="contact-service" className="text-sm font-medium text-saey-navy">{t.contact.serviceLabel}</label>
                      <select id="contact-service" value={form.service}
                        onChange={e => setField('service', e.target.value)}
                        className={`${INPUT_CLASS} ${INPUT_VALID} appearance-none`}>
                        <option value="">{t.contact.servicePlaceholder}</option>
                        {t.contact.services.map(s => <option key={s} value={s}>{s}</option>)}
                      </select>
                    </div>
                  </div>

                  {/* Row 3: Budget + Business Type */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div className="space-y-1.5">
                      <label htmlFor="contact-budget" className="text-sm font-medium text-saey-navy">
                        {lang === 'ar' ? 'الميزانية الشهرية' : 'Monthly Budget'}
                      </label>
                      <select id="contact-budget" value={form.budget}
                        onChange={e => setField('budget', e.target.value)}
                        className={`${INPUT_CLASS} ${INPUT_VALID} appearance-none`}>
                        <option value="">{lang === 'ar' ? 'اختر الميزانية...' : 'Select budget...'}</option>
                        {budgets.map(b => <option key={b} value={b}>{b}</option>)}
                      </select>
                    </div>
                    <div className="space-y-1.5">
                      <label htmlFor="contact-business" className="text-sm font-medium text-saey-navy">
                        {lang === 'ar' ? 'نوع النشاط التجاري' : 'Business Type'}
                      </label>
                      <input id="contact-business" type="text"
                        placeholder={lang === 'ar' ? 'مثال: متجر ملابس، عيادة...' : 'e.g. clothing store, clinic...'}
                        value={form.businessType}
                        onChange={e => setField('businessType', e.target.value)}
                        className={`${INPUT_CLASS} ${INPUT_VALID}`}
                      />
                    </div>
                  </div>

                  {/* Message / Project Details */}
                  <div className="space-y-1.5">
                    <div className="flex items-center justify-between">
                      <label htmlFor="contact-message" className="text-sm font-medium text-saey-navy">{t.contact.messageLabel} *</label>
                      <span className={`text-xs ${form.message.length > 900 ? 'text-rose-500' : 'text-saey-muted'}`}>
                        {form.message.length}/1000
                      </span>
                    </div>
                    <textarea id="contact-message" required rows={4} maxLength={1000}
                      placeholder={t.contact.messagePlaceholder}
                      value={form.message}
                      onChange={e => setField('message', e.target.value)} onBlur={() => touch('message')}
                      aria-invalid={!!errors.message} aria-describedby={errors.message ? 'err-message' : undefined}
                      className={`${INPUT_CLASS} ${errors.message ? INPUT_INVALID : INPUT_VALID} resize-none`}
                    />
                    {errors.message && <p id="err-message" className="text-xs text-rose-500">{errors.message}</p>}
                  </div>

                  {/* Server error */}
                  {error && (
                    <div role="alert" aria-live="assertive" className="px-4 py-3 rounded-xl bg-rose-50 border border-rose-200 text-rose-600 text-sm">
                      {error}
                    </div>
                  )}

                  <button type="submit" disabled={loading}
                    className="w-full flex items-center justify-center gap-2 px-8 py-4 rounded-xl bg-saey-blue text-white font-semibold text-lg hover:bg-blue-700 hover:shadow-xl hover:shadow-blue-200 transition-all duration-300 hover:-translate-y-0.5 group disabled:opacity-70 disabled:cursor-not-allowed disabled:hover:translate-y-0"
                  >
                    {loading
                      ? <><Loader2 size={18} className="animate-spin" /> {lang === 'ar' ? 'جاري الإرسال...' : 'Sending...'}</>
                      : <>{t.contact.submitBtn} <Send size={18} className="group-hover:translate-x-1 transition-transform" /></>
                    }
                  </button>

                  <p className="text-center text-xs text-saey-muted mt-2">
                    📱 سنتواصل معك على واتساب خلال 24 ساعة · بياناتك آمنة ومحمية
                  </p>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
