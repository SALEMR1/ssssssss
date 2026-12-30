'use client';

import { motion } from 'framer-motion';
import { fadeIn } from '@/lib/animations';

interface SectionHeaderProps {
  badge?: string;
  title: string;
  highlight?: string;
  subtitle?: string;
  centered?: boolean;
  light?: boolean;
}

export default function SectionHeader({ badge, title, highlight, subtitle, centered = true }: SectionHeaderProps) {
  const titleParts = highlight ? title.split(highlight) : [title];

  return (
    <motion.div variants={fadeIn('up', 0)} initial="hidden" whileInView="show" viewport={{ once: true }}
      className={`mb-12 ${centered ? 'text-center' : ''}`}>
      {badge && (
        <span className="inline-flex items-center px-3 py-1 rounded-md text-xs font-semibold tracking-wide mb-4 border border-blue-100 bg-blue-50 text-saey-blue">
          {badge}
        </span>
      )}
      <h2 className="text-3xl md:text-4xl lg:text-5xl font-black text-saey-navy leading-tight mb-4">
        {titleParts[0]}
        {highlight && (
          <span className="text-saey-blue">{highlight}</span>
        )}
        {titleParts[1]}
      </h2>
      {subtitle && (
        <p className={`text-base md:text-lg max-w-2xl leading-relaxed text-saey-muted ${centered ? 'mx-auto' : ''}`}>
          {subtitle}
        </p>
      )}
    </motion.div>
  );
}
