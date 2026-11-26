'use client';

import { motion } from 'framer-motion';
import { staggerContainer, fadeIn } from '@/lib/animations';
import SectionHeader from '@/components/ui/SectionHeader';
import { useI18n } from '@/lib/i18n/context';

// Agency tools organized by category
const toolCategories = [
  {
    name_ar: 'التسويق والإعلانات',
    name_en: 'Marketing & Advertising',
    color: 'text-saey-blue',
    bg: 'bg-blue-50',
    border: 'border-blue-100',
    tools: [
      { name: 'Meta Ads Manager', icon: '🎯' },
      { name: 'Meta Business Suite', icon: '📊' },
      { name: 'Facebook Pages', icon: '📘' },
      { name: 'Google Analytics', icon: '📈' },
      { name: 'Instagram', icon: '📷' },
    ],
  },
  {
    name_ar: 'التصميم الجرافيكي',
    name_en: 'Graphic Design',
    color: 'text-saey-violet',
    bg: 'bg-violet-50',
    border: 'border-violet-100',
    tools: [
      { name: 'Adobe Photoshop', icon: '🖼️' },
      { name: 'Adobe Illustrator', icon: '✏️' },
      { name: 'Canva Pro', icon: '🎨' },
      { name: 'Figma', icon: '🧩' },
    ],
  },
  {
    name_ar: 'إنتاج الفيديو',
    name_en: 'Video Production',
    color: 'text-rose-500',
    bg: 'bg-rose-50',
    border: 'border-rose-100',
    tools: [
      { name: 'Adobe Premiere Pro', icon: '🎬' },
      { name: 'After Effects', icon: '✨' },
      { name: 'CapCut', icon: '📱' },
      { name: 'AI Video Tools', icon: '🤖' },
    ],
  },
  {
    name_ar: 'تطوير الويب',
    name_en: 'Web Development',
    color: 'text-emerald-600',
    bg: 'bg-emerald-50',
    border: 'border-emerald-100',
    tools: [
      { name: 'Next.js', icon: '⚡' },
      { name: 'React', icon: '⚛️' },
      { name: 'TypeScript', icon: '🔷' },
      { name: 'Tailwind CSS', icon: '💨' },
    ],
  },
];

export default function Skills() {
  const { t, lang } = useI18n();

  return (
    <section id="skills" aria-label="أدواتنا وخبراتنا" className="relative py-32 bg-white overflow-hidden">
      <div className="hidden md:block absolute top-1/2 right-0 w-96 h-96 bg-blue-100/40 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <SectionHeader
          badge={lang === 'ar' ? 'أدواتنا' : 'Our Tools'}
          title={lang === 'ar' ? 'الأدوات والتقنيات ' : 'Tools & Technologies '}
          highlight={lang === 'ar' ? 'التي نستخدمها' : 'We Use'}
          subtitle={
            lang === 'ar'
              ? 'نستخدم أفضل الأدوات الاحترافية في كل مجال — لأن الأداة الصحيحة تصنع الفارق في جودة النتائج.'
              : 'We use the best professional tools in every field — because the right tool makes the difference in result quality.'
          }
        />

        <motion.div
          variants={staggerContainer(0.1, 0)}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-50px' }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {toolCategories.map((cat, i) => (
            <motion.div
              key={cat.name_en}
              variants={fadeIn('up', i * 0.08)}
              whileHover={{ y: -4 }}
              className={`rounded-3xl bg-white border-2 ${cat.border} p-6 space-y-4 hover:shadow-xl hover:shadow-blue-100/50 transition-all duration-300`}
            >
              <h3 className={`text-sm font-black uppercase tracking-wide ${cat.color}`}>
                {lang === 'ar' ? cat.name_ar : cat.name_en}
              </h3>
              <div className="space-y-2.5">
                {cat.tools.map((tool) => (
                  <div
                    key={tool.name}
                    className={`flex items-center gap-2.5 px-3 py-2 rounded-xl ${cat.bg} text-saey-navy text-sm font-medium`}
                  >
                    <span className="text-base">{tool.icon}</span>
                    <span>{tool.name}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Agency strengths strip */}
        <motion.div
          variants={fadeIn('up', 0)}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="mt-10 grid grid-cols-2 sm:grid-cols-4 gap-4"
        >
          {[
            { icon: '⚡', ar: 'تسليم سريع',          en: 'Fast Delivery' },
            { icon: '📊', ar: 'نتائج قابلة للقياس', en: 'Measurable Results' },
            { icon: '🎯', ar: 'استهداف دقيق',        en: 'Precise Targeting' },
            { icon: '🤖', ar: 'تقنيات AI',           en: 'AI Technologies' },
          ].map((item) => (
            <div
              key={item.ar}
              className="flex items-center gap-2.5 px-4 py-3 rounded-2xl bg-saey-gray border border-blue-100 text-sm font-semibold text-saey-navy"
            >
              <span className="text-lg">{item.icon}</span>
              <span>{lang === 'ar' ? item.ar : item.en}</span>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
