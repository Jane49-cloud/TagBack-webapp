'use client';

import { useState } from 'react';
import { QrDownload } from '@/components/QrDownload';
import { api, getErrorMessage } from '@/lib/api';
import { SITE_URL } from '@/lib/config';
import { TAG_KINDS, type Tag, type TagKind } from '@/lib/types';

const STATUS_LABEL: Record<Tag['status'], string> = {
  inventory: 'In stock',
  assigned: 'Ready to activate',
  active: 'Active',
  lost: 'LOST',
  disabled: 'Disabled',
};

interface Props {
  tag: Tag;
  onChanged: () => Promise<void>;
  onError: (message: string) => void;
}

export function TagCard({ tag, onChanged, onError }: Props) {
  const [editing, setEditing] = useState(false);
  const [busy, setBusy] = useState(false);
  const [kind, setKind] = useState<TagKind>(tag.kind ?? 'pet');
  const [label, setLabel] = useState(tag.label ?? '');
  const [notes, setNotes] = useState(tag.medicalNotes ?? '');

  const finderUrl = `${SITE_URL}/t/${tag.code}`;
  const isLive = tag.status === 'active' || tag.status === 'lost';
  const isLost = tag.status === 'lost';

  async function run(action: () => Promise<unknown>) {
    setBusy(true);
    try {
      await action();
      await onChanged();
    } catch (err) {
      onError(getErrorMessage(err));
    } finally {
      setBusy(false);
    }
  }

  function saveDetails() {
    if (!label.trim()) {
      onError('Please enter a name for this tag.');
      return;
    }
    void run(async () => {
      await api(`/tags/${tag.id}`, {
        method: 'PATCH',
        body: { kind, label: label.trim(), medicalNotes: notes.trim() || null },
      });
      setEditing(false);
    });
  }

  function toggleLost() {
    const markingLost = !isLost;
    const message = markingLost
      ? 'Turn on LOST mode? Finders will see a LOST banner and the care notes you saved.'
      : 'Mark this tag as found? The LOST banner and care notes will be hidden.';
    if (!window.confirm(message)) return;
    void run(() =>
      api(`/tags/${tag.id}/status`, {
        method: 'PATCH',
        body: { status: markingLost ? 'lost' : 'active' },
      }),
    );
  }

  if (tag.status === 'disabled') {
    return (
      <div className="card">
        <div className="row-between">
          <strong>Disabled tag</strong>
          <span className="badge badge-disabled">{STATUS_LABEL.disabled}</span>
        </div>
        <p className="muted small">
          Code {tag.code} is no longer active. Contact support if you think this is a mistake.
        </p>
      </div>
    );
  }

  return (
    <div className={`card tag-card ${isLost ? 'card-lost' : ''}`}>
      <div className="row-between">
        <strong className="tag-title">{tag.label ?? 'Not named yet'}</strong>
        <span className={`badge badge-${tag.status}`}>{STATUS_LABEL[tag.status]}</span>
      </div>

      <span className="muted small">
        {tag.kind ?? 'uncategorized'} · Code {tag.code}
        {tag.unread_count > 0 ? ` · ${tag.unread_count} new message(s)` : ''}
      </span>

      {tag.status === 'assigned' && (
        <p className="muted">
          This older tag is inactive. Create a digital tag from your dashboard.
        </p>
      )}

      {isLive && (
        <div className="tag-live">
          <QrDownload url={finderUrl} fileName={`homuway-${tag.code}.png`} />
          <div className="stack-tight">
            <span className="small">
              Finder link:{' '}
              <a href={finderUrl} target="_blank" rel="noopener noreferrer">
                {finderUrl}
              </a>
            </span>
            <div className="row">
              <button
                className={`btn ${isLost ? 'btn-secondary' : 'btn-danger'}`}
                disabled={busy}
                onClick={toggleLost}
              >
                {isLost ? 'Mark as recovered' : 'Mark as LOST'}
              </button>
              <button className="btn btn-secondary" onClick={() => setEditing(!editing)}>
                {editing ? 'Close editor' : 'Edit details'}
              </button>
            </div>
          </div>
        </div>
      )}

      {editing && (
        <div className="stack">
          <label className="field">
            Category
            <select className="input" value={kind} onChange={(e) => setKind(e.target.value as TagKind)}>
              {TAG_KINDS.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>
          </label>

          <label className="field">
            Name
            <input className="input" value={label} onChange={(e) => setLabel(e.target.value)} maxLength={60} />
          </label>

          <label className="field">
            Care or medical notes
            <textarea
              className="input"
              rows={3}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              maxLength={1000}
            />
            <span className="muted small">Shown to finders only while LOST mode is on.</span>
          </label>

          <button className="btn" disabled={busy} onClick={saveDetails}>
            {busy ? 'Saving...' : 'Save changes'}
          </button>
        </div>
      )}
    </div>
  );
}
