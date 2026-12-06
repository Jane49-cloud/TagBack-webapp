'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useCallback, useEffect, useState } from 'react';
import { api } from '@/lib/api';
import { useMe } from '@/lib/useMe';
import type { FinderMessage } from '@/lib/types';

export function SiteHeader() {
  const { me, loading } = useMe();
  const [menuOpen, setMenuOpen] = useState(false);
  const [messagesOpen, setMessagesOpen] = useState(false);
  const [messages, setMessages] = useState<FinderMessage[]>([]);
  const [messagesLoading, setMessagesLoading] = useState(false);
  const [messageError, setMessageError] = useState('');
  const unreadCount = messages.filter((message) => !message.read_at).length;

  const loadMessages = useCallback(async () => {
    if (!me) return;
    setMessagesLoading(true);
    setMessageError('');
    try {
      setMessages(await api<FinderMessage[]>('/tags/messages'));
    } catch {
      setMessageError('Messages could not be loaded. Try again.');
    } finally {
      setMessagesLoading(false);
    }
  }, [me]);

  useEffect(() => {
    if (me) void loadMessages();
    else setMessages([]);
  }, [me, loadMessages]);

  async function markMessageRead(id: number) {
    try {
      await api(`/tags/messages/${id}/read`, { method: 'PATCH' });
      setMessages((current) => current.map((message) => message.id === id
        ? { ...message, read_at: new Date().toISOString() }
        : message));
    } catch {
      setMessageError('Could not update this message. Please try again.');
    }
  }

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
        {!loading && me && <button className="message-trigger" type="button" aria-label={`Open messages${unreadCount ? `, ${unreadCount} unread` : ''}`} aria-expanded={messagesOpen} onClick={() => { setMessagesOpen(true); void loadMessages(); }}>
          <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M4 5.5h16v13H4z"/><path d="m4.5 7 7.5 6 7.5-6"/></svg>
          <span>Messages</span>{unreadCount > 0 && <span className="message-count" aria-hidden="true">{unreadCount > 99 ? '99+' : unreadCount}</span>}
        </button>}
        <button
          className="nav-toggle"
          type="button"
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={menuOpen}
          aria-controls="primary-navigation"
          onClick={() => setMenuOpen((open) => !open)}
        >
          <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            {menuOpen ? <path d="m18 6-12 12M6 6l12 12" /> : <><path d="M4 7h16M4 12h16M4 17h16" /><circle cx="19" cy="7" r="1" fill="currentColor" stroke="none" /></>}
          </svg>
        </button>
        <nav id="primary-navigation" aria-label="Main navigation" className={`nav-links${menuOpen ? ' nav-links-open' : ''}`}>
          <div className="drawer-heading"><span>Explore TagBack</span><button type="button" aria-label="Close navigation menu" onClick={() => setMenuOpen(false)}>×</button></div>
          <Link href="/guides" onClick={() => setMenuOpen(false)}><span className="drawer-icon">✳</span>Guides</Link>
          <Link href="/pricing" onClick={() => setMenuOpen(false)}><span className="drawer-icon">◇</span>Pricing</Link>
          {!loading && me && <>
            <Link href="/dashboard" onClick={() => setMenuOpen(false)}><span className="drawer-icon">⌂</span>My tags</Link>
            <Link href="/dashboard#messages" onClick={() => setMenuOpen(false)}><span className="drawer-icon">✉</span>Messages</Link>
            <Link href="/account" onClick={() => setMenuOpen(false)}><span className="drawer-icon">○</span>Account</Link>
            <button type="button" className="link-button nav-logout" onClick={logout}><span className="drawer-icon">↗</span>Log out</button>
          </>}
          {!loading && !me && <Link className="btn btn-small nav-login" href="/login" onClick={() => setMenuOpen(false)}>Log in <span aria-hidden="true">→</span></Link>}
        </nav>
      </div>
      {menuOpen && <button type="button" className="nav-scrim" aria-label="Close navigation menu" onClick={() => setMenuOpen(false)} />}
      {messagesOpen && <>
        <button type="button" className="message-scrim" aria-label="Close messages" onClick={() => setMessagesOpen(false)} />
        <aside className="message-drawer" role="dialog" aria-modal="true" aria-labelledby="message-drawer-title">
          <div className="message-drawer-head"><div><p className="eyebrow">TAGBACK INBOX</p><h2 id="message-drawer-title">Messages {unreadCount > 0 && <span className="message-count-inline">{unreadCount} new</span>}</h2></div><button type="button" aria-label="Close messages" onClick={() => setMessagesOpen(false)}>×</button></div>
          {messageError && <p className="message-error" role="alert">{messageError}</p>}
          {messagesLoading && messages.length === 0 ? <div className="message-loading" role="status">Loading your messages…</div>
            : messages.length === 0 ? <div className="message-empty"><span className="message-empty-icon">✉</span><strong>Your inbox is clear</strong><p>Messages from people who find your tagged items will appear here.</p></div>
            : <div className="message-list">{messages.map((message) => <article key={message.id} className={`message-item${message.read_at ? '' : ' message-item-unread'}`}>
              <div className="message-meta"><strong>{message.label || message.code}</strong><time dateTime={message.created_at}>{new Date(message.created_at).toLocaleString()}</time></div>
              <p>{message.body}</p>
              {message.finder_contact ? message.finder_contact.includes('@') ? <a href={`mailto:${message.finder_contact}`}>Reply to finder <span aria-hidden="true">↗</span></a> : <span className="message-contact">Finder contact · {message.finder_contact}</span> : <span className="message-contact">No return contact provided</span>}
              {!message.read_at && <button className="message-read" type="button" onClick={() => void markMessageRead(message.id)}>Mark as read</button>}
            </article>)}</div>}
          <Link className="message-all" href="/dashboard#messages" onClick={() => setMessagesOpen(false)}>View all in dashboard <span aria-hidden="true">→</span></Link>
        </aside>
      </>}
    </header>
  );
}
