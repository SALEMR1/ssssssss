'use client';

import { motion } from 'framer-motion';
import { fadeIn } from '@/lib/animations';
import SectionHeader from '@/components/ui/SectionHeader';
import { Search, Map, PenTool, Palette, Send, Megaphone, TrendingUp, BarChart3 } from 'lucide-react';
import { useI18n } from '@/lib/i18n/context';

const stepIcons = [Search, Map, PenTool, Palette, Send, Megaphone, TrendingUp, BarChart3];

export default function WorkProcess() {
  const { t } = useI18n();
  return (
    <section id="process" aria-label="طريقة العمل" className="relative py-20 md:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <SectionHeader badge={t.process.badge} title={t.process.title} highlight={t.process.highlight} subtitle={t.process.subtitle} />
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {t.process.steps.map((step, index) => {
            const Icon = stepIcons[index];
            return (
              <motion.div key={step.title} variants={fadeIn('up', index * 0.05)} initial="hidden" whileInView="show" viewport={{ once: true }}
                className="brand-surface rounded-2xl p-6 space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-2xl font-black text-saey-blue/40">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <div className="w-11 h-11 rounded-lg bg-blue-50 border border-blue-100 flex items-center justify-center text-saey-blue">
                    <Icon size={18} />
                  </div>
                </div>
                <h3 className="text-lg font-bold text-saey-navy">{step.title}</h3>
                <p className="text-saey-muted text-sm leading-relaxed">{step.desc}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
