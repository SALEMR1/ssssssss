'use client';

import { useState } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import { fadeIn } from '@/lib/animations';
import Lightbox from '@/components/ui/Lightbox';
import { ZoomIn } from 'lucide-react';
import { useI18n } from '@/lib/i18n/context';
import type { Project } from '@/lib/types';

interface Props { project: Project; }

function isRealImage(src: string) {
  return src.startsWith('http://') || src.startsWith('https://');
}

export default function ProjectGallery({ project }: Props) {
  const { t, lang } = useI18n();
  const [lightboxIndex, setLightboxIndex] = useState(-1);
  const [activeEn, setActiveEn] = useState('All');

  const projectTitle = lang === 'ar' ? project.title_ar || project.title : project.title;
  const realGallery = (project.gallery ?? []).filter((g) => isRealImage(g.src));
  const enCats = ['All', ...Array.from(new Set(realGallery.map((g) => g.category)))];
  const filtered = activeEn === 'All' ? realGallery : realGallery.filter((g) => g.category === activeEn);
  const lightboxItems = filtered.map((item) => ({
    src: item.src,
    alt: item.alt,
    category: lang === 'ar' ? item.category_ar || item.category : item.category,
  }));

  if (realGallery.length === 0) return null;

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <motion.div variants={fadeIn('up', 0)} initial="hidden" whileInView="show" viewport={{ once: true }} className="text-center mb-12">
          <span className="inline-flex items-center px-3 py-1 rounded-md text-xs font-semibold tracking-wide mb-4 border border-blue-100 bg-blue-50 text-saey-blue">
            {t.project.gallery.badge}
          </span>
          <h2 className="text-3xl md:text-4xl font-black text-saey-navy">
            {t.project.gallery.title}{' '}
            <span className="text-saey-blue">{t.project.gallery.highlight}</span>
          </h2>
          <p className="text-saey-muted mt-4 max-w-xl mx-auto">
            {t.project.gallery.subtitle} {projectTitle}.
          </p>
        </motion.div>

        <div className="flex flex-wrap justify-center gap-3 mb-10">
          {enCats.map((cat, i) => {
            const arLabel = i === 0 ? 'الكل' : project.gallery!.find((g) => g.category === cat)?.category_ar || cat;
            const label = lang === 'ar' ? arLabel : cat;
            return (
              <button
                key={cat}
                onClick={() => setActiveEn(cat)}
                className={`px-5 py-2.5 rounded-lg text-sm font-semibold transition-colors ${
                  activeEn === cat ? 'bg-saey-blue text-white' : 'bg-saey-gray border border-slate-200 text-saey-muted hover:text-saey-navy'
                }`}
              >
                {label}
              </button>
            );
          })}
        </div>

        <div className="columns-2 md:columns-3 gap-4 space-y-4">
          <AnimatePresence mode="popLayout">
            {filtered.map((item, index) => (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.3 }}
                className="group relative rounded-xl overflow-hidden cursor-pointer border border-slate-200 hover:border-blue-200 transition-colors break-inside-avoid mb-4"
                onClick={() => setLightboxIndex(index)}
              >
                <div className="relative w-full">
                  <Image
                    src={item.src}
                    alt={item.alt}
                    width={600}
                    height={600}
                    className="w-full h-auto object-cover block"
                    sizes="(max-width: 768px) 50vw, (max-width: 1200px) 33vw, 25vw"
                    loading={index < 6 ? 'eager' : 'lazy'}
                  />
                  <div className="absolute inset-0 bg-saey-navy/30 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                    <div className="w-12 h-12 rounded-full bg-white flex items-center justify-center">
                      <ZoomIn size={20} className="text-saey-navy" />
                    </div>
                  </div>
                </div>
                <div className="absolute bottom-3 left-3">
                  <span className="px-2 py-1 rounded-md text-xs font-semibold bg-white/90 text-saey-navy border border-slate-200">
                    {lang === 'ar' ? item.category_ar || item.category : item.category}
                  </span>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        <Lightbox
          items={lightboxItems}
          currentIndex={lightboxIndex}
          isOpen={lightboxIndex >= 0}
          onClose={() => setLightboxIndex(-1)}
          onNext={() => setLightboxIndex((prev) => (prev + 1) % filtered.length)}
          onPrev={() => setLightboxIndex((prev) => (prev - 1 + filtered.length) % filtered.length)}
        />
      </div>
    </section>
  );
}
