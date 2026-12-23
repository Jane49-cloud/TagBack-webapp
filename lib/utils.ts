/** Prevents open redirects: only allow relative paths inside this site */
export function safeNext(value: string | null): string {
  if (!value?.startsWith('/') || value.startsWith('//')) return '/dashboard';
  const origin = 'https://homuway.invalid';
  try {
    const destination = new URL(value, origin);
    if (destination.origin === origin && !destination.pathname.startsWith('//')) {
      return destination.pathname + destination.search + destination.hash;
    }
  } catch {
    // Ignore invalid return paths from stale or malformed links.
  }
  return '/dashboard';
}

export function planLabel(plan: 'free' | 'premium'): string {
  return plan === 'premium' ? 'Premium' : 'Free';
}

export function formatDate(iso: string | null): string {
  if (!iso) return '';
  return new Date(iso).toLocaleDateString(undefined, {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });
}
