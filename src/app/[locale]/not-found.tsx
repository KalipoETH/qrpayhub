'use client';

// Rendered inside [locale]/layout.tsx (html/body, Navbar, Footer, intl provider)
// whenever notFound() is called under a locale — including the [...rest] catch-all.
import { useTranslations } from 'next-intl';
import { Link } from '@/i18n/navigation';

export default function LocaleNotFound() {
  const t = useTranslations('notFound');

  return (
    <div className="bg-gradient-to-b from-slate-50 to-white py-20 sm:py-28 px-4">
      <div className="max-w-xl mx-auto text-center">
        <p className="text-6xl sm:text-7xl font-bold tracking-tight text-blue-600">404</p>
        <h1 className="mt-4 text-2xl sm:text-3xl font-bold text-slate-900">{t('title')}</h1>
        <p className="mt-4 text-slate-500 leading-relaxed">{t('message')}</p>
        <Link
          href="/"
          className="mt-8 inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-semibold px-6 py-3 rounded-xl transition-colors"
        >
          ← {t('backHome')}
        </Link>
      </div>
    </div>
  );
}
