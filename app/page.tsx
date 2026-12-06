import type { Metadata } from 'next';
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
    text: 'Put a tag on your dog collar, your child backpack, a suitcase, or your keys.',
  },
  {
    title: 'Get found',
    text: 'A stranger scans the QR code with any phone camera. No app download is needed.',
  },
  {
    title: 'Get alerted',
    text: 'You receive the message by email, push notification, and in your dashboard.',
  },
];

const USE_CASES = [
  { title: 'Pets', text: 'Dogs and cats that slip out the door or wander off on a walk.' },
  { title: 'Kids', text: 'Backpacks and jackets at camps, theme parks, and school trips.' },
  { title: 'Older family', text: 'Care notes and a quick way for finders to call family.' },
  { title: 'Luggage', text: 'Bags with no home address printed on the tag.' },
  { title: 'Bikes', text: 'A way for finders to return a bike without leaving your number.' },
  { title: 'Keys', text: 'Find a key set and return it quickly, without exposing your address.' },
];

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
        <Image className="hero-image" src="/tagback-hero.png" alt="A dog wearing a TagBack style tag while its owner uses her phone in the park" width={1536} height={1024} priority />
        <div className="hero-copy">
        <p className="eyebrow">A little peace of mind, wherever life goes</p>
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
      </section>

      <section className="section">
        <p className="eyebrow">A simpler way to reconnect</p>
        <h2>From scan to safe return in three steps</h2>
        <div className="grid-3 steps">
          {STEPS.map((step, index) => (
            <div className="card" key={step.title}>
              <span className="step-number">{index + 1}</span>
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
            <div className="card" key={item.title}>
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
        <h2>Privacy first</h2>
        <div className="card">
          <ul className="list">
            <li>Your email and phone number are never shown to finders.</li>
            <li>Care and medical notes are encrypted, and shown only when LOST mode is on.</li>
            <li>Finder pages never show ads.</li>
            <li>You can delete your account and all personal data at any time.</li>
          </ul>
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
