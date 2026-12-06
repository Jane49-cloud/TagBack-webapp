import type { Metadata } from 'next';
import Link from 'next/link';
import { AdSlot } from '@/components/AdSlot';
import { GUIDES } from '@/lib/guides';

export const metadata: Metadata = {
  title: 'Guides for QR Tags',
  description:
    'Practical guides on QR dog tags, memory-care ID tags, and private luggage tags with TagBack.',
};

export default function GuidesIndexPage() {
  return (
    <>
      <h1>Guides</h1>
      <p className="lead">Practical advice on keeping the people and things you love safe.</p>

      <div className="stack" style={{ marginTop: 16 }}>
        {GUIDES.map((guide) => (
          <Link key={guide.slug} href={`/guides/${guide.slug}`} className="card" style={{ textDecoration: 'none', color: 'inherit' }}>
            <strong>{guide.title}</strong>
            <span className="muted">{guide.description}</span>
          </Link>
        ))}
      </div>

      <AdSlot />
    </>
  );
}
