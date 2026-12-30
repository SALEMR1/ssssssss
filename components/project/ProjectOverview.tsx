'use client';

import { motion } from 'framer-motion';
import { fadeIn } from '@/lib/animations';
import { LayoutGrid, Target, Palette, Video, TrendingUp, BarChart3, Sparkles, Film, GraduationCap, Code, MapPin } from 'lucide-react';
import { useI18n } from '@/lib/i18n/context';
import type { Project } from '@/lib/types';

const iconMap: Record<string, React.ElementType> = { LayoutGrid, Target, Palette, Video, TrendingUp, BarChart3, Sparkles, Film, GraduationCap, Code, MapPin };

interface Props { project: Project; }

export default function ProjectOverview({ project }: Props) {
  const { t, lang } = useI18n();
  const overview = lang === 'ar' ? project.overview_ar || project.overview : project.overview;
  if (!project.services?.length) return null;
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          <motion.div variants={fadeIn('right', 0)} initial="hidden" whileInView="show" viewport={{ once: true }} className="space-y-6">
            <div>
              <span className="inline-flex items-center px-3 py-1 rounded-md text-xs font-semibold tracking-wide mb-4 border border-blue-100 bg-blue-50 text-saey-blue">
                {t.project.overview.badge}
              </span>
              <h2 className="text-3xl md:text-4xl font-black text-saey-navy leading-tight">{t.project.overview.title}</h2>
            </div>
            <p className="text-saey-muted text-lg leading-relaxed">{overview}</p>
          </motion.div>
          <motion.div variants={fadeIn('left', 0.1)} initial="hidden" whileInView="show" viewport={{ once: true }} className="space-y-4">
            <h3 className="text-lg font-bold text-saey-navy mb-6">{t.project.overview.servicesTitle}</h3>
            <div className="grid grid-cols-1 gap-3">
              {project.services!.map((service, i) => {
                const Icon = iconMap[service.icon] || LayoutGrid;
                const title = lang === 'ar' ? service.title_ar || service.title : service.title;
                const desc = lang === 'ar' ? service.desc_ar || service.desc : service.desc;
                return (
                  <motion.div key={service.title} initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.08 }}
                    className="flex items-start gap-4 p-4 rounded-xl border border-slate-200 bg-saey-gray">
                    <div className="w-10 h-10 rounded-lg flex-shrink-0 flex items-center justify-center bg-blue-50 border border-blue-100 text-saey-blue">
                      <Icon size={18} />
                    </div>
                    <div>
                      <p className="text-saey-navy font-semibold text-sm">{title}</p>
                      <p className="text-saey-muted text-xs mt-1 leading-relaxed">{desc}</p>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
