'use client';

import { demoOnly } from '@/lib/config';
import { LoadingState } from '@/components/LoadingState';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import { FormEvent, useEffect, useState } from 'react';
import { ApiError, api, getErrorMessage } from '@/lib/api';
import type { PublicTag } from '@/lib/types';

type LoadState = 'loading' | 'ready' | 'missing' | 'offline';

export default function FinderPage() {
  const { code } = useParams<{ code: string }>();
  const safeCode = encodeURIComponent(code);

  const [loadState, setLoadState] = useState<LoadState>('loading');
  const [info, setInfo] = useState<PublicTag | null>(null);
  const [message, setMessage] = useState('');
  const [contact, setContact] = useState('');
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (demoOnly) return;
    let active = true;
    api<PublicTag>(`/public/tags/${safeCode}`, { anonymous: true })
      .then((data) => {
        if (!active) return;
        setInfo(data);
        setLoadState('ready');
      })
      .catch(err => {
        if (active) setLoadState(err instanceof ApiError && err.status === 404 ? 'missing' : 'offline');
      });
    return () => {
      active = false;
    };
  }, [safeCode]);

  async function send(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSending(true);
    setError('');
    try {
      await api(`/public/tags/${safeCode}/messages`, {
        method: 'POST',
        anonymous: true,
        body: {
          body: message.trim(),
          finderContact: contact.trim() || undefined,
        },
      });
      setSent(true);
    } catch (err) {
      if (err instanceof ApiError && err.status === 404) {
        setError('This tag is no longer active.');
      } else {
        setError(getErrorMessage(err));
      }
    } finally {
      setSending(false);
    }
  }

  if (demoOnly) return <section className="finder"><h1>This is the demo site</h1>
    <p>Real tags require a connected account. You can try a sample recovery here.</p>
    <Link href="/demo" className="btn">Try the demo</Link></section>;

  if (loadState === 'loading') {
    return <LoadingState label="Loading…" />;
  }

  if (loadState === 'offline') {
    return <div className="center-page"><h1>We couldn’t reach this tag</h1>
      <p>Check your connection and try again.</p>
      <button className="btn" onClick={() => window.location.reload()}>Try again</button></div>;
  }

  if (loadState === 'missing' || !info) {
    return (
      <div className="center-page">
        <h1>This tag is not active</h1>
        <p className="muted">
          The code may be wrong, or the owner has not activated it yet.
        </p>
        <Link href="/">What is Homuway?</Link>
      </div>
    );
  }

  return (
    <div className="finder">
      {info.isLost && (
        <div className="banner-lost">
          <strong>This item is marked LOST.</strong>
          <span>Please help return it. Thank you.</span>
        </div>
      )}

      <h1>{info.label ?? 'Found item'}</h1>
      <p className="muted">
        {info.kind ?? 'item'}
        {info.ownerFirstName ? ` · Owner: ${info.ownerFirstName}` : ''}
      </p>

      {info.isLost && info.medicalNotes && (
        <div className="card">
          <strong>Care and medical information</strong>
          <p className="message-body">{info.medicalNotes}</p>
        </div>
      )}

      {sent ? (
        <div className="banner banner-success">
          <strong>Thank you!</strong> Your message is in the owner’s inbox.
        </div>
      ) : (
        <form className="card stack" onSubmit={send}>
          <strong>Let the owner know where you found it</strong>
          <label className="field">Message<textarea
            className="input"
            rows={4}
            required
            minLength={2}
            maxLength={500}
            placeholder="Where did you find it? Is it safe?"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
          />
          </label>
          <label className="field">Your phone or email (optional)<input
            className="input"
            maxLength={120}
            placeholder="Shared with the owner"
            value={contact}
            onChange={(e) => setContact(e.target.value)}
          />
          </label>
          {error && <p className="error">{error}</p>}
          <button className="btn" type="submit" disabled={sending || message.trim().length < 2}>
            {sending ? 'Sending...' : 'Send message'}
          </button>
        </form>
      )}

      <p className="muted small">
        Your details are only visible to the owner. The owner&apos;s email and phone number are never
        shown here.
      </p>
      <p className="small">
        Want a tag like this? <Link href="/">Get your own Homuway</Link>
      </p>
    </div>
  );
}
