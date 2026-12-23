function cleanUrl(value: string | undefined, fallback: string): string {
  return (value?.trim() || fallback).replace(/\/+$/, '');
}

export const SITE_URL = cleanUrl(process.env.NEXT_PUBLIC_SITE_URL, 'http://localhost:3000');
export const API_URL = cleanUrl(process.env.NEXT_PUBLIC_API_URL, 'http://localhost:4000');
export const CONTACT_EMAIL =
  process.env.NEXT_PUBLIC_CONTACT_EMAIL?.trim() || '';
export const ADSENSE_CLIENT_ID = process.env.NEXT_PUBLIC_ADSENSE_CLIENT_ID?.trim() ?? '';
export const ADSENSE_SLOT_ID = process.env.NEXT_PUBLIC_ADSENSE_SLOT_ID?.trim() ?? '';

export const commerceEnabled = process.env.NEXT_PUBLIC_COMMERCE === 'enabled';
export const demoOnly = !process.env.NEXT_PUBLIC_API_URL?.trim();
