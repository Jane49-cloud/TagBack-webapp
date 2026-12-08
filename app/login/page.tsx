'use client';

import { LoadingState } from '@/components/LoadingState';
import Image from 'next/image';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { FormEvent, Suspense, useState } from 'react';
import { api, getErrorMessage } from '@/lib/api';
import { safeNext } from '@/lib/utils';

function LoginForm() {
  const params = useSearchParams();
  const next = safeNext(params.get('next'));
  const referral = params.get('ref')?.trim() ?? '';

  const [mode, setMode] = useState<'login' | 'register'>(referral ? 'register' : 'login');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError('');

    if (mode === 'register' && password.length < 8) {
      setError('Password must be at least 8 characters.');
      return;
    }

    setBusy(true);
    try {
      if (mode === 'login') {
        await api('/auth/login', {
          method: 'POST',
          body: { email: email.trim(), password },
        });
      } else {
        await api('/auth/register', {
          method: 'POST',
          body: {
            email: email.trim(),
            password,
            name: name.trim() || undefined,
            referralCode: referral || undefined,
          },
        });
      }
      // Full reload so the header picks up the new session cookie
      window.location.href = next;
    } catch (err) {
      setError(getErrorMessage(err));
      setBusy(false);
    }
  }

  return (
    <div className="auth-layout">
      <aside className="auth-aside">
        <Image src="/tagback-hero-illustration.png" alt="A woman and dog reunited in a park" fill sizes="(max-width: 760px) 100vw, 48vw" priority />
        <div className="auth-aside-copy">
          <span className="auth-kicker"><span/>PRIVATE BY DESIGN</span>
          <h2>A simple way to help the things you love find their way back.</h2>
          <p>One free digital tag is ready when you are. Finders scan with their phone camera and send a private message.</p>
        </div>
      </aside>
      <section className="auth-panel">
      <p className="eyebrow">YOUR TAGBACK ACCOUNT</p>
      <h1>{mode === 'login' ? 'Welcome back' : 'Start with one free tag'}</h1>
      <p className="muted auth-intro">
        {mode === 'login'
          ? 'Welcome back. Manage your tags and messages.'
          : 'Free to start. Your first tag is included on the free plan.'}
      </p>

      {referral && mode === 'register' && (
        <div className="banner banner-success">Referral code applied: {referral}</div>
      )}

      <form className="stack auth-form" onSubmit={submit}>
        {mode === 'register' && (
          <label className="field">
            First name
            <input
              className="input"
              value={name}
              onChange={(e) => setName(e.target.value)}
              autoComplete="given-name"
              maxLength={80}
            />
          </label>
        )}

        <label className="field">
          Email
          <input
            className="input"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            autoComplete="email"
            required
          />
        </label>

        <label className="field">
          Password
          <span className="password-control">
            <input
              className="input"
              type={showPassword ? 'text' : 'password'}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              autoComplete={mode === 'login' ? 'current-password' : 'new-password'}
              required
              minLength={mode === 'register' ? 8 : 1}
              maxLength={128}
            />
            <button className="password-toggle" type="button" onClick={() => setShowPassword((shown) => !shown)} aria-label={showPassword ? 'Hide password' : 'Show password'} aria-pressed={showPassword}>
              {showPassword ? <><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 3l18 18M10.6 10.6a2 2 0 0 0 2.8 2.8"/><path d="M9.9 5.2A10.7 10.7 0 0 1 12 5c5 0 8.5 4.5 9.5 7-.4 1-1.3 2.4-2.7 3.6M6.2 6.2C3.9 7.7 2.8 10 2.5 12c.7 1.8 3.9 7 9.5 7 1 0 2-.2 2.8-.5"/></svg><span>Hide</span></> : <><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M2.5 12S6 5 12 5s9.5 7 9.5 7-3.5 7-9.5 7-9.5-7-9.5-7Z"/><circle cx="12" cy="12" r="3"/></svg><span>Show</span></>}
            </button>
          </span>
        </label>

        {error && <p className="error">{error}</p>}

        <button className="btn" type="submit" disabled={busy}>
          {busy ? 'Please wait...' : mode === 'login' ? 'Log in' : 'Create account'}
        </button>
      </form>

      {mode === 'login' && (
        <p className="small">
          <Link href="/forgot-password">Forgot your password?</Link>
        </p>
      )}

      <p>
        <button
          type="button"
          className="link-button"
          onClick={() => {
            setError('');
            setMode(mode === 'login' ? 'register' : 'login');
          }}
        >
          {mode === 'login' ? 'New here? Create an account' : 'Already have an account? Log in'}
        </button>
      </p>

      <p className="muted small">
        By creating an account you agree to our <Link href="/terms">Terms</Link> and{' '}
        <Link href="/privacy">Privacy Policy</Link>. Accounts must be created by an adult.
      </p>
      </section>
    </div>
  );
}

export default function LoginPage() {
  return (
    <Suspense fallback={<LoadingState label="Loading…" />}>
      <LoginForm />
    </Suspense>
  );
}
