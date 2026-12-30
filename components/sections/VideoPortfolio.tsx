'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { staggerContainer, fadeIn } from '@/lib/animations';
import SectionHeader from '@/components/ui/SectionHeader';
import VideoModal from '@/components/ui/VideoModal';
import { Play, Tag } from 'lucide-react';
import videosData from '@/data/videos.json';
import { useI18n } from '@/lib/i18n/context';

interface VideoEntry {
  id: number;
  thumbnail?: string;
  title: string;
  title_ar?: string;
  description: string;
  description_ar?: string;
  category: string;
  category_ar?: string;
  duration: string;
  embedCode?: string;
  youtubeId?: string;
}

const arToEn: Record<string, string> = {
  'ريلز': 'Reels',
  'إعلانات': 'Ads',
  'ترويجية': 'Promotional',
  'تعليمية': 'Educational',
};

export default function VideoPortfolio() {
  const { t, lang } = useI18n();
  const [activeCategory, setActiveCategory] = useState(t.videos.categories[0]);
  const [selectedVideo, setSelectedVideo] = useState<{ title: string; embedCode?: string; youtubeId?: string } | null>(null);

  // Direct map: both EN and AR display labels → English data key
  const labelToEnKey: Record<string, string> = {
    ...arToEn,
    'All': 'All', 'الكل': 'All',
    'Reels': 'Reels', 'ريلز': 'Reels',
    'Ads': 'Ads', 'إعلانات': 'Ads',
    'Promotional': 'Promotional', 'ترويجية': 'Promotional',
    'Educational': 'Educational', 'تعليمية': 'Educational',
  };

  const activeEnCat = labelToEnKey[activeCategory] ?? 'All';

  // Only show videos that have a real embed code (skip placeholder/dummy entries)
  const realVideos = (videosData as VideoEntry[]).filter((v) => !!v.embedCode || !!v.youtubeId);

  const filtered = activeEnCat === 'All'
    ? realVideos
    : realVideos.filter((v) => v.category === activeEnCat);

  return (
    <section id="videos" aria-label="محفظة الفيديو" className="relative py-20 md:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <SectionHeader badge={t.videos.badge} title={t.videos.title} highlight={t.videos.highlight} subtitle={t.videos.subtitle} light />

        {/* Filter — only show buttons for categories with real videos */}
        <motion.div variants={fadeIn('up', 0)} initial="hidden" whileInView="show" viewport={{ once: true }}
          className="flex flex-wrap justify-center gap-3 mb-12">
          {t.videos.categories.filter((cat, i) => {
            if (i === 0) return true; // Always show "All"
            const enKey = labelToEnKey[cat] ?? cat;
            return realVideos.some((v) => v.category === enKey);
          }).map((cat) => (
            <button key={cat} onClick={() => setActiveCategory(cat)}
              className={`px-4 py-2 rounded-lg text-xs font-semibold transition-colors ${activeEnCat === cat ? 'bg-saey-blue text-white' : 'bg-white border border-slate-200 text-saey-muted hover:border-blue-200'}`}>{cat}</button>
          ))}
        </motion.div>

        {/* Grid */}
        <motion.div variants={staggerContainer(0.1, 0)} initial="hidden" whileInView="show" viewport={{ once: true, margin: '-50px' }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((video) => {
            const displayTitle = lang === 'ar' ? video.title_ar || video.title : video.title;
            const displayCat = lang === 'ar' ? video.category_ar || video.category : video.category;
            const displayDesc = lang === 'ar' ? video.description_ar || video.description : video.description;
            return (
              <motion.button key={video.id} type="button" variants={fadeIn('up', 0)} initial="hidden" whileInView="show" viewport={{ once: true, margin: '-40px' }} whileHover={{ y: -6 }}
                className="group relative w-full rounded-2xl overflow-hidden border border-slate-200 bg-white hover:border-blue-200 cursor-pointer transition-colors text-start"
                aria-label={`${t.videos.play}: ${displayTitle}`}
                onClick={() => setSelectedVideo({ title: displayTitle, embedCode: video.embedCode, youtubeId: video.youtubeId })}>
                <div className="relative aspect-video bg-saey-gray overflow-hidden">
                  {video.thumbnail ? (
                    // Native img avoids next/image remounts that can leave a motion card hidden.
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={video.thumbnail}
                      alt={displayTitle}
                      className="absolute inset-0 h-full w-full object-cover"
                    />
                  ) : null}
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-14 h-14 rounded-full bg-saey-blue flex items-center justify-center">
                      <Play size={22} className="text-white ml-1" />
                    </div>
                  </div>
                  <div className="absolute bottom-3 right-3 px-2 py-1 rounded-lg bg-black/70 text-white text-xs font-medium backdrop-blur-sm">{video.duration}</div>
                </div>
                <div className="p-5 space-y-2">
                  <h3 className="text-saey-navy font-bold group-hover:text-saey-blue transition-colors">{displayTitle}</h3>
                  <p className="text-saey-muted text-sm leading-relaxed">{displayDesc}</p>
                  <div className="flex items-center gap-2 pt-1">
                    <Tag size={12} className="text-saey-blue" />
                    <span className="text-xs font-semibold text-saey-blue">{displayCat}</span>
                  </div>
                </div>
              </motion.button>
            );
          })}
        </motion.div>
      </div>
      <VideoModal isOpen={selectedVideo !== null} onClose={() => setSelectedVideo(null)} title={selectedVideo?.title || ''} embedCode={selectedVideo?.embedCode} youtubeId={selectedVideo?.youtubeId} />
    </section>
  );
}
