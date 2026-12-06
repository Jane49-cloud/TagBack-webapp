import type { Metadata } from 'next';
import { PricingPanel } from '@/components/PricingPanel';

export const metadata: Metadata = {
  title: 'Pricing',
  description:
    'TagBack pricing: a free plan with 1 active tag, Premium at $4.99 a month or $39 a year for unlimited digital tags.',
};

export default function PricingPage() {
  return <PricingPanel />;
}
