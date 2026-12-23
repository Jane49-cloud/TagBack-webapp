'use client';

import { useState } from 'react';
import { AdSlot } from '@/components/AdSlot';
import { PremiumButtons } from '@/components/Purchase';
import { useMe } from '@/lib/useMe';

export function PricingPanel() {
  const { me, loading } = useMe();
  const [error, setError] = useState('');
  const loggedIn = Boolean(me);
  const isPremium = me?.plan === 'premium';

  return (
    <>
      <h1>Pricing</h1>
      <p className="lead">Start free. Upgrade when your household grows.</p>

      {error && <div className="banner banner-error">{error}</div>}

      <div className="grid-2">
        <div className="card">
          <h2>Free</h2>
          <span className="price">$0</span>
          <ul className="list">
            <li>1 active digital QR profile</li>
            <li>Finder messages and email alerts</li>
            <li>Encrypted care notes in LOST mode</li>
            <li>Push alerts for tag scans and finder messages</li>
            <li>Shows ads</li>
          </ul>
        </div>
        <div className="card card-featured">
          <h2>Premium</h2>
          <span className="price">$4.99/mo or $39/yr</span>
          <ul className="list">
            <li>Everything in Free</li>
            <li>Unlimited digital profiles</li>
            <li>No ads on web or app</li>
          </ul>
        </div>
      </div>

      <h2>Premium subscription</h2>
      {!loading &&
        (isPremium ? (
          <div className="banner banner-success">You are on Premium. Thank you for supporting Homuway.</div>
        ) : (
          <PremiumButtons loggedIn={loggedIn} onError={setError} nextPath="/pricing" />
        ))}

      <AdSlot show={!isPremium} />
    </>
  );
}
