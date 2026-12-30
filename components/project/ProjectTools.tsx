'use client';

import { motion } from 'framer-motion';
import { fadeIn } from '@/lib/animations';
import { Wrench } from 'lucide-react';
import { useI18n } from '@/lib/i18n/context';
import type { Project } from '@/lib/types';

interface Props { project: Project; }

export default function ProjectTools({ project }: Props) {
  const { t } = useI18n();
  if (!project.tools?.length) return null;
  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <motion.div variants={fadeIn('up', 0)} initial="hidden" whileInView="show" viewport={{ once: true }} className="flex flex-col items-center text-center gap-8">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg flex items-center justify-center bg-blue-50 border border-blue-100 text-saey-blue">
              <Wrench size={18} />
            </div>
            <h3 className="text-xl font-bold text-saey-navy">{t.project.tools.title}</h3>
          </div>
          <div className="flex flex-wrap justify-center gap-3">
            {project.tools!.map((tool, i) => (
              <motion.span key={tool} initial={{ opacity: 0, scale: 0.9 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ delay: i * 0.05 }}
                className="px-4 py-2 rounded-lg text-sm font-medium border border-slate-200 bg-saey-gray text-saey-navy">
                {tool}
              </motion.span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
