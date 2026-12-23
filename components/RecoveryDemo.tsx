'use client';

import { useEffect, useRef, useState } from 'react';
import { ArrowRight, Backpack, Check, LockKeyhole, MessageCircle, RotateCcw, ScanLine } from 'lucide-react';
import './recovery.css';

const stages = [
  ['Owner', 'Create a digital tag', 'Give your bag a name. In Homuway, you can print its QR code and slip it into a luggage label.'],
  ['Owner', 'Your bag is missing', 'Turn on Lost Mode so the next person who scans the tag knows you’re looking for it.'],
  ['Finder', 'You found a bag', 'You scanned the tag. Tell the owner where to collect the bag. No sign-in needed.'],
  ['Owner', 'A finder wrote to you', 'Imagine you’ve picked up your bag. Mark it as recovered to switch off Lost Mode.'],
  ['Owner', 'Back where it belongs', 'Lost Mode is off. Your tag is ready for the next trip, and your contact details stayed private.'],
];
const actions = ['Create demo tag', 'Mark lost & preview scan', 'Send demo message', 'Mark as recovered', 'Start again'];
const sample = 'I left your bag at the station information desk.';

export function RecoveryDemo() {
  const [step, setStep] = useState(0);
  const heading = useRef<HTMLHeadingElement>(null);
  const previousStep = useRef(step);
  useEffect(() => {
    if (step !== previousStep.current) heading.current?.focus();
    previousStep.current = step;
  }, [step]);
  const [label, setLabel] = useState('Blue backpack');
  const [message, setMessage] = useState(sample);
  const [role, title, detail] = stages[step];
  const Illustration = [Backpack, ScanLine, Backpack, MessageCircle, Check][step];
  const ok = label.trim().length > 0 && (step !== 2 || message.trim().length >= 2);
  function advance() {
    if (!ok) return;
    if (step === 4) {
      setLabel('Blue backpack');
      setMessage(sample);
    }
    setStep((step + 1) % stages.length);
  }
  return <section className="journey" aria-label="Interactive recovery demo">
    <div className="journey-scene">
      <span className="journey-kicker">Interactive demo</span>
      <div className="journey-orbit" aria-hidden="true"><Illustration strokeWidth={1.6}/></div>
      <strong>{label.trim() || 'Your bag'}</strong>
      <span className="journey-status">{['New tag','Active','Lost Mode','Lost Mode','Recovered'][step]}</span>
    </div>
    <form className="journey-copy" onSubmit={e => { e.preventDefault(); advance(); }}>
      <div className="journey-track" aria-hidden="true">{stages.map((stage,i) => <i key={stage[1]} data-on={i <= step}/>)}</div>
      <div>
        <span className="journey-kicker">{role} view · {step + 1} of 5</span>
        <h1 ref={heading} tabIndex={-1}>{title}</h1>
        <p>{detail}</p>
      </div>
      {step === 0 && <label>Item name<input required maxLength={60} value={label} onChange={e => setLabel(e.target.value)}/></label>}
      {step === 2 && <label>Message to the owner<textarea required maxLength={500} rows={3} value={message} onChange={e => setMessage(e.target.value)}/></label>}
      {step === 3 && <blockquote>{message.trim()}</blockquote>}
      <button disabled={!ok} type="submit">{actions[step]}{step === 4 ? <RotateCcw/> : <ArrowRight/>}</button>
      <small><LockKeyhole size={15}/>Simulation only. Nothing is sent or saved.</small>
    </form>
  </section>;
}
