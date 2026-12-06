'use client';

import { useState } from 'react';
import Link from 'next/link';

export default function RecoveryDemo() {
  const [step, setStep] = useState(0);
  const [label, setLabel] = useState('Blue backpack');
  const [message, setMessage] = useState('I found your bag at reception.');
  return <section className="finder">
    <p className="eyebrow">Interactive demo · Sample data</p>
    <h1>{['Create a digital tag', 'Finder view', 'Owner inbox'][step]}</h1>
    <p className="muted">Walk through a recovery on this device. This preview uses memory only and sends no notifications.</p>
    {step === 0 && <form className="card stack" onSubmit={e => { e.preventDefault(); if (label.trim()) setStep(1); }}>
      <label className="field">What are you tagging?<input className="input" value={label} required maxLength={60} onChange={e => setLabel(e.target.value)} /></label>
      <button className="btn">Preview a finder’s scan</button>
    </form>}
    {step === 1 && <form className="card stack" onSubmit={e => { e.preventDefault(); if (message.trim().length >= 2) setStep(2); }}>
      <strong>{label}</strong>
      <label className="field">Message to the owner<textarea className="input" required maxLength={500} value={message} onChange={e => setMessage(e.target.value)} /></label>
      <button className="btn">Send demo message</button>
    </form>}
    {step === 2 && <div className="card"><strong>New message about {label}</strong><p>{message}</p>
      <button className="btn btn-secondary" onClick={() => setStep(0)}>Start again</button></div>}
    <Link href="/">Back to TagBack</Link>
  </section>;
}
