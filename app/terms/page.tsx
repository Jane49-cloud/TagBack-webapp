import type { Metadata } from 'next';
import { CONTACT_EMAIL } from '@/lib/config';

export const metadata: Metadata = {
  title: 'Terms of Service',
  description: 'The rules for using TagBack QR tags, subscriptions, and the website.',
};

export default function TermsPage() {
  return (
    <article className="prose" style={{ maxWidth: 760, margin: '0 auto' }}>
      <h1>Terms of Service</h1>
      <p className="muted">Last updated: set this date when you publish.</p>

      <h2>1. Agreement</h2>
      <p>
        These terms govern your use of the TagBack website, mobile app, and QR tags. By creating an
        account or using TagBack, you agree to these terms.
      </p>

      <h2>2. Accounts</h2>
      <p>
        You must be 18 or older, or have a parent or legal guardian create the account. You must provide
        accurate information and keep your password secret. You are responsible for activity under your
        account.
      </p>

      <h2>3. What TagBack provides</h2>
      <p>
        TagBack provides QR tags that link to a finder page, a private messaging channel between finders
        and owners, alerts, and optional subscriptions. TagBack is a communication tool. We do not
        guarantee that a lost item will be found or returned.
      </p>

      <h2>4. Not an emergency service</h2>
      <p>
        TagBack is not an emergency service and does not replace medical ID products, professional care,
        or emergency response. In an emergency, call your local emergency number first.
      </p>

      <h2>5. Digital tags</h2>
      <p>Create and download a QR code for your belongings. You can print it yourself.</p>

      <h2>6. Subscriptions and billing</h2>
      <p>
        Premium subscriptions renew automatically at the price shown at checkout until you cancel. You can
        cancel at any time from the billing page on the website, or in Google Play or the App Store if you
        subscribed in the app. Cancellation takes effect at the end of the current billing period. We do
        not refund partial periods, except where required by law.
      </p>

      <h2>7. Finders</h2>
      <p>
        Finders are not TagBack customers. Finders may send one message per tag within a set time limit,
        and we may remove messages that are abusive, unlawful, or spam.
      </p>

      <h2>8. Acceptable use</h2>
      <p>You agree not to:</p>
      <ul>
        <li>Use TagBack to harass, stalk, threaten, or track another person without their consent.</li>
        <li>Attach tags to other people&apos;s property without permission.</li>
        <li>Use finder messages to sell products or send unsolicited marketing.</li>
        <li>Attempt to access other accounts, scrape finder pages, or disrupt the service.</li>
        <li>Store unlawful content in care notes or tag names.</li>
      </ul>

      <h2>9. Advertising</h2>
      <p>
        Free accounts may see advertising. Finder pages never show advertising. Premium removes advertising
        from the website and the app.
      </p>

      <h2>10. Intellectual property</h2>
      <p>
        TagBack, its logo, software, and content are owned by TagBack or its licensors. You keep ownership
        of the information you provide, and you give us a limited license to store and display it to
        operate the service.
      </p>

      <h2>11. Termination</h2>
      <p>
        You can close your account at any time. We may suspend or terminate accounts that violate these
        terms. When an account is closed, its tags are disabled.
      </p>

      <h2>12. Disclaimers and limitation of liability</h2>
      <p>
        TagBack is provided as is, without warranties of any kind, to the extent permitted by law. To the
        maximum extent permitted by law, TagBack is not liable for lost, stolen, or damaged items, for
        delays in delivery, or for indirect or consequential damages. Our total liability is limited to the
        amount you paid TagBack in the 12 months before the claim.
      </p>

      <h2>13. Governing law</h2>
      <p>
        These terms are governed by the laws of [your jurisdiction]. Disputes will be handled in the courts
        of [your city and country], unless local consumer law gives you the right to another forum.
      </p>

      <h2>14. Changes</h2>
      <p>
        We may update these terms. Material changes will be announced in the app or by email before they take
        effect.
      </p>

      <h2>15. Contact</h2>
      <p>
        Questions about these terms: <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>.
      </p>
    </article>
  );
}
