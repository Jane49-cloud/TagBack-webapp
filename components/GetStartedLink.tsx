'use client';

import Link from 'next/link';
import { useMe } from '@/lib/useMe';

export function GetStartedLink({ className = 'btn' }: { className?: string }) {
  const { me, loading } = useMe();
  return (
    <Link className={className} href={loading ? '/dashboard' : me ? '/dashboard' : '/login?next=/dashboard'} aria-busy={loading}>
      {loading ? 'Checking your account…' : me ? 'Go to your dashboard' : 'Get started free'}
    </Link>
  );
}
