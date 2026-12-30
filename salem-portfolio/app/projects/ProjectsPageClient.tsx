'use client';

import Link from 'next/link';
import Image from 'next/image';
import { ArrowLeft, ArrowRight, ExternalLink } from 'lucide-react';
import projectsData from '@/data/projects.json';
import type { Project } from '@/lib/types';
import { useI18n } from '@/lib/i18n/context';

export default function ProjectsPageClient() {
  const { t, lang, isRTL } = useI18n();
  const projects = projectsData as Project[];
  const BackIcon = isRTL ? ArrowRight : ArrowLeft;

  return (
    <main className="min-h-screen bg-[#FBFCFF]">
      <section aria-label={t.pages.projects.title} className="relative bg-[#07152E] pt-32 pb-20">
        <div className="relative max-w-5xl mx-auto px-6 lg:px-8 text-center text-white">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-white/50 hover:text-white/80 text-sm mb-8 transition-colors"
          >
            <BackIcon size={14} />
            {t.pages.backHome}
          </Link>

          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 border border-white/20 text-xs font-semibold tracking-widest text-white/70 mb-6">
            {t.pages.projects.badge}
          </div>

          <h1 className="text-4xl sm:text-5xl md:text-6xl font-black leading-tight mb-5">
            <span className="text-white">{t.pages.projects.title}</span>
            <br />
            <span className="text-saey-blue">{t.pages.projects.highlight}</span>
          </h1>

          <p className="text-white/60 text-lg max-w-2xl mx-auto leading-relaxed">
            {t.pages.projects.subtitle}
          </p>

          <div className="flex flex-wrap justify-center gap-8 mt-12 pt-10 border-t border-white/10">
            {[
              { value: `${projects.length}+`, label: t.pages.projects.statCases },
              { value: '3M+', label: t.pages.projects.statReach },
              { value: '4.2x', label: t.pages.projects.statRoas },
            ].map((stat) => (
              <div key={stat.label} className="text-center">
                <p className="text-3xl font-black text-white">{stat.value}</p>
                <p className="text-white/50 text-sm mt-1">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section aria-label={t.nav.projects} className="max-w-5xl mx-auto px-6 lg:px-8 py-20">
        <div className="grid grid-cols-1 gap-6">
          {projects.map((project) => {
            const logoSrc = project.logo || project.coverImage || project.heroImage || '/logo.png';
            const title = lang === 'ar' ? project.title_ar || project.title : project.title;
            const subtitle = lang === 'ar' ? project.subtitle_ar || project.subtitle : project.subtitle;
            const industry = lang === 'ar' ? project.industry_ar || project.industry : project.industry;
            const duration = lang === 'ar' ? project.duration_ar || project.duration : project.duration;
            const tags = lang === 'ar' ? project.tags_ar || project.tags : project.tags;

            return (
              <article
                key={project.slug}
                className="group relative rounded-2xl bg-white border border-slate-200 hover:border-blue-200 transition-colors overflow-hidden"
              >
                <div className="p-7 sm:p-9">
                  <div className="flex flex-col sm:flex-row gap-6 items-start">
                    <div className="relative w-16 h-16 rounded-xl overflow-hidden border border-slate-200 flex-shrink-0">
                      <Image
                        src={logoSrc}
                        alt={`${title} — ${t.pages.projects.logoAlt}`}
                        fill
                        sizes="64px"
                        className="object-cover"
                      />
                    </div>

                    <div className="flex-1 min-w-0">
                      <div className="flex flex-wrap items-center gap-2 mb-3">
                        {industry && (
                          <span className="text-xs font-semibold px-3 py-1 rounded-md border border-blue-100 bg-blue-50 text-saey-blue">
                            {industry}
                          </span>
                        )}
                        <span className="text-xs text-gray-400 font-medium">{duration || project.year}</span>
                      </div>

                      <h2 className="text-xl sm:text-2xl font-black text-[#07152E] leading-tight mb-2">
                        {title}
                      </h2>
                      <p className="text-gray-500 text-sm sm:text-base leading-relaxed mb-4 line-clamp-2">
                        {subtitle}
                      </p>

                      <div className="flex flex-wrap gap-1.5 mb-5">
                        {tags.slice(0, 4).map((tag) => (
                          <span key={tag} className="text-xs px-2.5 py-1 rounded-lg bg-[#F4F7FF] text-gray-500 border border-blue-50">
                            {tag}
                          </span>
                        ))}
                      </div>

                      <Link href={`/projects/${project.slug}`} className="btn-primary text-sm px-5 py-2.5">
                        {t.pages.projects.viewCase}
                        <ExternalLink size={14} />
                      </Link>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        <div className="text-center mt-16 pt-12 border-t border-blue-100">
          <p className="text-gray-400 text-sm mb-4">{t.pages.projects.ctaText}</p>
          <Link href="/contact" className="btn-secondary text-sm px-8 py-3.5">
            {t.pages.projects.ctaBtn}
          </Link>
        </div>
      </section>
    </main>
  );
}
