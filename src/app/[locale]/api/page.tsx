import type { Metadata } from 'next';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import ComingSoon from '@/components/ui/ComingSoon';
import { buildAlternates } from '@/lib/seo';

export async function generateMetadata({
  params,
}: {
  params: { locale: string };
}): Promise<Metadata> {
  const { locale } = params;
  const t = await getTranslations({ locale, namespace: 'apiPage' });
  return {
    title: t('metaTitle'),
    description: t('metaDescription'),
    // Placeholder page — keep it out of the index until the API is live.
    robots: { index: false, follow: true },
    alternates: buildAlternates(locale, '/api'),
  };
}

export default async function ApiPage({
  params,
}: {
  params: { locale: string };
}) {
  const { locale } = params;
  setRequestLocale(locale);

  const t = await getTranslations({ locale, namespace: 'apiPage' });
  const tNav = await getTranslations({ locale, namespace: 'nav' });

  return (
    <ComingSoon
      homeLabel={tNav('home')}
      title={t('title')}
      badge={t('badge')}
      intro={t('intro')}
      body={t('body')}
      cta={{ label: t('cta'), href: '/contact' }}
    />
  );
}
