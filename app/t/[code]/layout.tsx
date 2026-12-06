import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Found item',
  robots: { index: false, follow: false },
};

export default function FinderLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
