'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useState } from 'react';
import { api } from '@/lib/api';
import { useMe } from '@/lib/useMe';

export function SiteHeader() {
  const { me, loading } = useMe();
  const [menuOpen, setMenuOpen] = useState(false);

  async function logout() {
    await api('/auth/logout', { method: 'POST' }).catch(() => undefined);
    window.location.href = '/';
  }

  return (
    <header className="site-header">
      <div className="nav-shell">
        <Link href="/" className="brand" aria-label="TagBack home" onClick={() => setMenuOpen(false)}>
          <Image src="/tagback.svg" width={38} height={38} alt="" />
          <span>TagBack</span>
        </Link>
        <button
          className="nav-toggle"
          type="button"
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={menuOpen}
          aria-controls="primary-navigation"
          onClick={() => setMenuOpen((open) => !open)}
        >
          <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
            {menuOpen ? <path d="m18 6-12 12M6 6l12 12" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
          </svg>
        </button>
        <nav id="primary-navigation" className={`nav-links${menuOpen ? ' nav-links-open' : ''}`}>
          <Link href="/guides" onClick={() => setMenuOpen(false)}>Guides</Link>
          <Link href="/pricing" onClick={() => setMenuOpen(false)}>Pricing</Link>
          {!loading && me && (
            <>
              <Link href="/dashboard" onClick={() => setMenuOpen(false)}>My tags</Link>
              <Link href="/account" onClick={() => setMenuOpen(false)}>Account</Link>
              <button type="button" className="link-button nav-logout" onClick={logout}>Log out</button>
            </>
          )}
          {!loading && !me && <Link className="btn btn-small nav-login" href="/login" onClick={() => setMenuOpen(false)}>Log in <span aria-hidden="true">→</span></Link>}
        </nav>
      </div>
    </header>
  );
}
