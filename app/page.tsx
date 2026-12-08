import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { AdSlot } from '@/components/AdSlot';
import { GetStartedLink } from '@/components/GetStartedLink';

export const metadata: Metadata = {
  title: 'A private way to bring lost things home',
  description:
    'Stick a TagBack QR tag on anything valuable. Finders message you privately, and your phone number and email stay hidden.',
};

const STEPS = [
  {
    title: 'Attach',
    icon: 'tag',
    text: 'Put a tag on your dog collar, your child backpack, a suitcase, or your keys.',
  },
  {
    title: 'Get found',
    icon: 'scan',
    text: 'A stranger scans the QR code with any phone camera. No app download is needed.',
  },
  {
    title: 'Get alerted',
    icon: 'message',
    text: 'You receive the message by email, push notification, and in your dashboard.',
  },
];

const USE_CASES = [
  { title: 'Pets', icon: 'paw', text: 'A simple path back when a curious dog or cat wanders.' },
  { title: 'Backpacks', icon: 'bag', text: 'Help a school bag find its way back after a busy day.' },
  { title: 'Travel bags', icon: 'case', text: 'Make a suitcase returnable without printing your home address.' },
  { title: 'Everyday carry', icon: 'key', text: 'Give keys, bikes, and the things you take everywhere a private link home.' },
];

function LineIcon({ name }: { name: string }) {
  const drawings: Record<string, ReactNode> = {
    tag: <><path d="M5 7.5 12.5 4l7.5 7.5-8.5 8.5L4 12.5z"/><circle cx="8.3" cy="8.3" r="1"/><path d="m10 14 2-2 2 2-2 2z"/></>,
    scan: <><path d="M8 4H5a1 1 0 0 0-1 1v3M16 4h3a1 1 0 0 1 1 1v3M20 16v3a1 1 0 0 1-1 1h-3M4 16v3a1 1 0 0 0 1 1h3M7 12h10"/><path d="M9 9v6m6-6v6"/></>,
    message: <><path d="M5 5.5h14v11H10l-5 3z"/><path d="M8 9.5h8M8 13h5"/></>,
    paw: <><ellipse cx="12" cy="15.5" rx="5" ry="4"/><ellipse cx="6.5" cy="9" rx="1.7" ry="2.2"/><ellipse cx="10.2" cy="6.8" rx="1.6" ry="2"/><ellipse cx="14.3" cy="6.8" rx="1.6" ry="2"/><ellipse cx="17.7" cy="9" rx="1.7" ry="2.2"/></>,
    bag: <><path d="M5 8h14l1 12H4z"/><path d="M9 8V6a3 3 0 0 1 6 0v2m-3 4v3"/></>,
    case: <><rect x="4" y="8" width="16" height="11" rx="2"/><path d="M9 8V6a3 3 0 0 1 6 0v2M4 12h16M9 12v2m6-2v2"/></>,
    key: <><circle cx="8" cy="14" r="4"/><path d="m11 11 8-7m-2 2 2 2m-5 1 2 2"/></>,
  };
  return <svg className="feature-icon" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round">{drawings[name] ?? drawings.tag}</svg>;
}

const FAQ = [
  {
    q: 'Do finders need to download an app?',
    a: 'No. Any phone camera can scan the QR code. The finder page opens in the browser and works on any phone.',
  },
  {
    q: 'Is my phone number visible?',
    a: 'No. Finders send you a message through TagBack. Your email address and phone number are never shown on the finder page.',
  },
  {
    q: 'Can I use TagBack for my child?',
    a: 'Yes. An adult creates the account, then attaches the tag to the child item, such as a backpack or jacket.',
  },
  {
    q: 'Is TagBack an emergency service?',
    a: 'No. In an emergency, call your local emergency number first. TagBack helps people reach you after something is lost.',
  },
  {
    q: 'Can I cancel Premium at any time?',
    a: 'Yes. Cancel from the billing page on the website, or in Google Play or the App Store if you subscribed in the app.',
  },
];

export default function HomePage() {
  return (
    <>
      <section className="hero hero-visual">
        <Image className="hero-image" src="/tagback-hero-illustration.png" alt="A woman reunited with her dog in a park, with a phone, travel bag and QR tag" width={1536} height={1024} priority />
        <div className="hero-copy">
        <p className="eyebrow"><span className="eyebrow-dot"/> A little peace of mind, wherever life goes</p>
        <h1>Lost something? Make it easy to find its way back.</h1>
        <p className="lead">
          Give the things you care about a private way home. Add a digital QR tag to a pet, bag,
          backpack or keys. A finder scans it with their camera and sends you a message without seeing
          your phone number or email.
        </p>
        <div className="hero-actions">
          <GetStartedLink />
          <Link className="btn btn-secondary" href="/demo">See how recovery works</Link>
        </div>
        <p className="muted small">Start free with 1 active tag. No app or account is needed for the finder.</p>
        </div>
        <div className="finder-preview" aria-label="Preview of a private TagBack finder page">
          <div className="finder-preview-top"><span className="preview-brand"><Image src="/tagback.svg" width={23} height={23} alt=""/> TagBack</span><span className="preview-secure"><span/>Private page</span></div>
          <div className="preview-tag"><LineIcon name="paw"/><div><strong>Buddy</strong><span>Family pet · QR tag</span></div><span className="preview-online"/></div>
          <div className="preview-message"><span>FINDER MESSAGE</span><p>“I found Buddy near the park entrance. He’s safe with me.”</p></div>
          <div className="preview-reply"><LineIcon name="message"/> Your contact details stay private.</div>
        </div>
      </section>

      <section className="section">
        <p className="eyebrow">A simpler way to reconnect</p>
        <h2>From scan to safe return in three steps</h2>
        <div className="grid-3 steps">
          {STEPS.map((step, index) => (
            <div className="card step-card" key={step.title}>
              <span className="step-number">0{index + 1}</span>
              <span className="feature-icon-tile"><LineIcon name={step.icon}/></span>
              <strong>{step.title}</strong>
              <span className="muted">{step.text}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="section">
        <p className="eyebrow">For everyday peace of mind</p>
        <h2>One account for the things and people you look after</h2>
        <div className="grid-3">
          {USE_CASES.map((item) => (
            <div className="card use-case-card" key={item.title}>
              <span className="feature-icon-tile"><LineIcon name={item.icon}/></span>
              <strong>{item.title}</strong>
              <span className="muted">{item.text}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="section reassurance">
        <div className="card card-featured">
          <p className="eyebrow">Designed around privacy</p>
          <h2>A helpful finder never needs your personal details.</h2>
          <p className="muted">TagBack routes the conversation through a private message page. You decide what to share and when.</p>
          <Link href="/privacy">Explore how privacy works</Link>
        </div>
      </section>

      <section className="section">
        <p className="eyebrow">Start small. Add more when you need them.</p>
        <h2>Try one tag free, then choose what fits</h2>
        <div className="grid-3">
          <div className="card">
            <strong>Free</strong>
            <span className="price">$0</span>
            <span className="muted">One active digital tag to get started</span>
          </div>
          <div className="card card-featured">
            <strong>Premium</strong>
            <span className="price">$4.99/mo</span>
            <span className="muted">More active tags, a quieter experience, and faster alerts</span>
          </div>
          
        </div>
        <p>
          <Link href="/pricing">See full pricing</Link>
        </p>
      </section>

      <section className="section closing-cta">
        <h2>Give the things you love a way back.</h2>
        <p className="lead">Create your first digital tag in minutes. A finder can scan it with any phone camera.</p>
        <GetStartedLink />
      </section>

      <section className="section faq">
        <h2>Frequently asked questions</h2>
        {FAQ.map((item) => (
          <details key={item.q}>
            <summary>{item.q}</summary>
            <p>{item.a}</p>
          </details>
        ))}
      </section>

      <AdSlot />
    </>
  );
}
