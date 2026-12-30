'use client';

import { motion } from 'framer-motion';
import { fadeIn } from '@/lib/animations';
import AnimatedCounter from '@/components/ui/AnimatedCounter';
import { useI18n } from '@/lib/i18n/context';
import type { Project } from '@/lib/types';

interface Props { project: Project; }

function parseMetric(value: string) {
  const c = value.replace(/,/g, '');
  if (c.endsWith('M+')) return { number: parseFloat(c), suffix: 'M+' };
  if (c.endsWith('M')) return { number: parseFloat(c), suffix: 'M' };
  if (c.endsWith('K+')) return { number: parseFloat(c), suffix: 'K+' };
  if (c.endsWith('K')) return { number: parseFloat(c), suffix: 'K' };
  if (c.endsWith('x')) return { number: parseFloat(c), suffix: 'x' };
  if (c.endsWith('%')) return { number: parseFloat(c), suffix: '%' };
  if (c.endsWith('+')) return { number: parseFloat(c), suffix: '+' };
  return { number: parseFloat(c) || 0, suffix: '' };
}

export default function ProjectResults({ project }: Props) {
  const { t, lang } = useI18n();
  if (!project.results) return null;
  const r = project.results;
  const title = lang === 'ar' ? project.title_ar || project.title : project.title;

  const metrics = [
    { value: r.reach, label: lang === 'ar' ? r.reachLabel_ar || r.reachLabel : r.reachLabel },
    { value: r.impressions, label: lang === 'ar' ? r.impressionsLabel_ar || r.impressionsLabel : r.impressionsLabel },
    { value: r.engagement, label: lang === 'ar' ? r.engagementLabel_ar || r.engagementLabel : r.engagementLabel },
    { value: r.followers, label: lang === 'ar' ? r.followersLabel_ar || r.followersLabel : r.followersLabel },
    { value: r.clicks, label: lang === 'ar' ? r.clicksLabel_ar || r.clicksLabel : r.clicksLabel },
    { value: r.ctr, label: lang === 'ar' ? r.ctrLabel_ar || r.ctrLabel : r.ctrLabel },
    { value: r.roas, label: lang === 'ar' ? r.roasLabel_ar || r.roasLabel : r.roasLabel },
    { value: r.campaigns, label: lang === 'ar' ? r.campaignsLabel_ar || r.campaignsLabel : r.campaignsLabel },
  ];

  return (
    <section className="py-20 bg-saey-gray">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <motion.div variants={fadeIn('up', 0)} initial="hidden" whileInView="show" viewport={{ once: true }} className="text-center mb-12">
          <span className="inline-flex items-center px-3 py-1 rounded-md text-xs font-semibold tracking-wide mb-4 border border-blue-100 bg-blue-50 text-saey-blue">
            {t.project.results.badge}
          </span>
          <h2 className="text-3xl md:text-4xl font-black text-saey-navy mb-4">
            {t.project.results.title}{' '}
            <span className="text-saey-blue">{t.project.results.highlight}</span>
          </h2>
          <p className="text-saey-muted max-w-xl mx-auto">{t.project.results.subtitle} {title}.</p>
        </motion.div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {metrics.map((metric, i) => {
            const { number, suffix } = parseMetric(metric.value);
            return (
              <motion.div key={metric.label} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.07 }}
                className="rounded-xl bg-white border border-slate-200 p-6 text-center">
                <div className="text-3xl md:text-4xl font-black leading-none mb-2 text-saey-navy">
                  <AnimatedCounter target={number} suffix={suffix} decimals={!Number.isInteger(number) ? 1 : 0} />
                </div>
                <p className="text-saey-muted text-xs font-medium leading-tight">{metric.label}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
