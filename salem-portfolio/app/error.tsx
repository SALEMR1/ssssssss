'use client';

import { useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useI18n } from '@/lib/i18n/context';

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  const { t } = useI18n();

  useEffect(() => {
    // Log to an error reporting service if needed
    console.error('[GlobalError]', error);
  }, [error]);

  return (
    <div
      className="min-h-screen bg-[#07152E] flex flex-col items-center justify-center px-6 text-white"
    >
      {/* Logo */}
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

      {/* Headline */}
      <h1 className="text-2xl sm:text-3xl font-bold text-center mb-3">
        {t.pages.error.title}
      </h1>

      <p className="text-white/60 text-base text-center max-w-sm mb-10 leading-relaxed">
        {t.pages.error.subtitle}
      </p>

      <div className="flex flex-col sm:flex-row gap-3">
        <button
          onClick={reset}
          className="px-7 py-3.5 rounded-full bg-[#146CFF] hover:bg-[#0756D7] transition-all duration-200 font-semibold shadow-lg shadow-blue-900/40 active:scale-95"
        >
          {t.pages.error.retry}
        </button>
        <Link
          href="/"
          className="px-7 py-3.5 rounded-full border border-white/20 hover:border-white/40 transition-all duration-200 font-semibold text-center active:scale-95"
        >
          {t.pages.error.home}
        </Link>
      </div>

      <p className="mt-16 text-white/25 text-xs">
        {t.meta.title}
      </p>
    </div>
  );
}
