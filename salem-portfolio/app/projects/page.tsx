import type { Metadata } from 'next';
import projectsData from '@/data/projects.json';
import type { Project } from '@/lib/types';
import ProjectsPageClient from './ProjectsPageClient';

const SITE_URL = 'https://salemrizk.online';
const OG_IMAGE = `${SITE_URL}/logo.png`;

export const metadata: Metadata = {
  title: 'أعمالنا ودراسات الحالة',
  description:
    'استعرض دراسات الحالة الحقيقية لوكالة سعي — نتائج قابلة للقياس في إعلانات ميتا، إدارة وسائل التواصل، تصميم جرافيك وتطوير مواقع لعملاء في مصر.',
  alternates: {
    canonical: `${SITE_URL}/projects`,
    languages: {
      'ar': `${SITE_URL}/projects`,
      'ar-EG': `${SITE_URL}/projects`,
      'en': `${SITE_URL}/projects`,
      'x-default': `${SITE_URL}/projects`,
    },
  },
  openGraph: {
    type: 'website',
    url: `${SITE_URL}/projects`,
    title: 'أعمالنا ودراسات الحالة | وكالة سعي للتسويق الرقمي',
    description:
      'نتائج حقيقية وقابلة للقياس — إعلانات ميتا، إدارة السوشيال، تصميم وتطوير مواقع من وكالة سعي.',
    images: [{ url: OG_IMAGE, width: 1080, height: 1080, alt: 'أعمال وكالة سعي للتسويق الرقمي', type: 'image/png' }],
  },
  twitter: {
    card: 'summary_large_image',
    site: '@salemrizk',
    creator: '@salemrizk',
    title: 'أعمالنا ودراسات الحالة | وكالة سعي',
    description: 'نتائج حقيقية — إعلانات ميتا، سوشيال ميديا، تصميم وتطوير مواقع.',
    images: [OG_IMAGE],
  },
};

export default function ProjectsPage() {
  const projects = projectsData as Project[];

  const itemListSchema = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: 'أعمال ودراسات الحالة — وكالة سعي للتسويق الرقمي',
    url: `${SITE_URL}/projects`,
    numberOfItems: projects.length,
    itemListElement: projects.map((p, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      url: `${SITE_URL}/projects/${p.slug}`,
      name: p.title_ar || p.title,
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(itemListSchema) }}
      />
      <ProjectsPageClient />
    </>
  );
}
