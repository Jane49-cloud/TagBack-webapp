'use client';

import { commerceEnabled } from '@/lib/config';
import { AccountUnavailable, LoadingState } from '@/components/LoadingState';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { FormEvent, useEffect, useState } from 'react';
import { ManageBillingButton } from '@/components/Purchase';
import { api, getErrorMessage } from '@/lib/api';
import { CONTACT_EMAIL } from '@/lib/config';
import { useMe } from '@/lib/useMe';
import { formatDate, planLabel } from '@/lib/utils';

export default function AccountPage() {
  const router = useRouter();
  const { me, loading, unavailable, refresh } = useMe();

  const [name, setName] = useState('');
  const [notice, setNotice] = useState('');
  const [error, setError] = useState('');
  const [saving, setSaving] = useState(false);

  const [deletePassword, setDeletePassword] = useState('');
  const [deleteConfirm, setDeleteConfirm] = useState('');
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    if (!loading && !me && !unavailable) router.replace('/login?next=/account');
  }, [loading, unavailable, me, router]);

  useEffect(() => {
    if (me) setName(me.name ?? '');
  }, [me]);

  if (unavailable && !me) return <AccountUnavailable />;
  if (loading || !me) {
    return <LoadingState label="Loading your account…" />;
  }

  async function saveName(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSaving(true);
    setError('');
    setNotice('');
    try {
      await api('/auth/me', {
        method: 'PATCH',
        body: { name: name.trim() || null },
      });
      await refresh();
      setNotice('Your name was saved.');
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setSaving(false);
    }
  }

  async function deleteAccount(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError('');
    if (deleteConfirm !== 'DELETE') {
      setError('Type DELETE in capital letters to confirm.');
      return;
    }
    setDeleting(true);
    try {
      await api('/auth/me', { method: 'DELETE', body: { password: deletePassword } });
      window.location.href = '/';
    } catch (err) {
      setError(getErrorMessage(err));
      setDeleting(false);
    }
  }

  return (
    <div style={{ maxWidth: 640, margin: '0 auto' }}>
      <h1>Account</h1>

      {notice && <div className="banner banner-success">{notice}</div>}
      {error && <div className="banner banner-error">{error}</div>}

      <section>
        <h2>Profile</h2>
        <form className="card stack" onSubmit={saveName}>
          <label className="field">
            Email
            <input className="input" value={me.email} disabled />
          </label>
          <label className="field">
            First name (shown on finder pages)
            <input
              className="input"
              value={name}
              onChange={(e) => setName(e.target.value)}
              maxLength={80}
            />
          </label>
          <button className="btn" type="submit" disabled={saving}>
            {saving ? 'Saving...' : 'Save name'}
          </button>
        </form>
      </section>

      {commerceEnabled && <section>
        <h2>Plan and billing</h2>
        <div className="card stack">
          <p>
            <strong>{planLabel(me.plan)}</strong>
            {me.plan === 'premium' && me.plan_expires_at && (
              <span className="muted"> · renews or expires {formatDate(me.plan_expires_at)}</span>
            )}
          </p>
          {me.has_billing ? (
            <ManageBillingButton onError={setError} />
          ) : (
            <p className="muted small">
              Subscribed in the app? Manage it in Google Play or the App Store. Otherwise,{' '}
              <Link href="/pricing">view plans</Link>.
            </p>
          )}
        </div>
      </section>}

      <section>
        <h2>Privacy and data</h2>
        <div className="card stack">
          <p className="muted">
            Read how we handle your data in the <Link href="/privacy">Privacy Policy</Link>. {CONTACT_EMAIL && <>To request a copy, email <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>.</>}
          </p>
        </div>
      </section>

      <section>
        <h2 style={{ color: 'var(--danger)' }}>Delete account</h2>
        <form className="card stack" style={{ borderColor: '#fca5a5' }} onSubmit={deleteAccount}>
          <p className="muted small">
            Deleting your account disables all your tags and permanently erases your care notes. This cannot be undone.
          </p>
          {commerceEnabled && <p className="muted small">
            If you subscribed in the mobile app, cancel through Google Play or the App Store first.
            Account deletion does not stop store billing.
          </p>}
          <label className="field">
            Current password
            <input
              className="input"
              type="password"
              value={deletePassword}
              onChange={(e) => setDeletePassword(e.target.value)}
              required
              autoComplete="current-password"
            />
          </label>
          <label className="field">
            Type DELETE to confirm
            <input
              className="input"
              value={deleteConfirm}
              onChange={(e) => setDeleteConfirm(e.target.value)}
              required
            />
          </label>
          <button className="btn btn-danger" type="submit" disabled={deleting}>
            {deleting ? 'Deleting...' : 'Permanently delete my account'}
          </button>
        </form>
      </section>
    </div>
  );
}
