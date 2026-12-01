// Fallback 404 for requests that never reach [locale] (e.g. paths the
// middleware skips, like /some-file.php). The root layout renders no
// <html>/<body>, so this page must provide them itself.
import './globals.css';

export default function RootNotFound() {
  return (
    <html lang="en">
      <body className="antialiased min-h-screen flex items-center justify-center bg-white text-slate-900 px-4">
        <div className="max-w-md text-center">
          <p className="text-6xl font-bold tracking-tight text-blue-600">404</p>
          <h1 className="mt-4 text-2xl font-bold">Page not found</h1>
          <p className="mt-3 text-slate-500">
            The page you&apos;re looking for doesn&apos;t exist or has been moved.
          </p>
          <a
            href="/en"
            className="mt-8 inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-semibold px-6 py-3 rounded-xl transition-colors"
          >
            ← Back to homepage
          </a>
        </div>
      </body>
    </html>
  );
}
