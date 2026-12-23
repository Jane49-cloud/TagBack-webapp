'use client';

import { commerceEnabled } from '@/lib/config';
import { useEffect, useRef } from 'react';
import Script from 'next/script';
import { ADSENSE_CLIENT_ID, ADSENSE_SLOT_ID } from '@/lib/config';
import { useMe } from '@/lib/useMe';

declare global {
  interface Window {
    adsbygoogle?: unknown[];
  }
}

interface Props {
  show?: boolean;
}

export function AdSlot({ show = true }: Props) {
  const pushed = useRef(false);
  const { me, loading } = useMe();
  const enabled = Boolean(commerceEnabled && show && !loading && me?.plan !== 'premium' && ADSENSE_CLIENT_ID && ADSENSE_SLOT_ID);

  useEffect(() => {
    if (!enabled || pushed.current) return;
    try {
      pushed.current = true;
      window.adsbygoogle = window.adsbygoogle || [];
      window.adsbygoogle.push({});
    } catch {
      // Ad blockers can throw here. Ignore it.
    }
  }, [enabled]);

  if (!enabled) return null;

  return (
    <div className="ad-wrap" aria-label="Advertisement">
      <Script
        id="adsense-loader"
        async
        strategy="afterInteractive"
        crossOrigin="anonymous"
        src={`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${ADSENSE_CLIENT_ID}`}
      />
      <ins
        className="adsbygoogle"
        style={{ display: 'block' }}
        data-ad-client={ADSENSE_CLIENT_ID}
        data-ad-slot={ADSENSE_SLOT_ID}
        data-ad-format="auto"
        data-full-width-responsive="true"
      />
    </div>
  );
}
