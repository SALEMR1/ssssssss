'use client';

import { motion } from 'framer-motion';
import { fadeIn } from '@/lib/animations';
import { XCircle, Target, CheckCircle2 } from 'lucide-react';
import { useI18n } from '@/lib/i18n/context';
import type { Project } from '@/lib/types';

interface Props { project: Project; }

export default function ProjectChallenge({ project }: Props) {
  const { t, lang } = useI18n();
  if (!project.challenge || !project.challengePoints?.length || !project.objectives?.length) return null;
  const challenge = lang === 'ar' ? project.challenge_ar || project.challenge : project.challenge;
  const points = lang === 'ar' ? project.challengePoints_ar || project.challengePoints : project.challengePoints;
  const objectives = lang === 'ar' ? project.objectives_ar || project.objectives : project.objectives;

  return (
    <section className="py-20 bg-saey-gray">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <motion.div variants={fadeIn('up', 0)} initial="hidden" whileInView="show" viewport={{ once: true }}
            className="rounded-2xl bg-white border border-slate-200 p-8 space-y-6">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-lg bg-rose-50 border border-rose-100 flex items-center justify-center"><XCircle size={22} className="text-rose-500" /></div>
              <div>
                <h3 className="text-2xl font-black text-saey-navy">{t.project.challenge.badge}</h3>
                <p className="text-saey-muted text-sm font-medium">{t.project.challenge.badgeSub}</p>
              </div>
            </div>
            <p className="text-saey-muted leading-relaxed">{challenge}</p>
            <ul className="space-y-3">
              {points.map((point, i) => (
                <motion.li key={i} initial={{ opacity: 0, x: -10 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.07 }} className="flex items-start gap-3">
                  <div className="w-5 h-5 rounded-full bg-rose-50 border border-rose-100 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <div className="w-1.5 h-1.5 rounded-full bg-rose-400" />
                  </div>
                  <span className="text-saey-navy text-sm leading-relaxed">{point}</span>
                </motion.li>
              ))}
            </ul>
          </motion.div>
          <motion.div variants={fadeIn('up', 0.1)} initial="hidden" whileInView="show" viewport={{ once: true }}
            className="rounded-2xl bg-white border border-slate-200 p-8 space-y-6">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-lg bg-blue-50 border border-blue-100 flex items-center justify-center text-saey-blue">
                <Target size={22} />
              </div>
              <div>
                <h3 className="text-2xl font-black text-saey-navy">{t.project.challenge.objectiveBadge}</h3>
                <p className="text-saey-blue text-sm font-medium">{t.project.challenge.objectiveSub}</p>
              </div>
            </div>
            <ul className="space-y-3">
              {objectives.map((obj, i) => (
                <motion.li key={i} initial={{ opacity: 0, x: -10 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.07 }} className="flex items-start gap-3">
                  <CheckCircle2 size={18} className="flex-shrink-0 mt-0.5 text-saey-blue" />
                  <span className="text-saey-navy text-sm leading-relaxed">{obj}</span>
                </motion.li>
              ))}
            </ul>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
