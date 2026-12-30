'use client';

import Link from 'next/link';
import { ArrowLeft, ArrowRight, CheckCircle2, Handshake, RefreshCw, Rocket, TrendingUp } from 'lucide-react';
import { useI18n } from '@/lib/i18n/context';
import { plans } from '@/data/plans';

const planIcons = { Rocket, RefreshCw, TrendingUp, Handshake };

const trustSignals = [
  { ar: 'بدون عقود إجبارية', en: 'No forced contracts' },
  { ar: 'رد خلال 24 ساعة', en: '24h response' },
  { ar: 'تقارير شفافة دورية', en: 'Transparent reports' },
  { ar: 'شراكة حقيقية طويلة', en: 'Real long-term partnership' },
];

export default function PricingPageClient() {
  const { t, lang, isRTL } = useI18n();
  const BackIcon = isRTL ? ArrowRight : ArrowLeft;
  const CtaIcon = isRTL ? ArrowLeft : ArrowRight;

  return (
    <main className="min-h-screen bg-[#FBFCFF]">
      <section className="relative bg-[#07152E] pt-32 pb-20">
        <div className="relative max-w-5xl mx-auto px-6 lg:px-8 text-center text-white">
          <Link href="/" className="inline-flex items-center gap-2 text-white/50 hover:text-white/80 text-sm mb-8 transition-colors">
            <BackIcon size={14} />
            {t.pages.backHome}
          </Link>

          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 border border-white/20 text-xs font-semibold tracking-widest text-white/70 mb-6">
            {t.pages.pricing.badge}
          </div>

          <h1 className="text-4xl sm:text-5xl md:text-6xl font-black leading-tight mb-5">
            <span className="text-white">{t.pages.pricing.title}</span>
            <br />
            <span className="text-saey-blue">{t.pages.pricing.highlight}</span>
          </h1>

          <p className="text-white/60 text-lg max-w-2xl mx-auto leading-relaxed mb-10">
            {t.pages.pricing.subtitle}
          </p>

          <div className="flex flex-wrap justify-center gap-3">
            {trustSignals.map((s) => (
              <span key={s.en} className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/10 border border-white/15 text-white/70 text-xs font-semibold">
                {lang === 'ar' ? s.ar : s.en}
              </span>
            ))}
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-6 lg:px-8 py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
          {plans.map((plan) => {
            const Icon = planIcons[plan.icon];
            return (
              <div
                key={plan.id}
                className={`relative rounded-2xl border bg-white overflow-hidden flex flex-col ${
                  plan.highlight ? 'border-saey-blue' : 'border-slate-200'
                }`}
              >
                {plan.highlight && (
                  <div className="absolute top-5 end-5 px-3 py-1 rounded-md text-xs font-black text-white bg-saey-blue">
                    {lang === 'ar' ? 'الأكثر طلباً' : 'Most Popular'}
                  </div>
                )}

                <div className="p-7 flex flex-col flex-1">
                  <div className="flex items-start gap-3 mb-5">
                    <div className="w-11 h-11 rounded-lg bg-blue-50 border border-blue-100 flex items-center justify-center text-saey-blue flex-shrink-0">
                      <Icon size={20} />
                    </div>
                    <div>
                      <p className="text-[11px] font-bold uppercase tracking-widest mb-0.5 text-saey-blue">
                        {lang === 'ar' ? plan.tag : plan.tag_en}
                      </p>
                      <h2 className="text-xl font-black text-saey-navy">{lang === 'ar' ? plan.name : plan.name_en}</h2>
                    </div>
                  </div>

                  <p className="text-saey-muted text-xs mb-4">{lang === 'ar' ? plan.for : plan.for_en}</p>

                  <div className="rounded-xl px-5 py-4 mb-6 text-center border border-blue-100 bg-blue-50">
                    <p className="text-saey-muted text-xs mb-1">{t.pages.pricing.priceFrom}</p>
                    <p className="font-black text-lg text-saey-blue">{t.pages.pricing.priceValue}</p>
                    <p className="text-saey-muted text-xs mt-1">{t.pages.pricing.priceHint}</p>
                  </div>

                  <ul className="space-y-3 flex-1 mb-8">
                    {(lang === 'ar' ? plan.values : plan.values_en).map((f) => (
                      <li key={f} className="flex items-start gap-2.5">
                        <CheckCircle2 size={16} className="flex-shrink-0 mt-0.5 text-saey-blue" />
                        <span className="text-saey-muted text-sm leading-relaxed">{f}</span>
                      </li>
                    ))}
                  </ul>

                  <Link
                    href="/contact"
                    className={`flex items-center justify-center gap-2 w-full py-3.5 rounded-xl font-bold text-sm ${
                      plan.highlight ? 'btn-primary' : 'btn-secondary'
                    }`}
                  >
                    {lang === 'ar' ? plan.cta : plan.cta_en}
                    <CtaIcon size={15} />
                  </Link>
                </div>
              </div>
            );
          })}
        </div>

        <div className="mt-10 rounded-3xl bg-[#07152E] p-10 text-center text-white">
          <p className="text-white/60 text-sm font-semibold tracking-widest uppercase mb-3">{t.pages.pricing.customBadge}</p>
          <h2 className="text-2xl sm:text-3xl font-black mb-3">{t.pages.pricing.customTitle}</h2>
          <p className="text-white/60 max-w-xl mx-auto mb-8">{t.pages.pricing.customText}</p>
          <Link href="/contact" className="btn-primary text-base px-8 py-4">
            {t.pages.pricing.customCta}
            <CtaIcon size={18} />
          </Link>
        </div>

        <div className="text-center mt-12">
          <Link href="/" className="text-saey-muted hover:text-saey-navy text-sm transition-colors">
            {t.pages.backHome}
          </Link>
        </div>
      </section>
    </main>
  );
}
