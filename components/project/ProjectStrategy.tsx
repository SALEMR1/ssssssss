'use client';

import { motion } from 'framer-motion';
import { fadeIn } from '@/lib/animations';
import { Lightbulb } from 'lucide-react';
import { useI18n } from '@/lib/i18n/context';
import type { Project } from '@/lib/types';

interface Props { project: Project; }

export default function ProjectStrategy({ project }: Props) {
  const { t, lang } = useI18n();
  if (!project.strategy || !project.strategyPoints?.length) return null;
  const strategy = lang === 'ar' ? project.strategy_ar || project.strategy : project.strategy;
  const points = lang === 'ar' ? project.strategyPoints_ar || project.strategyPoints : project.strategyPoints;

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 items-start">
          <motion.div variants={fadeIn('right', 0)} initial="hidden" whileInView="show" viewport={{ once: true }} className="lg:col-span-2 space-y-6">
            <div className="w-14 h-14 rounded-lg bg-blue-50 border border-blue-100 flex items-center justify-center text-saey-blue">
              <Lightbulb size={24} />
            </div>
            <div>
              <span className="inline-flex items-center px-3 py-1 rounded-md text-xs font-semibold tracking-wide mb-4 border border-blue-100 bg-blue-50 text-saey-blue">
                {t.project.strategy.badge}
              </span>
              <h2 className="text-3xl md:text-4xl font-black text-saey-navy leading-tight">{t.project.strategy.title}</h2>
            </div>
            <p className="text-saey-muted leading-relaxed">{strategy}</p>
          </motion.div>
          <motion.div variants={fadeIn('left', 0.1)} initial="hidden" whileInView="show" viewport={{ once: true }} className="lg:col-span-3 space-y-3">
            {points.map((point, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 15 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.08 }}
                className="flex items-start gap-4 p-5 rounded-xl border border-slate-200 bg-saey-gray">
                <div className="flex-shrink-0 w-8 h-8 rounded-md flex items-center justify-center font-black text-sm bg-blue-50 text-saey-blue">
                  {String(i + 1).padStart(2, '0')}
                </div>
                <p className="text-saey-navy leading-relaxed text-sm flex-1">{point}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
