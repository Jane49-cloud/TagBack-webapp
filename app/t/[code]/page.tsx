'use client';

import { LoadingState } from '@/components/LoadingState';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import { FormEvent, useEffect, useState } from 'react';
import { ApiError, api, getErrorMessage } from '@/lib/api';
import type { PublicTag } from '@/lib/types';

type LoadState = 'loading' | 'ready' | 'missing';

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
    let active = true;
    api<PublicTag>(`/public/tags/${safeCode}`, { anonymous: true })
      .then((data) => {
        if (!active) return;
        setInfo(data);
        setLoadState('ready');
      })
      .catch(() => {
        if (active) setLoadState('missing');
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

  if (loadState === 'loading') {
    return <LoadingState label="Loading…" />;
  }

  if (loadState === 'missing' || !info) {
    return (
      <div className="center-page">
        <h1>This tag is not active</h1>
        <p className="muted">
          The code may be wrong, or the owner has not activated it yet.
        </p>
        <Link href="/">What is TagBack?</Link>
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
          <strong>Thank you!</strong> The owner has been notified.
        </div>
      ) : (
        <form className="card stack" onSubmit={send}>
          <strong>Let the owner know where you found it</strong>
          <textarea
            className="input"
            rows={4}
            required
            minLength={2}
            maxLength={500}
            placeholder="Where did you find it? Is it safe?"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
          />
          <input
            className="input"
            maxLength={120}
            placeholder="Your phone or email (optional, shared only with the owner)"
            value={contact}
            onChange={(e) => setContact(e.target.value)}
          />
          {error && <p className="error">{error}</p>}
          <button className="btn" type="submit" disabled={sending}>
            {sending ? 'Sending...' : 'Send message'}
          </button>
        </form>
      )}

      <p className="muted small">
        Your details are only visible to the owner. The owner&apos;s email and phone number are never
        shown here.
      </p>
      <p className="small">
        Want a tag like this? <Link href="/">Get your own TagBack</Link>
      </p>
    </div>
  );
}
