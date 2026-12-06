'use client';

import Link from 'next/link';
import { FormEvent, useState } from 'react';
import { api, getErrorMessage } from '@/lib/api';

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState('');
  const [busy, setBusy] = useState(false);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState('');

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setBusy(true);
    setError('');
    try {
      await api('/auth/forgot-password', { method: 'POST', body: { email: email.trim() } });
      setSent(true);
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setBusy(false);
    }
  }

  return (
    <div style={{ maxWidth: 400, margin: '0 auto' }}>
      <h1>Reset your password</h1>

      {sent ? (
        <div className="banner banner-success">
          If an account exists for that email, a reset link has been sent. The link expires in one
          hour.
        </div>
      ) : (
        <form className="stack" onSubmit={submit}>
          <p className="muted">Enter the email address on your account and we will send a reset link.</p>
          <label className="field">
            Email
            <input
              className="input"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              autoComplete="email"
            />
          </label>
          {error && <p className="error">{error}</p>}
          <button className="btn" type="submit" disabled={busy}>
            {busy ? 'Sending...' : 'Send reset link'}
          </button>
        </form>
      )}

      <p>
        <Link href="/login">Back to log in</Link>
      </p>
    </div>
  );
}
