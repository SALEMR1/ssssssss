'use client';

import type { ElementType } from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { staggerContainer, fadeIn } from '@/lib/animations';
import SectionHeader from '@/components/ui/SectionHeader';
import {
  ArrowRight, CheckCircle2, LayoutGrid, Target, Palette, Film, Calendar, BarChart3, Code,
} from 'lucide-react';
import servicesData from '@/data/services.json';
import { useI18n } from '@/lib/i18n/context';

interface ServiceEntry {
  id: number;
  icon: string;
  title: string;
  title_ar?: string;
  description: string;
  description_ar?: string;
  features: string[];
  features_ar?: string[];
}

const iconMap: Record<string, ElementType> = {
  LayoutGrid, Target, Palette, Film, Calendar, BarChart3, Code,
};

export default function Services() {
  const { t, lang } = useI18n();
  return (
    <section id="services" aria-label="خدماتنا" className="relative py-20 md:py-24 bg-saey-gray">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <SectionHeader badge={t.services.badge} title={t.services.title} highlight={t.services.highlight} subtitle={t.services.subtitle} />

        <motion.div variants={staggerContainer(0.08, 0)} initial="hidden" whileInView="show" viewport={{ once: true, margin: '-50px' }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {(servicesData as ServiceEntry[]).map((service) => {
            const Icon = iconMap[service.icon] || LayoutGrid;
            const features = lang === 'ar' ? service.features_ar || service.features : service.features;
            return (
              <motion.div key={service.id} variants={fadeIn('up', 0)}
                className="brand-surface rounded-2xl p-6 flex flex-col gap-5">
                <div className="w-11 h-11 rounded-lg bg-blue-50 border border-blue-100 flex items-center justify-center text-saey-blue">
                  <Icon size={20} />
                </div>
                <div className="flex-1 space-y-2">
                  <h3 className="text-lg font-bold text-saey-navy">
                    {lang === 'ar' ? service.title_ar || service.title : service.title}
                  </h3>
                  <p className="text-saey-muted text-sm leading-relaxed">
                    {lang === 'ar' ? service.description_ar || service.description : service.description}
                  </p>
                </div>
                <ul className="space-y-2">
                  {features.map((feature) => (
                    <li key={feature} className="flex items-center gap-2 text-sm text-saey-muted">
                      <CheckCircle2 size={14} className="text-saey-blue" />
                      {feature}
                    </li>
                  ))}
                </ul>
              </motion.div>
            );
          })}
        </motion.div>

        <motion.div variants={fadeIn('up', 0)} initial="hidden" whileInView="show" viewport={{ once: true }} className="text-center mt-12">
          <Link href="/contact" className="btn-primary text-base px-7 py-3.5">
            {t.services.cta} <ArrowRight size={18} className={lang === 'ar' ? 'rotate-180' : ''} />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
