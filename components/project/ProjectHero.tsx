'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowLeft, ArrowRight, Calendar, Building2, Clock } from 'lucide-react';
import { useI18n } from '@/lib/i18n/context';
import type { Project } from '@/lib/types';

interface Props { project: Project; }

export default function ProjectHero({ project }: Props) {
  const { t, lang, isRTL } = useI18n();
  const title = lang === 'ar' ? project.title_ar || project.title : project.title;
  const subtitle = lang === 'ar' ? project.subtitle_ar || project.subtitle : project.subtitle;
  const industry = lang === 'ar' ? project.industry_ar || project.industry : project.industry;
  const duration = lang === 'ar' ? project.duration_ar || project.duration : project.duration;
  const tags = lang === 'ar' ? project.tags_ar || project.tags : project.tags;

  return (
    <section className="relative bg-saey-navy pt-32 pb-16">
      <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
        <motion.div initial={{ opacity: 0, x: isRTL ? 20 : -20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.4 }} className="mb-10">
          <Link href="/projects" className="inline-flex items-center gap-2 text-white/60 hover:text-white transition-colors text-sm font-medium">
            {isRTL
              ? <><ArrowRight size={16} />{t.project.backToProjects}</>
              : <><ArrowLeft size={16} />{t.project.backToProjects}</>
            }
          </Link>
        </motion.div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-end">
          <div className="space-y-6">
            <div className="flex flex-wrap gap-2">
              {tags.slice(0, 3).map((tag) => (
                <span key={tag} className="px-3 py-1.5 rounded-md text-xs font-semibold text-white/80 border border-white/15 bg-white/5">{tag}</span>
              ))}
            </div>
            <div>
              <h1 className="text-4xl md:text-6xl font-black text-white leading-[1.1] tracking-tight">{title}</h1>
              <p className="text-lg md:text-xl font-medium mt-4 text-blue-200">{subtitle}</p>
            </div>
            <div className="flex flex-wrap gap-6">
              {[
                { icon: Building2, label: t.project.labels.industry, value: industry },
                { icon: Clock, label: t.project.labels.duration, value: duration },
                { icon: Calendar, label: t.project.labels.year, value: project.year },
              ].map((item) => (
                <div key={item.label} className="flex items-center gap-2">
                  <item.icon size={16} className="text-saey-blue" />
                  <div>
                    <p className="text-xs text-white/45 leading-none">{item.label}</p>
                    <p className="text-sm text-white font-semibold mt-0.5">{item.value}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="grid grid-cols-2 gap-3">
            {[
              { value: project.results?.reach ?? '—', label: lang === 'ar' ? project.results?.reachLabel_ar || project.results?.reachLabel || t.project.resultMetrics.reach : project.results?.reachLabel || t.project.resultMetrics.reach },
              { value: project.results?.impressions ?? '—', label: lang === 'ar' ? project.results?.impressionsLabel_ar || project.results?.impressionsLabel || t.project.resultMetrics.impressions : project.results?.impressionsLabel || t.project.resultMetrics.impressions },
              { value: project.results?.roas ?? '—', label: lang === 'ar' ? project.results?.roasLabel_ar || project.results?.roasLabel || t.project.resultMetrics.roas : project.results?.roasLabel || t.project.resultMetrics.roas },
              { value: project.results?.followers ?? '—', label: lang === 'ar' ? project.results?.followersLabel_ar || project.results?.followersLabel || t.project.resultMetrics.followers : project.results?.followersLabel || t.project.resultMetrics.followers },
            ].map((stat) => (
              <div key={stat.label} className="rounded-xl bg-white/5 border border-white/10 p-5 text-center">
                <div className="text-3xl font-black leading-none text-white">{stat.value}</div>
                <div className="text-xs text-white/50 mt-2 font-medium">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
