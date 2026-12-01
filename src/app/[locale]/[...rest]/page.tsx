import { notFound } from 'next/navigation';

// Catch-all for unknown routes under a locale (e.g. /en/does-not-exist).
// Triggers [locale]/not-found.tsx so the 404 renders inside the locale layout.
export default function CatchAllPage() {
  notFound();
}
