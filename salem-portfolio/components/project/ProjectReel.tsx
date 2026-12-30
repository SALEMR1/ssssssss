'use client';

import { motion } from 'framer-motion';
import { fadeIn } from '@/lib/animations';
import { useI18n } from '@/lib/i18n/context';
import FacebookVideoPlayer from '@/components/ui/FacebookVideoPlayer';
import type { Project } from '@/lib/types';

interface Props { project: Project; }

export default function ProjectReel({ project }: Props) {
  const { t, lang } = useI18n();
  const videos = project.videos ?? [];
  if (videos.length === 0) return null;

  const projectTitle = lang === 'ar' ? project.title_ar || project.title : project.title;
  const videoCopy = t.project.video ?? {
    badge: lang === 'ar' ? 'فيديو الشغل' : 'Project Video',
    title: lang === 'ar' ? 'ريل' : 'Work',
    highlight: lang === 'ar' ? 'المشروع' : 'Reel',
    subtitle: lang === 'ar' ? 'من الفيديوهات التي نفذناها لـ' : 'A video we produced for',
  };

  return (
    <section className="py-20 bg-saey-gray">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <motion.div variants={fadeIn('up', 0)} initial="hidden" whileInView="show" viewport={{ once: true }} className="text-center mb-12">
          <span className="inline-flex items-center px-3 py-1 rounded-md text-xs font-semibold tracking-wide mb-4 border border-blue-100 bg-blue-50 text-saey-blue">
            {videoCopy.badge}
          </span>
          <h2 className="text-3xl md:text-4xl font-black text-saey-navy">
            {videoCopy.title}{' '}
            <span className="text-saey-blue">{videoCopy.highlight}</span>
          </h2>
          <p className="text-saey-muted mt-4 max-w-xl mx-auto">
            {videoCopy.subtitle} {projectTitle}.
          </p>
        </motion.div>

        <div className="flex flex-wrap justify-center gap-8">
          {videos.map((video) => {
            const title = lang === 'ar' ? video.title_ar || video.title : video.title;

            return (
              <motion.div key={video.embedUrl} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="w-full max-w-[360px]">
                <FacebookVideoPlayer src={video.embedUrl} title={title} className="mx-auto" />
                <p className="mt-4 text-center text-sm font-semibold text-saey-navy">{title}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
