import type { Metadata } from 'next';
import DevProjectsClient from '@/components/dev/DevProjectsClient';

const SITE_URL = 'https://salemrizk.online';
const OG_IMAGE = `${SITE_URL}/logo.png`;

export const metadata: Metadata = {
  title: 'مشاريع برمجية | وكالة سعي — تطوير Next.js & React',
  description:
    'معرض مشاريع تطوير الويب لفريق سعي — تطبيقات ويب حقيقية مبنية بـ Next.js وReact وTypeScript. من متاجر إلكترونية إلى أنظمة ERP.',
  alternates: {
    canonical: `${SITE_URL}/dev`,
    languages: {
      'ar':      `${SITE_URL}/dev`,
      'ar-EG':   `${SITE_URL}/dev`,
      'en':      `${SITE_URL}/dev`,
      'x-default': `${SITE_URL}/dev`,
    },
  },
  openGraph: {
    title: 'مشاريع برمجية | وكالة سعي — تطوير Next.js & React',
    description:
      'تطبيقات ويب حقيقية مبنية بـ Next.js وReact وTypeScript من فريق وكالة سعي.',
    url: `${SITE_URL}/dev`,
    images: [{ url: OG_IMAGE, width: 1200, height: 630, alt: 'مشاريع تطوير الويب — وكالة سعي' }],
  },
  twitter: {
    card: 'summary_large_image',
    site: '@salemrizk',
    creator: '@salemrizk',
    title: 'مشاريع برمجية | وكالة سعي — تطوير Next.js & React',
    description: 'تطبيقات ويب حقيقية بـ Next.js وReact وTypeScript من فريق وكالة سعي.',
    images: [OG_IMAGE],
  },
};

// BreadcrumbList JSON-LD for /dev
const breadcrumbSchema = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'الرئيسية', item: SITE_URL },
    { '@type': 'ListItem', position: 2, name: 'مشاريع برمجية', item: `${SITE_URL}/dev` },
  ],
};

export default function DevPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <DevProjectsClient />
    </>
  );
}
