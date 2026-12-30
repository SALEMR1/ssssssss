'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import { fadeIn, staggerContainer } from '@/lib/animations';
import SectionHeader from '@/components/ui/SectionHeader';
import { useI18n } from '@/lib/i18n/context';

interface TeamMember {
  name: string;
  name_en: string;
  role: string;
  role_en: string;
  bio: string;
  bio_en: string;
  avatar: string;
  skills: string[];
  skills_en: string[];
  initials: string;
}

const members: TeamMember[] = [
  {
    name: 'م. سالم رزق',
    name_en: 'Eng. Salem Rizk',
    role: 'المؤسس ومدير التسويق الرقمي',
    role_en: 'Founder & Digital Marketing Director',
    bio: 'مؤسس وكالة سعي. خبير في إعلانات ميتا وإدارة وسائل التواصل وتطوير المواقع. أكثر من 3 سنوات من النتائج الحقيقية مع عملاء في قطاعات متنوعة.',
    bio_en: 'Founder of Saey Agency. Expert in Meta Ads, social media management, and web development. 3+ years of real results with clients across diverse sectors.',
    avatar: '/logo.png',
    skills: ['إعلانات ميتا', 'استراتيجية التسويق', 'تطوير المواقع', 'إدارة الحسابات'],
    skills_en: ['Meta Ads', 'Marketing Strategy', 'Web Development', 'Account Management'],
    initials: 'SR',
  },
  {
    name: 'فريق التصميم',
    name_en: 'Design Team',
    role: 'تصميم جرافيك وهوية بصرية',
    role_en: 'Graphic Design & Visual Identity',
    bio: 'فريق متخصص في تصميم المحتوى البصري، الهويات التجارية، وكل ما يجعل علامتك مميزة ولا تُنسى على وسائل التواصل.',
    bio_en: 'A specialized team in visual content design, brand identities, and everything that makes your brand stand out and unforgettable on social media.',
    avatar: '',
    skills: ['تصميم بوستات', 'هوية بصرية', 'إنفوجرافيك', 'تصميم إعلانات'],
    skills_en: ['Post Design', 'Brand Identity', 'Infographics', 'Ad Creatives'],
    initials: 'DT',
  },
  {
    name: 'فريق الفيديو',
    name_en: 'Video Team',
    role: 'مونتاج وإنتاج المحتوى المرئي',
    role_en: 'Video Editing & Visual Content Production',
    bio: 'متخصصون في تحرير الريلز والإعلانات المرئية والمحتوى الترويجي. نحوّل أفكارك إلى محتوى يُوقف التصفح.',
    bio_en: 'Specialists in editing Reels, visual ads, and promotional content. We transform your ideas into scroll-stopping content.',
    avatar: '',
    skills: ['مونتاج ريلز', 'موشن جرافيك', 'تحرير إعلانات', 'إنتاج فيديو'],
    skills_en: ['Reels Editing', 'Motion Graphics', 'Ad Editing', 'Video Production'],
    initials: 'VT',
  },
];

export default function Team() {
  const { lang } = useI18n();

  return (
    <section id="team" aria-label="فريق سعي" className="relative py-20 md:py-24 bg-saey-gray">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <SectionHeader
          badge={lang === 'ar' ? 'فريقنا' : 'Our Team'}
          title={lang === 'ar' ? 'الفريق وراء ' : 'The Team Behind '}
          highlight={lang === 'ar' ? 'النتائج' : 'The Results'}
          subtitle={
            lang === 'ar'
              ? 'كل عضو في فريق سعي متخصص في مجاله — لأن التميز يحتاج خبرة حقيقية، لا مجرد أدوات.'
              : 'Every Saey team member is a specialist in their field — because excellence requires real expertise, not just tools.'
          }
        />

        <motion.div
          variants={staggerContainer(0.1, 0)}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-50px' }}
          className="grid grid-cols-1 md:grid-cols-3 gap-8"
        >
          {members.map((member, i) => {
            const name   = lang === 'ar' ? member.name   : member.name_en;
            const role   = lang === 'ar' ? member.role   : member.role_en;
            const bio    = lang === 'ar' ? member.bio    : member.bio_en;
            const skills = lang === 'ar' ? member.skills : member.skills_en;

            return (
              <motion.div
                key={member.initials}
                variants={fadeIn('up', i * 0.1)}
                className="brand-surface rounded-2xl p-8"
              >
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-16 h-16 rounded-xl overflow-hidden flex-shrink-0 border border-slate-200">
                    {member.avatar ? (
                      <Image
                        src={member.avatar}
                        alt={name}
                        width={64}
                        height={64}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-white font-black text-xl bg-saey-blue">
                        {member.initials}
                      </div>
                    )}
                  </div>
                  <div>
                    <h3 className="text-lg font-black text-saey-navy leading-tight">{name}</h3>
                    <p className="text-xs font-semibold mt-0.5 text-saey-blue">{role}</p>
                  </div>
                </div>

                {/* Bio */}
                <p className="text-saey-muted text-sm leading-relaxed mb-6">{bio}</p>

                {/* Skills */}
                <div className="flex flex-wrap gap-2">
                  {skills.map((skill) => (
                    <span
                      key={skill}
                      className="text-xs px-3 py-1.5 rounded-lg font-semibold bg-blue-50 text-saey-blue border border-blue-100"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </motion.div>

        {/* Join us banner */}
        <motion.div
          variants={fadeIn('up', 0)}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="mt-12 text-center p-8 rounded-2xl border border-slate-200 bg-white"
        >
          <p className="text-saey-muted text-sm mb-2">
            {lang === 'ar' ? 'الفريق في توسع مستمر' : 'The team is continuously expanding'}
          </p>
          <p className="text-saey-navy font-bold">
            {lang === 'ar'
              ? 'عملك هيتعامله فريق متخصص — مش شخص واحد يعمل كل حاجة.'
              : 'Your business will be handled by a specialized team — not one person doing everything.'}
          </p>
        </motion.div>
      </div>
    </section>
  );
}
