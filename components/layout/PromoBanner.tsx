'use client';

import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';
import Image from 'next/image';
import settings from '@/data/settings.json';
import { useI18n } from '@/lib/i18n/context';

type Variant = 'facebook' | 'youtube';

const SESSION_KEY = 'saey_promo_v3';
const VISIT_KEY   = 'saey_visits_v3';
const SHOW_AFTER  = 4000;
const AUTO_CLOSE  = 14000;

const SVG: Record<Variant, string> = {
  facebook: 'M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z',
  youtube: 'M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z',
};

export default function PromoBanner() {
  const { t, lang, isRTL } = useI18n();
  const [show,    setShow]    = useState(false);
  const [variant, setVariant] = useState<Variant>('facebook');
  const [prog,    setProg]    = useState(0);
  const timerRef   = useRef<ReturnType<typeof setTimeout> | null>(null);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    try {
      if (sessionStorage.getItem(SESSION_KEY)) return;
    } catch { return; }

    let count = 0;
    try {
      count = parseInt(localStorage.getItem(VISIT_KEY) ?? '0', 10) || 0;
      localStorage.setItem(VISIT_KEY, String(count + 1));
    } catch { /* incognito */ }

    const canPromoteYoutube = Boolean(settings.youtube);
    setVariant(canPromoteYoutube && count % 2 === 1 ? 'youtube' : 'facebook');

    timerRef.current = setTimeout(() => {
      setShow(true);
      const step = AUTO_CLOSE / 100;
      intervalRef.current = setInterval(() => {
        setProg(p => {
          if (p >= 99) {
            close();
            return 100;
          }
          return p + 1;
        });
      }, step);
    }, SHOW_AFTER);

    return () => {
      if (timerRef.current)   clearTimeout(timerRef.current);
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const close = () => {
    if (intervalRef.current) clearInterval(intervalRef.current);
    setShow(false);
    try { sessionStorage.setItem(SESSION_KEY, '1'); } catch { /* */ }
  };

  const platform = variant === 'facebook' ? t.promo.facebook : t.promo.youtube;
  const action = variant === 'facebook' ? t.promo.facebookAction : t.promo.youtubeAction;
  const sub = variant === 'facebook' ? t.promo.facebookSub : t.promo.youtubeSub;
  const followers = variant === 'facebook' ? t.promo.facebookFollowers : t.promo.youtubeFollowers;
  const href = variant === 'facebook' ? settings.facebook : settings.youtube;
  const brandName = lang === 'ar' ? 'سعي للتسويق الرقمي' : 'Saey Digital Marketing';

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          key="promo-banner"
          dir={isRTL ? 'rtl' : 'ltr'}
          role="dialog"
          aria-label={`${t.promo.aria} ${platform}`}
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 16 }}
          className="fixed bottom-5 left-1/2 -translate-x-1/2 z-[9999] w-[calc(100vw-24px)] max-w-[360px]"
        >
          <div className="relative rounded-2xl overflow-hidden bg-white border border-slate-200 shadow-lg">
            <div className="p-4 pb-3">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-lg overflow-hidden border border-slate-200 flex-shrink-0">
                  <Image src="/logo.png" alt={brandName} width={48} height={48} className="w-full h-full object-cover" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-1.5 mb-0.5">
                    <span className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded-md text-[10px] font-bold bg-blue-50 text-saey-blue">
                      <svg width={9} height={9} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                        <path d={SVG[variant]} />
                      </svg>
                      {platform}
                    </span>
                    <span className="text-[10px] text-saey-muted">{followers}</span>
                  </div>
                  <p className="text-saey-navy font-bold text-sm leading-tight">{brandName}</p>
                  <p className="text-saey-muted text-[11px] mt-0.5 truncate">{sub}</p>
                </div>
                <button
                  onClick={close}
                  aria-label={t.promo.close}
                  className="-mt-4 -ml-1 flex-shrink-0 w-6 h-6 rounded-full flex items-center justify-center text-saey-muted hover:text-saey-navy hover:bg-saey-gray transition-colors"
                >
                  <X size={12} strokeWidth={2.5} />
                </button>
              </div>

              <a
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                onClick={close}
                className="btn-primary mt-3 w-full py-2.5 text-sm"
              >
                {action}
              </a>

              <button
                onClick={close}
                className="mt-1.5 w-full text-center text-[11px] text-saey-muted hover:text-saey-navy transition-colors py-0.5"
              >
                {t.promo.dismiss}
              </button>
            </div>

            <div className="h-0.5 bg-slate-100">
              <div className="h-full bg-saey-blue" style={{ width: `${prog}%` }} />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
