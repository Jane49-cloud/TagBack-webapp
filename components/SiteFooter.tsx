import { commerceEnabled } from '@/lib/config';
import Link from 'next/link';
import { CONTACT_EMAIL } from '@/lib/config';

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="footer-links">
        <Link href="/guides">Guides</Link>
        {commerceEnabled ? <Link href="/pricing">Pricing</Link> : <Link href="/demo">Try the demo</Link>}
        <Link href="/privacy">Privacy Policy</Link>
        <Link href="/terms">Terms of Service</Link>
        {CONTACT_EMAIL && <a href={`mailto:${CONTACT_EMAIL}`}>Contact</a>}
      </div>
      <p className="muted small">
        © {new Date().getFullYear()} Homuway. Homuway is a communication tool and is not an emergency
        service.
      </p>
    </footer>
  );
}
