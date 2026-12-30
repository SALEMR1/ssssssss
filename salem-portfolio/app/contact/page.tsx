import type { Metadata } from 'next';
import ContactPageClient from './ContactPageClient';

const SITE_URL = 'https://salemrizk.online';

export const metadata: Metadata = {
  title: 'تواصل معنا',
  description:
    'تواصل مع وكالة سعي للتسويق الرقمي — اطلب عرض سعر مجاني أو استشارة. فريقنا يرد خلال 24 ساعة على واتساب أو الإيميل.',
  alternates: {
    canonical: `${SITE_URL}/contact`,
    languages: {
      'ar': `${SITE_URL}/contact`,
      'ar-EG': `${SITE_URL}/contact`,
      'en': `${SITE_URL}/contact`,
      'x-default': `${SITE_URL}/contact`,
    },
  },
  openGraph: {
    type: 'website',
    url: `${SITE_URL}/contact`,
    title: 'تواصل معنا | وكالة سعي للتسويق الرقمي',
    description: 'اطلب عرض سعر مجاني — فريقنا يرد خلال 24 ساعة.',
    images: [{ url: `${SITE_URL}/logo.png`, width: 1080, height: 1080, alt: 'وكالة سعي — تواصل معنا' }],
  },
  twitter: {
    card: 'summary_large_image',
    site: '@salemrizk',
    title: 'تواصل مع وكالة سعي',
    description: 'اطلب عرض سعر مجاني — رد خلال 24 ساعة.',
    images: [`${SITE_URL}/logo.png`],
  },
};

const breadcrumbSchema = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'الرئيسية', item: SITE_URL },
    { '@type': 'ListItem', position: 2, name: 'تواصل معنا', item: `${SITE_URL}/contact` },
  ],
};

export default function ContactPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <ContactPageClient />
    </>
  );
}
