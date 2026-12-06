import Link from 'next/link';
import { CONTACT_EMAIL } from '@/lib/config';

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="footer-links">
        <Link href="/guides">Guides</Link>
        <Link href="/pricing">Pricing</Link>
        <Link href="/privacy">Privacy Policy</Link>
        <Link href="/terms">Terms of Service</Link>
        <a href={`mailto:${CONTACT_EMAIL}`}>Contact</a>
      </div>
      <p className="muted small">
        © {new Date().getFullYear()} TagBack. TagBack is a communication tool and is not an emergency
        service.
      </p>
    </footer>
  );
}
