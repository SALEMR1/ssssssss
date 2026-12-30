'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { fadeIn } from '@/lib/animations';
import { ArrowRight, ExternalLink } from 'lucide-react';
import { useI18n } from '@/lib/i18n/context';
import type { RelatedProject } from '@/lib/types';

interface Props { projects: RelatedProject[]; }

export default function ProjectRelated({ projects }: Props) {
  const { t, lang } = useI18n();
  if (!projects.length) return null;
  return (
    <section className="py-20 bg-saey-gray border-t border-slate-200">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <motion.div variants={fadeIn('up', 0)} initial="hidden" whileInView="show" viewport={{ once: true }} className="mb-12 flex items-center justify-between">
          <div>
            <h2 className="text-3xl font-black text-saey-navy">{t.project.related.title}</h2>
            <p className="text-saey-muted mt-2">{t.project.related.subtitle}</p>
          </div>
          <Link href="/projects" className="hidden sm:flex items-center gap-2 text-sm text-saey-muted hover:text-saey-blue transition-colors">
            {t.project.related.viewAll}
            <ArrowRight size={14} />
          </Link>
        </motion.div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {projects.map((project, i) => {
            const title = lang === 'ar' ? project.title_ar || project.title : project.title;
            const subtitle = lang === 'ar' ? project.subtitle_ar || project.subtitle : project.subtitle;
            const industry = lang === 'ar' ? project.industry_ar || project.industry : project.industry;
            const tags = lang === 'ar' ? project.tags_ar || project.tags : project.tags;
            return (
              <motion.div key={project.slug} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}
                className="brand-surface rounded-2xl p-8">
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-saey-muted font-medium tracking-widest uppercase">{industry}</span>
                    <div className="flex gap-2 text-xs font-semibold text-saey-blue">
                      <span>{project.results.reach}</span><span>·</span><span>{project.results.roas} ROAS</span>
                    </div>
                  </div>
                  <div>
                    <h3 className="text-2xl font-black text-saey-navy">{title}</h3>
                    <p className="text-saey-muted mt-1">{subtitle}</p>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {tags.slice(0, 3).map((tag) => (
                      <span key={tag} className="px-2.5 py-1 rounded-md text-xs font-medium bg-saey-gray border border-slate-200 text-saey-muted">{tag}</span>
                    ))}
                  </div>
                  <Link href={`/projects/${project.slug}`} className="btn-secondary text-sm px-5 py-2.5">
                    {t.project.related.viewCase} <ExternalLink size={14} />
                  </Link>
                </div>
              </motion.div>
            );
          })}
        </div>
        <motion.div variants={fadeIn('up', 0)} initial="hidden" whileInView="show" viewport={{ once: true }} className="mt-12 text-center">
          <Link href="/contact" className="btn-primary text-base px-8 py-4">
            {t.project.related.cta} <ArrowRight size={18} />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
