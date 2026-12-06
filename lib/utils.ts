/** Prevents open redirects: only allow relative paths inside this site */
export function safeNext(value: string | null): string {
  if (value && value.startsWith('/') && !value.startsWith('//')) return value;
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
