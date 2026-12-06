'use client';

import Link from 'next/link';
import { useState } from 'react';
import { api, getErrorMessage } from '@/lib/api';
async function openCheckout(path: string, body?: unknown): Promise<void> {
  const res = await api<{ url: string | null }>(path, { method: 'POST', body: body ?? {} });
  if (!res.url) {
    throw new Error('Checkout is not available right now. Please try again.');
  }
  window.location.href = res.url;
}

function LoginPrompt({ next }: { next: string }) {
  return (
    <p className="muted">
      <Link href={`/login?next=${encodeURIComponent(next)}`}>Log in or create an account</Link> to
      continue.
    </p>
  );
}

interface PurchaseProps {
  loggedIn: boolean;
  onError: (message: string) => void;
  nextPath?: string;
}

export function PremiumButtons({ loggedIn, onError, nextPath = '/dashboard' }: PurchaseProps) {
  const [busy, setBusy] = useState<'month' | 'year' | null>(null);

  if (!loggedIn) return <LoginPrompt next={nextPath} />;

  async function start(interval: 'month' | 'year') {
    setBusy(interval);
    try {
      await openCheckout('/payments/web/premium', { interval });
    } catch (err) {
      onError(getErrorMessage(err));
      setBusy(null);
    }
  }

  return (
    <div className="grid-2">
      <div className="card">
        <strong>Monthly</strong>
        <span className="price">$4.99 / month</span>
        <button className="btn" disabled={busy !== null} onClick={() => void start('month')}>
          {busy === 'month' ? 'Redirecting to checkout...' : 'Subscribe monthly'}
        </button>
      </div>
      <div className="card card-featured">
        <strong>Yearly</strong>
        <span className="price">$39 / year</span>
        <span className="muted small">Save about 35% compared with monthly.</span>
        <button className="btn" disabled={busy !== null} onClick={() => void start('year')}>
          {busy === 'year' ? 'Redirecting to checkout...' : 'Subscribe yearly'}
        </button>
      </div>
    </div>
  );
}

export function ManageBillingButton({ onError }: { onError: (message: string) => void }) {
  const [busy, setBusy] = useState(false);

  async function open() {
    setBusy(true);
    try {
      await openCheckout('/payments/web/billing-portal');
    } catch (err) {
      onError(getErrorMessage(err));
      setBusy(false);
    }
  }

  return (
    <button className="btn btn-secondary" disabled={busy} onClick={() => void open()}>
      {busy ? 'Opening billing...' : 'Manage billing'}
    </button>
  );
}
