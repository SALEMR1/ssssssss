'use client';

import Link from 'next/link';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { useI18n } from '@/lib/i18n/context';

export default function Hero() {
  const { t, isRTL } = useI18n();
  const CtaIcon = isRTL ? ArrowLeft : ArrowRight;

  return (
    <section id="home" aria-label={t.hero.aria} className="relative bg-saey-navy text-white overflow-hidden">
      <div className="max-w-6xl mx-auto px-6 lg:px-8 pt-32 pb-20 md:pt-40 md:pb-20">
        <div className="grid lg:grid-cols-[minmax(0,1.35fr)_minmax(260px,0.75fr)] gap-12 lg:gap-16 items-end">
          <div>
            <p className="inline-flex items-center gap-3 text-sm font-semibold text-blue-200 mb-7">
              <span className="w-8 h-px bg-saey-blue" aria-hidden="true" />
              {t.hero.kicker}
            </p>

            <h1 className="text-[2.35rem] sm:text-5xl md:text-6xl font-black leading-[1.15] tracking-tight mb-6">
              {t.hero.title}
              <span className="block text-saey-blue mt-2">{t.hero.highlight}</span>
            </h1>

            <p className="text-white/70 text-base md:text-xl max-w-2xl leading-relaxed mb-10">
              {t.hero.sub}
            </p>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
              <Link href="/contact" id="hero-cta-quote" className="btn-primary text-base px-7 py-3.5">
                {t.hero.cta_secondary}
                <CtaIcon size={18} />
              </Link>
              <Link href="/projects" id="hero-view-portfolio" className="btn-secondary-light text-base px-7 py-3.5">
                {t.hero.cta_primary}
              </Link>
            </div>
          </div>

          <div className="grid grid-cols-3 lg:grid-cols-1 gap-4 lg:gap-0 lg:border lg:border-white/10 lg:rounded-2xl lg:overflow-hidden">
            {t.hero.stats.map((stat, index) => (
              <div
                key={stat.label}
                className={`lg:px-7 lg:py-6 ${index > 0 ? 'lg:border-t lg:border-white/10' : ''}`}
              >
                <div className="text-2xl md:text-3xl font-black tracking-tight">{stat.value}</div>
                <div className="text-white/55 text-xs md:text-sm mt-1.5 leading-snug">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
