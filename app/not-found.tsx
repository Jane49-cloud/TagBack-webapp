import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="center-page">
      <h1>Page not found</h1>
      <p className="muted">The page you are looking for does not exist or has moved.</p>
      <Link className="btn" href="/">
        Back to home
      </Link>
    </div>
  );
}
