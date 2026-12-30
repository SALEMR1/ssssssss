'use client';

import { motion } from 'framer-motion';
import { fadeIn } from '@/lib/animations';
import { Trophy, Zap, Users, DollarSign, Star, TrendingUp, Heart, Award, MessageSquare, GraduationCap } from 'lucide-react';
import { useI18n } from '@/lib/i18n/context';
import type { Project } from '@/lib/types';

const iconMap: Record<string, React.ElementType> = { Trophy, Zap, Users, DollarSign, Star, TrendingUp, Heart, Award, MessageSquare, GraduationCap };

interface Props { project: Project; }

export default function ProjectAchievements({ project }: Props) {
  const { t, lang } = useI18n();
  if (!project.achievements?.length) return null;
  return (
    <section className="py-20 bg-saey-gray">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <motion.div variants={fadeIn('up', 0)} initial="hidden" whileInView="show" viewport={{ once: true }} className="text-center mb-12">
          <span className="inline-flex items-center px-3 py-1 rounded-md text-xs font-semibold tracking-wide mb-4 border border-blue-100 bg-blue-50 text-saey-blue">
            {t.project.achievements.badge}
          </span>
          <h2 className="text-3xl md:text-4xl font-black text-saey-navy">
            {t.project.achievements.title}{' '}
            <span className="text-saey-blue">{t.project.achievements.highlight}</span>
          </h2>
        </motion.div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {project.achievements!.map((item, i) => {
            const Icon = iconMap[item.icon] || Trophy;
            const title = lang === 'ar' ? item.title_ar || item.title : item.title;
            const desc = lang === 'ar' ? item.desc_ar || item.desc : item.desc;
            return (
              <motion.div key={item.title} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}
                className="brand-surface rounded-2xl p-6 space-y-4">
                <div className="w-11 h-11 rounded-lg flex items-center justify-center bg-blue-50 border border-blue-100 text-saey-blue">
                  <Icon size={20} />
                </div>
                <h3 className="text-saey-navy font-bold text-lg leading-tight">{title}</h3>
                <p className="text-saey-muted text-sm leading-relaxed">{desc}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
