import type { Metadata } from 'next';
import { CONTACT_EMAIL } from '@/lib/config';

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description: 'How TagBack collects, uses, encrypts, and protects your personal information.',
};

export default function PrivacyPage() {
  return (
    <article className="prose" style={{ maxWidth: 760, margin: '0 auto' }}>
      <h1>Privacy Policy</h1>
      <p className="muted">Last updated: set this date when you publish.</p>

      <h2>1. Who we are</h2>
      <p>
        TagBack provides QR tags and a messaging service that lets people who find your belongings
        contact you privately. You can contact us at <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>.
      </p>

      <h2>2. Information we collect</h2>
      <ul>
        <li>Account details: email address, first name (optional), and a password stored only as a bcrypt hash.</li>
        <li>Tag details you enter: tag name, category, and optional care or medical notes.</li>
        <li>Finder messages: the text a finder writes, and the optional phone number or email they choose to leave.</li>
        <li>Scan records: the time a tag was scanned and the browser or device type, used for security and analytics.</li>
        <li>Subscription and payment status. Card data is handled by Stripe, and we do not store card numbers.</li>
        <li>Device push token: collected only if you allow notifications in the mobile app.</li>
      </ul>

      <h2>3. How we use your information</h2>
      <p>
        We use your information to run TagBack, notify you about finder messages, 
        process subscriptions and refunds, prevent fraud and abuse, comply with legal obligations, and
        improve the service. We do not sell personal information.
      </p>

      <h2>4. Care and medical notes</h2>
      <p>
        Care and medical notes you save are encrypted at rest using AES-256-GCM. They are shown to finders
        only while you have LOST mode turned on. Notes are not a medical record, and TagBack is not a
        substitute for professional medical care.
      </p>

      <h2>5. What finders can see</h2>
      <p>
        Finders see the tag name, category, your first name, and any care notes while LOST mode is on.
        Finders never see your email address or phone number. Finder pages do not show advertising.
      </p>

      <h2>6. Cookies and advertising</h2>
      <p>
        TagBack uses a secure, httpOnly session cookie to keep you logged in. This cookie is strictly
        necessary for the service. Free users may see ads from Google AdSense or Google AdMob. Google
        may use cookies to show ads, and you can manage ad personalization in your Google account
        settings and through the consent tools shown where required by law.
      </p>

      <h2>7. Service providers</h2>
      <ul>
        <li>Stripe: payment processing for web subscriptions.</li>
        <li>RevenueCat and Google Play or Apple: mobile subscriptions.</li>
        <li>Expo: push notification delivery for the mobile app.</li>
        <li>An email provider: account, password reset, and alert emails.</li>
        <li>Google: advertising, as described above.</li>
      </ul>

      <h2>8. Children</h2>
      <p>
        TagBack accounts must be created by an adult, age 18 or older, or by a parent or legal guardian.
        A tag may be attached to a child item such as a backpack or jacket. We do not knowingly collect
        personal information directly from children under 13. If you believe a child has created an
        account, contact us and we will delete it.
      </p>

      <h2>9. Retention and deletion</h2>
      <p>
        You can delete your account at any time from the Account page or the mobile app. Deleting your
        account disables your tags, erases your care notes, and cancels any website subscription. We
        keep limited order records where the law requires them for tax and accounting.
      </p>

      <h2>10. Your rights</h2>
      <p>
        Depending on where you live, you may have the right to access, correct, delete, or export your
        personal information, and to object to or restrict certain processing. Residents of the EU, UK,
        and California have additional rights under GDPR and CCPA. To exercise your rights, email us at{' '}
        <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>.
      </p>

      <h2>11. Security</h2>
      <p>
        We use HTTPS, hashed passwords, encrypted sensitive fields, rate limiting, and access controls.
        No system is perfectly secure, so please use a strong, unique password.
      </p>

      <h2>12. International transfers</h2>
      <p>
        Our service providers may process information in countries other than your own. Where required,
        we rely on appropriate safeguards such as standard contractual clauses.
      </p>

      <h2>13. Changes to this policy</h2>
      <p>
        We may update this policy. We will post the new version on this page and change the date above.
        Significant changes will be communicated in the app or by email.
      </p>
    </article>
  );
}
