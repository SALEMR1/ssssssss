'use client';

import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';
import FacebookVideoPlayer from '@/components/ui/FacebookVideoPlayer';
import YouTubeVideoPlayer from '@/components/ui/YouTubeVideoPlayer';
import { useI18n } from '@/lib/i18n/context';

interface VideoModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  videoSrc?: string;
  embedCode?: string;
  youtubeId?: string;
}

export default function VideoModal({ isOpen, onClose, title, videoSrc, embedCode, youtubeId }: VideoModalProps) {
  const { t, isRTL } = useI18n();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', handleKey);
    return () => document.removeEventListener('keydown', handleKey);
  }, [onClose]);

  useEffect(() => {
    document.body.style.overflow = isOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [isOpen]);

  if (!mounted) return null;

  return createPortal(
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[10000] flex h-[100dvh] w-screen items-center justify-center bg-black/90 p-4 sm:p-6"
          onClick={onClose}
          dir={isRTL ? 'rtl' : 'ltr'}
        >
          <button
            onClick={onClose}
            className="absolute top-5 end-5 z-10 rounded-full bg-white/10 p-2.5 text-white transition-colors hover:bg-white/20"
            aria-label={t.videos.close}
          >
            <X size={24} />
          </button>

          <motion.div
            initial={{ scale: 0.96, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.96, opacity: 0 }}
            className="relative flex w-full max-w-3xl max-h-[92dvh] flex-col items-center"
            onClick={(e) => e.stopPropagation()}
          >
            <h3 className="mb-4 w-full truncate text-center text-base font-bold text-white sm:text-lg">
              {title}
            </h3>

            {youtubeId ? (
              <YouTubeVideoPlayer videoId={youtubeId} title={title} autoplay portrait />
            ) : embedCode ? (
              <FacebookVideoPlayer src={embedCode} title={title} autoplay />
            ) : videoSrc ? (
              <video
                src={videoSrc}
                controls
                autoPlay
                playsInline
                className="max-h-[80dvh] w-full rounded-2xl bg-black"
              />
            ) : null}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body
  );
}
