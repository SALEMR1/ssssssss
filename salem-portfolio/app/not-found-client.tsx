'use client';

import Link from 'next/link';
import Image from 'next/image';
import { useI18n } from '@/lib/i18n/context';

export default function NotFoundClient() {
  const { t } = useI18n();

  return (
    <div className="min-h-screen bg-[#07152E] flex flex-col items-center justify-center px-6 text-white">
      <div className="mb-8 opacity-90">
        <Image
          src="/logo.png"
          alt={t.meta.title}
          width={72}
          height={72}
          className="rounded-xl"
          priority
        />
      </div>

      <p className="text-8xl sm:text-9xl font-black text-saey-blue leading-none mb-4">
        404
      </p>

      <h1 className="text-2xl sm:text-3xl font-bold text-center mb-3">
        {t.pages.notFound.title}
      </h1>

      <p className="text-white/60 text-base sm:text-lg text-center max-w-sm mb-10 leading-relaxed">
        {t.pages.notFound.subtitle}
      </p>

      <Link
        href="/"
        className="px-8 py-3.5 rounded-full bg-[#146CFF] hover:bg-[#0756D7] transition-all duration-200 font-semibold text-base shadow-lg shadow-blue-900/40 active:scale-95"
      >
        {t.pages.notFound.cta}
      </Link>

      <p className="mt-16 text-white/25 text-xs">
        {t.meta.title}
      </p>
    </div>
  );
}
