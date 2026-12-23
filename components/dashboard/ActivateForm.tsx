'use client';

import { FormEvent, useState } from 'react';
import { api, getErrorMessage } from '@/lib/api';
import { TAG_KINDS, type TagKind } from '@/lib/types';

interface Props {
  plan: 'free' | 'premium';
  onActivated: () => Promise<void>;
}

export function ActivateForm({ plan, onActivated }: Props) {
  const [kind, setKind] = useState<TagKind>('pet');
  const [label, setLabel] = useState('');
  const [notes, setNotes] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setBusy(true);
    setError('');
    setSuccess('');
    try {
      await api('/tags/claim', {
        method: 'POST',
        body: {
          kind,
          label: label.trim(),
          medicalNotes: notes.trim() || undefined,
        },
      });
      setSuccess('Your digital tag is ready in Your tags.');
      setLabel('');
      setNotes('');
      await onActivated();
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setBusy(false);
    }
  }

  return (
    <form className="card stack" onSubmit={submit}>
      <p className="muted small">
        {plan === 'free'
          ? 'One active tag is included. You can edit its details at any time.'
          : 'Premium: unlimited active tags.'}
      </p>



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
        <input
          className="input"
          value={label}
          onChange={(e) => setLabel(e.target.value)}
          placeholder="Example: Max the golden retriever"
          required
          maxLength={60}
        />
      </label>

      <label className="field">
        Care or medical notes (optional)
        <textarea
          className="input"
          rows={3}
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          placeholder="Allergies, medication, care instructions"
          maxLength={1000}
        />
        <span className="muted small">Stored encrypted. Shown to finders only in LOST mode.</span>
      </label>

      {error && <p className="error">{error}</p>}
      {success && <p className="success-text">{success}</p>}

      <button className="btn" type="submit" disabled={busy}>
        {busy ? 'Setting up...' : 'Create digital tag'}
      </button>
    </form>
  );
}
