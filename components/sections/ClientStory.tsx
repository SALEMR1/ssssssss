'use client';

import { useState } from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { Play } from 'lucide-react';
import { fadeIn } from '@/lib/animations';
import { useI18n } from '@/lib/i18n/context';

const VIDEO_ID = 'AScuq5l5ikU';
const THUMBNAIL = `https://i.ytimg.com/vi/${VIDEO_ID}/oar2.jpg`;
const EMBED_SRC = `https://www.youtube-nocookie.com/embed/${VIDEO_ID}?autoplay=1&rel=0&playsinline=1&modestbranding=1`;

export default function ClientStory() {
  const { t } = useI18n();
  const [playing, setPlaying] = useState(false);
  const copy = t.clientStory;

  return (
    <section id="client-story" aria-label={copy.aria} className="relative py-20 md:py-24 bg-saey-gray">
      <div className="max-w-6xl mx-auto px-6 lg:px-8">
        <div className="grid lg:grid-cols-[minmax(0,1.1fr)_minmax(260px,0.7fr)] gap-10 lg:gap-16 items-center">
          <motion.div variants={fadeIn('up', 0)} initial="hidden" whileInView="show" viewport={{ once: true }} className="order-2 lg:order-1">
            <span className="inline-flex items-center px-3 py-1 rounded-md text-xs font-semibold tracking-wide mb-4 border border-blue-100 bg-blue-50 text-saey-blue">
              {copy.badge}
            </span>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-black text-saey-navy leading-tight mb-4">
              {copy.title}{' '}
              <span className="text-saey-blue">{copy.highlight}</span>
            </h2>
            <p className="text-saey-muted text-base md:text-lg leading-relaxed mb-8 max-w-xl">
              {copy.subtitle}
            </p>
            <blockquote className="border-s-4 border-saey-blue ps-5 mb-8">
              <p className="text-xl md:text-2xl text-saey-navy font-semibold leading-relaxed">
                {copy.quote}
              </p>
            </blockquote>
            <div>
              <p className="text-saey-navy font-bold">{copy.name}</p>
              <p className="text-saey-muted text-sm mt-1">{copy.role}</p>
            </div>
          </motion.div>

          <motion.div
            variants={fadeIn('up', 0.1)}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="order-1 mx-auto w-full max-w-[320px] lg:order-2"
          >
            <div className="relative aspect-[9/16] overflow-hidden rounded-2xl bg-saey-navy border border-slate-200">
              {playing ? (
                <iframe
                  src={EMBED_SRC}
                  title={copy.videoTitle}
                  className="absolute inset-0 h-full w-full"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowFullScreen
                />
              ) : (
                <button
                  type="button"
                  onClick={() => setPlaying(true)}
                  className="absolute inset-0 group"
                  aria-label={copy.play}
                >
                  <Image
                    src={THUMBNAIL}
                    alt={copy.videoTitle}
                    fill
                    sizes="320px"
                    className="object-cover"
                  />
                  <span className="absolute inset-0 bg-saey-navy/25 group-hover:bg-saey-navy/35 transition-colors" />
                  <span className="absolute inset-0 flex items-center justify-center">
                    <span className="flex h-16 w-16 items-center justify-center rounded-full bg-saey-blue">
                      <Play size={26} className="ms-1 text-white" />
                    </span>
                  </span>
                </button>
              )}
            </div>
            <p className="mt-4 text-center text-sm text-saey-muted">{copy.caption}</p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
