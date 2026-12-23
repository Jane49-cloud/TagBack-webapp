'use client';

import { demoOnly } from './config';
import { useCallback, useEffect, useState } from 'react';
import { ApiError, api } from './api';
import type { Me } from './types';

export function useMe() {
  const [me, setMe] = useState<Me | null>(null);
  const [unavailable, setUnavailable] = useState(false);
  const [loading, setLoading] = useState(!demoOnly);

  const refresh = useCallback(async () => {
    try {
      const data = await api<Me>('/auth/me');
      setMe(data);
      setUnavailable(false);
    } catch (err) {
      const unauthorized = err instanceof ApiError && err.status === 401;
      setUnavailable(!unauthorized);
      if (unauthorized) setMe(null);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (!demoOnly) void refresh();
  }, [refresh]);

  return { me, loading, unavailable, refresh };
}
