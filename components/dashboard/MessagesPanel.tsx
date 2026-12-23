'use client';

import { useState } from 'react';
import { api, getErrorMessage } from '@/lib/api';
import type { FinderMessage } from '@/lib/types';

interface Props {
  messages: FinderMessage[];
  onChanged: () => Promise<void>;
  onError: (message: string) => void;
}

export function MessagesPanel({ messages, onChanged, onError }: Props) {
  const [busyId, setBusyId] = useState<number | null>(null);

  if (messages.length === 0) {
    return (
      <div className="card">
        <p className="muted">
          No messages yet. When someone scans a tag and writes to you, it appears here.
        </p>
      </div>
    );
  }

  async function markRead(id: number) {
    setBusyId(id);
    try {
      await api(`/tags/messages/${id}/read`, { method: 'PATCH' });
      window.dispatchEvent(new Event('inbox-change'));
      await onChanged();
    } catch (err) {
      onError(getErrorMessage(err));
    } finally {
      setBusyId(null);
    }
  }

  return (
    <div className="stack">
      {messages.map((m) => {
        const unread = !m.read_at;
        const contact = m.finder_contact;
        return (
          <div key={m.id} className={`card ${unread ? 'card-unread' : ''}`}>
            <div className="row-between">
              <strong>{m.label ?? m.code}</strong>
              <span className="muted small">{new Date(m.created_at).toLocaleString()}</span>
            </div>
            <p className="message-body">{m.body}</p>
            {contact ? (
              contact.includes('@') ? (
                <a href={`mailto:${contact}`}>Reply to {contact}</a>
              ) : (
                <span className="small">Finder contact: {contact}</span>
              )
            ) : (
              <span className="muted small">No return contact left.</span>
            )}
            {unread && (
              <div>
                <button
                  className="btn btn-small btn-secondary"
                  disabled={busyId === m.id}
                  onClick={() => void markRead(m.id)}
                >
                  Mark as read
                </button>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
