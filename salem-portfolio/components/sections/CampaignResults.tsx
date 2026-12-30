'use client';

import { motion } from 'framer-motion';
import { staggerContainer, fadeIn } from '@/lib/animations';
import SectionHeader from '@/components/ui/SectionHeader';
import AnimatedCounter from '@/components/ui/AnimatedCounter';
import { Radio, Heart, MousePointerClick, Megaphone, Users, TrendingUp } from 'lucide-react';
import statsData from '@/data/stats.json';
import { useI18n } from '@/lib/i18n/context';

const iconMap: Record<string, React.ElementType> = { Radio, Heart, MousePointerClick, Megaphone, Users, TrendingUp };

export default function CampaignResults() {
  const { t } = useI18n();
  return (
    <section id="results" aria-label="نتائج الحملات" className="relative py-20 md:py-24 bg-saey-gray">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <SectionHeader badge={t.results.badge} title={t.results.title} highlight={t.results.highlight} subtitle={t.results.subtitle} />
        <motion.div variants={staggerContainer(0.1, 0)} initial="hidden" whileInView="show" viewport={{ once: true, margin: '-50px' }} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {statsData.map((stat, idx) => {
            const Icon = iconMap[stat.icon] || TrendingUp;
            const numericValue = parseFloat(stat.value.toString());
            const isDecimal = !Number.isInteger(numericValue);
            const label = t.results.stats[idx]?.label || stat.label;
            return (
              <motion.div key={stat.id} variants={fadeIn('up', 0)} className="brand-surface rounded-2xl p-7 space-y-4">
                <div className="w-11 h-11 rounded-lg bg-blue-50 border border-blue-100 flex items-center justify-center text-saey-blue">
                  <Icon size={20} />
                </div>
                <div className="text-4xl font-black text-saey-navy">
                  <AnimatedCounter target={numericValue} suffix={stat.suffix} decimals={isDecimal ? 1 : 0} />
                </div>
                <p className="text-saey-navy font-semibold">{label}</p>
              </motion.div>
            );
          })}
        </motion.div>
        <motion.div variants={fadeIn('up', 0)} initial="hidden" whileInView="show" viewport={{ once: true }}
          className="mt-12 p-8 rounded-2xl border border-slate-200 bg-white text-center">
          <p className="text-saey-muted text-lg leading-relaxed max-w-3xl mx-auto">
            {t.results.context}{' '}<span className="text-saey-navy font-semibold">{t.results.clients}</span>{' '}{t.results.context2}
          </p>
        </motion.div>
      </div>
    </section>
  );
}
