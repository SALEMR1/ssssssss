'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import { fadeIn } from '@/lib/animations';
import { useI18n } from '@/lib/i18n/context';

const clients = [
  {
    slug: 'esco',
    name: 'ESCO',
    name_ar: 'ESCO لزيوت المحركات',
    logo: 'https://ik.imagekit.io/effect/effect/ESCO/%D8%A5%D8%B3%D9%83%D9%88%20%D9%84%D9%84%D8%B2%D9%8A%D9%88%D8%AA/logo.jpeg',
    industry_ar: 'زيوت السيارات',
    industry_en: 'Automotive Lubricants',
  },
  {
    slug: 'vako',
    name: 'VAKO',
    name_ar: 'فاكو دمنهور',
    logo: 'https://ik.imagekit.io/effect/effect/vaco/logo.jpg',
    industry_ar: 'أزياء وملابس',
    industry_en: 'Fashion & Retail',
  },
  {
    slug: 'ttc',
    name: 'TTC',
    name_ar: 'مركز TTC التعليمي',
    logo: 'https://ik.imagekit.io/effect/effect/TTC/TTC/WQF.jpg?updatedAt=1781366001803',
    industry_ar: 'التعليم والتدريب',
    industry_en: 'Education & Training',
  },
  {
    slug: 'dr-salman',
    name: 'Dr. Salman',
    name_ar: 'د. محمد عبدالعزيز سلمان',
    logo: 'https://ik.imagekit.io/salem/%D8%A7%D9%84%D8%AF%D9%83%D8%AA%D9%88%D8%B1%20%D9%85%D8%AD%D9%85%D8%AF%20%D8%B9%D8%A8%D8%AF%D8%A7%D9%84%D8%B9%D8%B2%D9%8A%D8%B2%20%D8%B3%D9%84%D9%85%D8%A7%D9%86%20/dr.jpg',
    industry_ar: 'طب الأطفال',
    industry_en: 'Pediatrics',
  },
  {
    slug: 'dice',
    name: 'Dice',
    name_ar: 'دايس دمنهور',
    logo: 'https://ik.imagekit.io/salem/%D8%AF%D8%A7%D9%8A%D8%B3%20%D8%AF%D9%85%D9%86%D9%87%D9%88%D8%B1%20%D8%A7%D9%84%D8%A7%D8%B5%D9%84%D9%8A/%D9%84%D9%88%D8%AC%D9%88%20%D8%AF%D8%A7%D9%8A%D8%B3.jpg?updatedAt=1785232667246',
    industry_ar: 'أزياء وملابس',
    industry_en: 'Fashion & Retail',
  },
  {
    slug: 'waseem',
    name: 'Al-Waseem',
    name_ar: 'محل الوسيم',
    logo: 'https://ik.imagekit.io/salem/%D9%85%D8%AD%D9%84%20%D8%A7%D9%84%D9%88%D8%B3%D9%8A%D9%85%20/logo%20.jpg',
    industry_ar: 'أزياء وملابس',
    industry_en: 'Fashion & Clothing',
  },
  {
    slug: 'abbad-alrahman',
    name: 'Abbad Al-Rahman',
    name_ar: 'مخبوزات عباد الرحمن',
    logo: 'https://ik.imagekit.io/salem/%D9%85%D8%AE%D8%A8%D9%88%D8%B2%D8%A7%D8%AA%20%D8%B9%D8%A8%D8%A7%D8%AF%20%D8%A7%D9%84%D8%B1%D8%AD%D9%85%D9%86%20/logo.png?updatedAt=1795631470114',
    industry_ar: 'مخبوزات وأغذية',
    industry_en: 'Food & Bakery',
  },
];

export default function Clients() {
  const { lang } = useI18n();

  return (
    <section id="clients" aria-label="عملاؤنا" className="relative py-20 bg-white overflow-hidden">
      {/* Subtle separator top */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-blue-100 to-transparent" />

      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <motion.div
          variants={fadeIn('up', 0)}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="text-center mb-14"
        >
          <p className="text-xs font-black text-saey-muted uppercase tracking-widest mb-3">
            {lang === 'ar' ? 'عملاؤنا' : 'Our Clients'}
          </p>
          <h2 className="text-2xl sm:text-3xl font-black text-saey-navy">
            {lang === 'ar'
              ? 'علامات تجارية وثقت بـ سعي'
              : 'Brands That Trust Saey'}
          </h2>
          <p className="text-saey-muted text-sm mt-2">
            {lang === 'ar'
              ? 'قطاعات متنوعة — نتيجة واحدة: نمو حقيقي'
              : 'Diverse sectors — one result: real growth'}
          </p>
        </motion.div>

        {/* Logos grid */}
        <div className="grid grid-cols-3 md:grid-cols-6 gap-4">
          {clients.map((client, i) => (
            <motion.div
              key={client.slug}
              variants={fadeIn('up', i * 0.06)}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true }}
              whileHover={{ y: -4, scale: 1.03 }}
              transition={{ duration: 0.2 }}
            >
              <Link
                href={`/projects/${client.slug}`}
                className="group flex flex-col items-center gap-3 p-4 rounded-2xl border border-blue-50 bg-saey-gray hover:border-blue-200 hover:bg-white hover:shadow-lg hover:shadow-blue-100/50 transition-all duration-300"
                aria-label={lang === 'ar' ? client.name_ar : client.name}
              >
                {/* Logo */}
                <div className="relative w-14 h-14 rounded-xl overflow-hidden shadow-sm bg-white ring-1 ring-blue-100 group-hover:ring-saey-blue/30 transition-all">
                  <Image
                    src={client.logo}
                    alt={lang === 'ar' ? client.name_ar : client.name}
                    fill
                    sizes="56px"
                    className="object-cover"
                  />
                </div>
                {/* Name */}
                <div className="text-center">
                  <p className="text-xs font-bold text-saey-navy leading-tight group-hover:text-saey-blue transition-colors">
                    {lang === 'ar' ? client.name_ar : client.name}
                  </p>
                  <p className="text-[10px] text-saey-muted mt-0.5">
                    {lang === 'ar' ? client.industry_ar : client.industry_en}
                  </p>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>

        {/* Bottom CTA */}
        <motion.p
          variants={fadeIn('up', 0.3)}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="text-center text-saey-muted text-sm mt-10"
        >
          {lang === 'ar'
            ? '🤝 انضم لعملائنا — '
            : '🤝 Join our clients — '}
          <Link href="/contact" className="text-saey-blue font-semibold hover:underline">
            {lang === 'ar' ? 'اطلب عرض سعر الآن' : 'Get a quote now'}
          </Link>
        </motion.p>
      </div>

      {/* Subtle separator bottom */}
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-blue-100 to-transparent" />
    </section>
  );
}
