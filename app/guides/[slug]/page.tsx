import type { Metadata } from 'next';
import Link from 'next/link';
import { GetStartedLink } from '@/components/GetStartedLink';
import { notFound } from 'next/navigation';
import { AdSlot } from '@/components/AdSlot';
import { GUIDES, getGuide } from '@/lib/guides';

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return GUIDES.map((guide) => ({ slug: guide.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const guide = getGuide(slug);
  if (!guide) return { title: 'Guide not found' };

  return {
    title: guide.title,
    description: guide.description,
    alternates: { canonical: `/guides/${guide.slug}` },
    openGraph: { title: guide.title, description: guide.description, type: 'article' },
  };
}

export default async function GuidePage({ params }: Props) {
  const { slug } = await params;
  const guide = getGuide(slug);
  if (!guide) notFound();

  return (
    <article className="prose" style={{ maxWidth: 760, margin: '0 auto' }}>
      <p className="small">
        <Link href="/guides">Guides</Link> / {guide.title}
      </p>
      <h1>{guide.title}</h1>
      <p className="lead">{guide.intro}</p>

      {guide.sections.map((section) => (
        <section key={section.heading}>
          <h2>{section.heading}</h2>
          {section.paragraphs.map((p, i) => (
            <p key={i}>{p}</p>
          ))}
        </section>
      ))}

      <div className="card" style={{ marginTop: 24 }}>
        <strong>Ready to protect your belongings?</strong>
        <span className="muted">Start with one free tag. Keep your contact details private.</span>
        <GetStartedLink className="btn" />
      </div>

      <AdSlot />
    </article>
  );
}
