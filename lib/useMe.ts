'use client';

import { useCallback, useEffect, useState } from 'react';
import { ApiError, api } from './api';
import type { Me } from './types';

export function useMe() {
  const [me, setMe] = useState<Me | null>(null);
  const [loading, setLoading] = useState(true);

  const refresh = useCallback(async () => {
    try {
      const data = await api<Me>('/auth/me');
      setMe(data);
    } catch (err) {
      setMe(null);
      if (!(err instanceof ApiError && err.status === 401)) {
        console.warn('Could not load account:', err);
      }
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void refresh();
  }, [refresh]);

  return { me, loading, refresh };
}
