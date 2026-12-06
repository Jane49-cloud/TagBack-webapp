'use client';

import { ManageBillingButton, PremiumButtons } from '@/components/Purchase';
import type { Me } from '@/lib/types';
import { formatDate, planLabel } from '@/lib/utils';

interface Props {
  me: Me;
  onError: (message: string) => void;
}

export function BillingPanel({ me, onError }: Props) {
  const isPremium = me.plan === 'premium';

  return (
    <div className="card">
      <h2>Your plan</h2>
      <p>
        <strong>{planLabel(me.plan)}</strong>
        {isPremium && me.plan_expires_at && (
          <span className="muted"> · renews or expires {formatDate(me.plan_expires_at)}</span>
        )}
      </p>

      {isPremium ? (
        <>
          <p className="muted small">Unlimited active tags and no ads.</p>
          {me.has_billing ? (
            <ManageBillingButton onError={onError} />
          ) : (
            <p className="muted small">
              Subscribed through the Android or iOS app? Manage it in Google Play or the App Store.
            </p>
          )}
        </>
      ) : (
        <>
          <p className="muted small">
            Free includes 1 active tag with ads. Premium adds unlimited tags, no ads, and instant
            alerts.
          </p>
          <PremiumButtons loggedIn onError={onError} />
        </>
      )}
    </div>
  );
}
