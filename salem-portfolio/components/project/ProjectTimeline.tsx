'use client';

import { motion } from 'framer-motion';
import { fadeIn } from '@/lib/animations';
import { useI18n } from '@/lib/i18n/context';
import type { Project } from '@/lib/types';

interface Props { project: Project; }

export default function ProjectTimeline({ project }: Props) {
  const { t, lang } = useI18n();
  if (!project.timeline?.length) return null;
  return (
    <section className="py-20 bg-saey-gray">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <motion.div variants={fadeIn('up', 0)} initial="hidden" whileInView="show" viewport={{ once: true }} className="text-center mb-12">
          <span className="inline-flex items-center px-3 py-1 rounded-md text-xs font-semibold tracking-wide mb-4 border border-blue-100 bg-blue-50 text-saey-blue">
            {t.project.timeline.badge}
          </span>
          <h2 className="text-3xl md:text-4xl font-black text-saey-navy">
            {t.project.timeline.title}{' '}
            <span className="text-saey-blue">{t.project.timeline.highlight}</span>
          </h2>
        </motion.div>

        <div className="relative">
          <div className="hidden lg:block absolute left-1/2 top-0 bottom-0 w-px bg-slate-200 -translate-x-1/2" />
          <div className="space-y-8 lg:space-y-0">
            {project.timeline!.map((step, i) => {
              const isLeft = i % 2 === 0;
              const phase = lang === 'ar' ? step.phase_ar || step.phase : step.phase;
              const desc = lang === 'ar' ? step.desc_ar || step.desc : step.desc;
              const card = (
                <div className="rounded-xl p-6 border border-slate-200 bg-white">
                  <div className="inline-flex items-center gap-2 mb-3 font-black text-sm tracking-wider uppercase text-saey-blue">
                    <span className="w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-black bg-blue-50 border border-blue-100">{i + 1}</span>
                    {phase}
                  </div>
                  <p className="text-saey-muted text-sm leading-relaxed">{desc}</p>
                </div>
              );
              return (
                <motion.div key={i} initial={{ opacity: 0, x: isLeft ? -30 : 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}
                  className="relative lg:grid lg:grid-cols-2 lg:gap-12">
                  <div className={`${isLeft ? 'lg:text-right lg:pr-8' : 'lg:col-start-2 lg:pl-8'} lg:py-6`}>
                    {isLeft ? card : <div className="lg:hidden">{card}</div>}
                    {!isLeft && <div className="hidden lg:block">{card}</div>}
                  </div>
                  <div className="hidden lg:flex absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-10">
                    <div className="w-3 h-3 rounded-full bg-saey-blue border-2 border-saey-gray" />
                  </div>
                  {isLeft && <div className="hidden lg:block" />}
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
