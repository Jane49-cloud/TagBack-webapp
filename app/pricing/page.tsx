import { redirect } from 'next/navigation';
import { commerceEnabled } from '@/lib/config';
import type { Metadata } from 'next';
import { PricingPanel } from '@/components/PricingPanel';

export const metadata: Metadata = {
  title: 'Pricing',
  description:
    'Homuway pricing: a free plan with 1 active tag, Premium at $4.99 a month or $39 a year for unlimited digital tags.',
};

export default function PricingPage() {
  if (!commerceEnabled) redirect('/demo');
  return <PricingPanel />;
}
