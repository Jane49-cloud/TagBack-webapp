'use client';

import { demoOnly } from '@/lib/config';
import Link from 'next/link';
import { useMe } from '@/lib/useMe';

export function GetStartedLink({ className = 'btn' }: { className?: string }) {
  const { me, loading, unavailable } = useMe();
  if (demoOnly) return <Link className={className} href="/demo">Try a recovery →</Link>;
  return (
    <Link className={className} href={loading || unavailable || me ? '/dashboard' : '/login?next=/dashboard'} aria-busy={loading}>
      {loading ? 'Checking your account…' : me ? 'Go to your dashboard' : unavailable ? 'Check account' : 'Get started free'}
    </Link>
  );
}
