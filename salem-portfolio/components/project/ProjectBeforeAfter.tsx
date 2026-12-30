'use client';

import { motion } from 'framer-motion';
import { fadeIn } from '@/lib/animations';
import { ArrowRight, TrendingDown, TrendingUp } from 'lucide-react';
import { useI18n } from '@/lib/i18n/context';
import type { Project } from '@/lib/types';

interface Props { project: Project; }

export default function ProjectBeforeAfter({ project }: Props) {
  const { t, lang } = useI18n();
  if (!project.beforeAfter?.length) return null;
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <motion.div variants={fadeIn('up', 0)} initial="hidden" whileInView="show" viewport={{ once: true }} className="text-center mb-12">
          <span className="inline-flex items-center px-3 py-1 rounded-md text-xs font-semibold tracking-wide mb-4 border border-blue-100 bg-blue-50 text-saey-blue">
            {t.project.beforeAfter.badge}
          </span>
          <h2 className="text-3xl md:text-4xl font-black text-saey-navy">
            {t.project.beforeAfter.title}{' '}
            <span className="text-saey-blue">{t.project.beforeAfter.highlight}</span>
          </h2>
        </motion.div>
        <div className="grid grid-cols-3 gap-4 mb-4 max-w-3xl mx-auto">
          <div className="flex items-center gap-2 justify-center px-4 py-2 rounded-lg bg-rose-50 border border-rose-100">
            <TrendingDown size={14} className="text-rose-500" />
            <span className="text-rose-600 text-xs font-bold tracking-wider uppercase">{t.project.beforeAfter.beforeLabel}</span>
          </div>
          <div />
          <div className="flex items-center gap-2 justify-center px-4 py-2 rounded-lg bg-blue-50 border border-blue-100">
            <TrendingUp size={14} className="text-saey-blue" />
            <span className="text-saey-blue text-xs font-bold tracking-wider uppercase">{t.project.beforeAfter.afterLabel}</span>
          </div>
        </div>
        <div className="space-y-4 max-w-3xl mx-auto">
          {project.beforeAfter!.map((item, i) => {
            const metric = lang === 'ar' ? item.metric_ar || item.metric : item.metric;
            return (
              <motion.div key={item.metric} initial={{ opacity: 0, y: 15 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}
                className="grid grid-cols-3 gap-4 items-center">
                <div className="rounded-xl bg-rose-50 border border-rose-100 p-4 text-center">
                  <p className="text-rose-600 font-bold text-lg">{item.before}</p>
                  <p className="text-saey-muted text-xs mt-1">{metric}</p>
                </div>
                <div className="flex flex-col items-center gap-1">
                  <div className="w-8 h-8 rounded-full flex items-center justify-center bg-blue-50 border border-blue-100 text-saey-blue">
                    <ArrowRight size={16} />
                  </div>
                  <span className="text-xs font-black text-center leading-tight text-saey-blue">{item.improvement}</span>
                </div>
                <div className="rounded-xl p-4 text-center border border-blue-100 bg-blue-50">
                  <p className="font-bold text-lg text-saey-navy">{item.after}</p>
                  <p className="text-saey-muted text-xs mt-1">{metric}</p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
