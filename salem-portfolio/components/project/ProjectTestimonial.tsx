'use client';

import { motion } from 'framer-motion';
import { fadeIn } from '@/lib/animations';
import { Star, Quote } from 'lucide-react';
import { useI18n } from '@/lib/i18n/context';
import type { Project } from '@/lib/types';

interface Props { project: Project; }

export default function ProjectTestimonial({ project }: Props) {
  const { lang } = useI18n();
  if (!project.testimonial) return null;
  const { testimonial } = project;
  const quote = lang === 'ar' ? testimonial.quote_ar || testimonial.quote : testimonial.quote;
  const role = lang === 'ar' ? testimonial.role_ar || testimonial.role : testimonial.role;
  const title = lang === 'ar' ? project.title_ar || project.title : project.title;
  if (!quote || !testimonial.name) return null;

  return (
    <section className="py-20 bg-white">
      <div className="max-w-4xl mx-auto px-6 lg:px-8">
        <motion.div variants={fadeIn('up', 0)} initial="hidden" whileInView="show" viewport={{ once: true }}
          className="relative rounded-2xl overflow-hidden border border-slate-200 bg-saey-gray p-10 md:p-14">
          <div className="absolute top-8 right-8 opacity-[0.06]"><Quote size={100} className="text-saey-navy" /></div>
          <div className="relative space-y-8">
            <div className="flex gap-1">{[...Array(5)].map((_, i) => <Star key={i} size={18} className="text-saey-blue fill-saey-blue" />)}</div>
            <blockquote className="text-xl md:text-2xl text-saey-navy leading-relaxed font-medium">&ldquo;{quote}&rdquo;</blockquote>
            <div className="flex items-center gap-4 pt-4 border-t border-slate-200">
              <div className="w-14 h-14 rounded-xl flex items-center justify-center font-black text-white text-xl bg-saey-blue">
                {testimonial.name.charAt(0)}
              </div>
              <div>
                <p className="text-saey-navy font-bold text-lg">{testimonial.name}</p>
                <p className="text-saey-muted text-sm">{role}</p>
              </div>
              <div className="ml-auto">
                <span className="px-4 py-2 rounded-lg text-xs font-semibold border border-blue-100 bg-blue-50 text-saey-blue">
                  {title}
                </span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
