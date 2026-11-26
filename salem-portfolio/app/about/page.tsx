import type { Metadata } from 'next';
import AboutClient from './AboutClient';

const SITE_URL = 'https://salemrizk.online';
const OG_IMAGE = 'https://ik.imagekit.io/effect/sa.jpg';

export const metadata: Metadata = {
  title: 'من نحن | وكالة سعي للتسويق الرقمي',
  description:
    'تعرّف على وكالة سعي للتسويق الرقمي — رؤيتنا وقيمنا وقصة تأسيسنا. فريق متخصص يبني نتائج رقمية حقيقية لأعمال حقيقية في مصر.',
  alternates: {
    canonical: `${SITE_URL}/about`,
    languages: {
      'ar':      `${SITE_URL}/about`,
      'ar-EG':   `${SITE_URL}/about`,
      'en':      `${SITE_URL}/about`,
      'x-default': `${SITE_URL}/about`,
    },
  },
  openGraph: {
    title: 'من نحن | وكالة سعي للتسويق الرقمي',
    description:
      'تعرّف على وكالة سعي — قصة تأسيس وكالة تسويق رقمي متكاملة تبني نتائج حقيقية لعملائها في مصر والخارج.',
    url: `${SITE_URL}/about`,
    images: [{ url: OG_IMAGE, width: 1200, height: 630, alt: 'وكالة سعي للتسويق الرقمي' }],
  },
  twitter: {
    card: 'summary_large_image',
    site: '@salemrizk',
    creator: '@salemrizk',
    title: 'من نحن | وكالة سعي للتسويق الرقمي',
    description: 'وكالة سعي للتسويق الرقمي — فريق متخصص يبني نتائج رقمية حقيقية لأعمال حقيقية في مصر.',
    images: [OG_IMAGE],
  },
};

const breadcrumbSchema = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'الرئيسية', item: SITE_URL },
    { '@type': 'ListItem', position: 2, name: 'من نحن', item: `${SITE_URL}/about` },
  ],
};

export default function AboutPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <AboutClient />
    </>
  );
}
