import type { Metadata } from 'next';
import PricingPageClient from './PricingPageClient';

const SITE_URL = 'https://salemrizk.online';

export const metadata: Metadata = {
  title: 'الباقات والأسعار',
  description:
    'استعرض باقات وكالة سعي للتسويق الرقمي — أربع باقات مرنة بدون عقود إجبارية. إدارة وسائل التواصل، إعلانات ميتا، تصميم جرافيك وتطوير مواقع. اطلب عرض سعر مجاني.',
  alternates: {
    canonical: `${SITE_URL}/pricing`,
    languages: {
      'ar': `${SITE_URL}/pricing`,
      'ar-EG': `${SITE_URL}/pricing`,
      'en': `${SITE_URL}/pricing`,
      'x-default': `${SITE_URL}/pricing`,
    },
  },
  openGraph: {
    type: 'website',
    url: `${SITE_URL}/pricing`,
    title: 'الباقات والأسعار | وكالة سعي للتسويق الرقمي',
    description: 'أربع باقات مرنة بدون عقود إجبارية — اطلب عرض سعر مجاني الآن.',
    images: [{ url: `${SITE_URL}/logo.png`, width: 1080, height: 1080, alt: 'وكالة سعي — الباقات والأسعار' }],
  },
  twitter: {
    card: 'summary_large_image',
    site: '@salemrizk',
    title: 'الباقات والأسعار | وكالة سعي',
    description: 'أربع باقات مرنة بدون عقود إجبارية.',
    images: [`${SITE_URL}/logo.png`],
  },
};

const breadcrumbSchema = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'الرئيسية', item: SITE_URL },
    { '@type': 'ListItem', position: 2, name: 'الباقات', item: `${SITE_URL}/pricing` },
  ],
};

export default function PricingPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <PricingPageClient />
    </>
  );
}
