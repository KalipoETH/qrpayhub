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
  const t = await getTranslations({ locale, namespace: 'pricingPage' });
  return {
    title: t('metaTitle'),
    description: t('metaDescription'),
    // Placeholder page — keep it out of the index until real pricing exists.
    robots: { index: false, follow: true },
    alternates: buildAlternates(locale, '/pricing'),
  };
}

export default async function PricingPage({
  params,
}: {
  params: { locale: string };
}) {
  const { locale } = params;
  setRequestLocale(locale);

  const t = await getTranslations({ locale, namespace: 'pricingPage' });
  const tNav = await getTranslations({ locale, namespace: 'nav' });

  return (
    <ComingSoon
      homeLabel={tNav('home')}
      title={t('title')}
      badge={t('badge')}
      intro={t('intro')}
      body={t('body')}
      cta={{ label: t('cta'), href: '/' }}
    />
  );
}
