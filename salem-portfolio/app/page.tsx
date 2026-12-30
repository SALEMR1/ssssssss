import type { Metadata } from 'next';
import dynamic from 'next/dynamic';
import Hero from '@/components/sections/Hero';

const SectionSkeleton = ({ h = 'py-24' }: { h?: string }) => (
  <div className={`${h} bg-white animate-pulse`} aria-hidden="true" />
);
const SectionSkeletonGray = ({ h = 'py-24' }: { h?: string }) => (
  <div className={`${h} bg-saey-gray animate-pulse`} aria-hidden="true" />
);

const Services       = dynamic(() => import('@/components/sections/Services'),       { loading: () => <SectionSkeletonGray /> });
const Projects       = dynamic(() => import('@/components/sections/Projects'),       { loading: () => <SectionSkeleton /> });
const Clients        = dynamic(() => import('@/components/sections/Clients'),        { loading: () => <SectionSkeleton h="py-16" /> });
const ClientStory    = dynamic(() => import('@/components/sections/ClientStory'),    { loading: () => <SectionSkeletonGray /> });
const Pricing        = dynamic(() => import('@/components/sections/Pricing'),        { loading: () => <SectionSkeleton /> });
const IndividualServices = dynamic(() => import('@/components/sections/IndividualServices'), { loading: () => <SectionSkeletonGray /> });
const Team           = dynamic(() => import('@/components/sections/Team'),           { loading: () => <SectionSkeletonGray /> });
const CampaignResults= dynamic(() => import('@/components/sections/CampaignResults'),{ loading: () => <SectionSkeletonGray /> });
const WorkProcess    = dynamic(() => import('@/components/sections/WorkProcess'),    { loading: () => <SectionSkeletonGray /> });
const DesignGallery  = dynamic(() => import('@/components/sections/DesignGallery'), { loading: () => <SectionSkeletonGray /> });
const VideoPortfolio = dynamic(() => import('@/components/sections/VideoPortfolio'),{ loading: () => <SectionSkeleton /> });
const FAQ            = dynamic(() => import('@/components/sections/FAQ'),            { loading: () => <SectionSkeletonGray /> });
const Contact        = dynamic(() => import('@/components/sections/Contact'),        { loading: () => <SectionSkeletonGray /> });

const SITE_URL = 'https://salemrizk.online';
const OG_IMAGE = 'https://salemrizk.online/logo.png';

export const metadata: Metadata = {
  title: { absolute: 'وكالة سعي للتسويق الرقمي — إعلانات ميتا، تصميم، تطوير مواقع' },
  description:
    'وكالة سعي للتسويق الرقمي — فريق متخصص في إدارة وسائل التواصل، إعلانات ميتا، تصميم جرافيك ومطور مواقع في مصر. نتائج حقيقية قابلة للقياس.',
  alternates: {
    canonical: SITE_URL,
    languages: {
      'ar': SITE_URL,
      'ar-EG': SITE_URL,
      'en': SITE_URL,
      'x-default': SITE_URL,
    },
  },
  openGraph: {
    type: 'website',
    url: SITE_URL,
    title: 'وكالة سعي للتسويق الرقمي — إعلانات ميتا، تصميم، تطوير مواقع',
    description:
      'وكالة سعي للتسويق الرقمي — فريق متخصص في إدارة وسائل التواصل، إعلانات ميتا، تصميم جرافيك ومطور مواقع من مصر.',
    images: [{ url: OG_IMAGE, width: 1200, height: 630, alt: 'وكالة سعي للتسويق الرقمي', type: 'image/png' }],
  },
  twitter: {
    card: 'summary_large_image',
    site: '@salemrizk',
    creator: '@salemrizk',
    title: 'وكالة سعي للتسويق الرقمي — إعلانات ميتا، تصميم، تطوير مواقع',
    description:
      'وكالة سعي للتسويق الرقمي — فريق متخصص في إدارة وسائل التواصل، إعلانات ميتا، تصميم جرافيك وتطوير مواقع من مصر.',
    images: [OG_IMAGE],
  },
};

export default function Home() {
  return (
    <>
      <Hero />
      <Services />
      <IndividualServices />
      <Clients />
      <ClientStory />
      <Projects />
      <DesignGallery />
      <VideoPortfolio />
      <CampaignResults />
      <WorkProcess />
      <Pricing />
      <Team />
      <FAQ />
      <Contact />
    </>
  );
}
