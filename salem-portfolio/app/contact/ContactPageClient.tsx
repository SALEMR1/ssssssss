'use client';

import dynamic from 'next/dynamic';
import Link from 'next/link';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { useI18n } from '@/lib/i18n/context';

const ContactSection = dynamic(() => import('@/components/sections/Contact'), {
  loading: () => <div className="py-32 bg-saey-gray animate-pulse" />,
});

export default function ContactPageClient() {
  const { t, isRTL } = useI18n();
  const BackIcon = isRTL ? ArrowRight : ArrowLeft;

  return (
    <main className="min-h-screen bg-[#FBFCFF]">
      <section className="relative bg-[#07152E] pt-32 pb-16">
        <div className="relative max-w-4xl mx-auto px-6 lg:px-8 text-center text-white">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-white/50 hover:text-white/80 text-sm mb-8 transition-colors"
          >
            <BackIcon size={14} />
            {t.pages.backHome}
          </Link>

          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 border border-white/20 text-xs font-semibold tracking-widest text-white/70 mb-6">
            {t.pages.contact.badge}
          </div>

          <h1 className="text-4xl sm:text-5xl font-black leading-tight mb-4">
            <span className="text-white">{t.pages.contact.title}</span>
            {' '}
            <span className="text-saey-blue">{t.pages.contact.highlight}</span>
          </h1>

          <p className="text-white/60 text-lg max-w-xl mx-auto leading-relaxed">
            {t.pages.contact.subtitle}
          </p>

          <div className="flex flex-wrap justify-center gap-3 mt-8">
            {t.pages.contact.trust.map((s) => (
              <span key={s} className="px-3 py-1.5 rounded-full bg-white/10 border border-white/15 text-white/70 text-xs font-semibold">
                {s}
              </span>
            ))}
          </div>
        </div>
      </section>

      <ContactSection />
    </main>
  );
}
