import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: { absolute: 'غير متصل' },
  robots: {
    index: false,
    follow: false,
    googleBot: { index: false, follow: false },
  },
};

export default function OfflineLayout({ children }: { children: React.ReactNode }) {
  return children;
}
