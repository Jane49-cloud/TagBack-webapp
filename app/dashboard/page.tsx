'use client';

import { LoadingState } from '@/components/LoadingState';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import { Suspense, useCallback, useEffect, useState } from 'react';
import { AdSlot } from '@/components/AdSlot';
import { ActivateForm } from '@/components/dashboard/ActivateForm';
import { BillingPanel } from '@/components/dashboard/BillingPanel';
import { MessagesPanel } from '@/components/dashboard/MessagesPanel';
import { TagCard } from '@/components/dashboard/TagCard';
import { api, getErrorMessage } from '@/lib/api';
import type { FinderMessage, Tag } from '@/lib/types';
import { useMe } from '@/lib/useMe';
import { planLabel } from '@/lib/utils';

function DashboardInner() {
  const router = useRouter();
  const params = useSearchParams();
  const checkout = params.get('checkout');

  const { me, loading, refresh: refreshMe } = useMe();
  const [dataPending, setDataPending] = useState(true);
  const [tags, setTags] = useState<Tag[]>([]);
  const [messages, setMessages] = useState<FinderMessage[]>([]);
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');

  const loadAll = useCallback(async () => {
    try {
      const [tagList, messageList] = await Promise.all([
        api<Tag[]>('/tags'),
        api<FinderMessage[]>('/tags/messages'),
      ]);
      setTags(tagList);
      setMessages(messageList);
      setError('');
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setDataPending(false);
    }
  }, []);

  // Redirect logged-out visitors, then load data
  useEffect(() => {
    if (!loading && !me) {
      router.replace('/login?next=/dashboard');
      return;
    }
    if (me) void loadAll();
  }, [loading, me, router, loadAll]);

  // After Stripe Checkout, the webhook may take a few seconds. Refresh a few times.
  useEffect(() => {
    if (!checkout) return;
    let timers: ReturnType<typeof setTimeout>[] = [];

    if (checkout === 'canceled') {
      setNotice('Checkout canceled. You were not charged.');
    } else if (checkout === 'premium_success') {
      setNotice('Thank you! Premium is activating. This page updates automatically.');
      timers = [2000, 5000].map((ms) => setTimeout(() => void refreshMe(), ms));
    }

    return () => timers.forEach((t) => clearTimeout(t));
  }, [checkout, loadAll, refreshMe]);

  if (loading || !me || dataPending) {
    return <LoadingState label="Loading your dashboard…" />;
  }

  const unread = messages.filter((m) => !m.read_at).length;

  return (
    <div>
      <div className="page-head">
        <div>
          <h1>My TagBack</h1>
          <p className="muted">
            Signed in as {me.email} · {planLabel(me.plan)} plan
          </p>
        </div>
        <Link className="btn btn-secondary" href="/account">
          Account settings
        </Link>
      </div>

      {notice && <div className="banner banner-success">{notice}</div>}
      {error && <div className="banner banner-error">{error}</div>}

      <div className="dash-grid">
        <div className="stack">
          <section>
            <h2>Your tags ({tags.length})</h2>
            {tags.length === 0 && (
              <div className="card">
                <p className="muted">
                  Create your first digital tag below, then download its QR code.
                </p>
              </div>
            )}
            <div className="stack">
              {tags.map((tag) => (
                <TagCard
                  key={tag.id}
                  tag={tag}
                  onChanged={loadAll}
                  onError={setError}
                />
              ))}
            </div>
          </section>

          <section className="activation-section">
            <h2>Create a digital tag</h2>
            <ActivateForm plan={me.plan} onActivated={loadAll} />
          </section>

          <section id="messages">
            <h2>
              Messages from finders
              {unread > 0 && <span className="pill">{unread} new</span>}
            </h2>
            <MessagesPanel messages={messages} onChanged={loadAll} onError={setError} />
          </section>


        </div>

        <aside className="dash-side">
          <BillingPanel me={me} onError={setError} />
          <AdSlot show={me.plan === 'free'} />
        </aside>
      </div>
    </div>
  );
}

export default function DashboardPage() {
  return (
    <Suspense fallback={<LoadingState label="Loading your dashboard…" />}>
      <DashboardInner />
    </Suspense>
  );
}
