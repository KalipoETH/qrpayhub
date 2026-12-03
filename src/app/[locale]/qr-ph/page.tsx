import type { Metadata } from 'next';
import Script from 'next/script';
import { setRequestLocale } from 'next-intl/server';
import { Link } from '@/i18n/navigation';
import SubPageGrid from '@/components/ui/SubPageGrid';
import type { SubPage } from '@/components/ui/SubPageGrid';
import { buildAlternates, buildOpenGraph, buildTwitterCard } from '@/lib/seo';
import RelatedStandards from '@/components/ui/RelatedStandards';

const TITLE = 'QR Ph – Philippines National QR Payment Standard | QRPayHub';
const DESCRIPTION =
  'QR Ph is the Philippines\' national QR payment standard by BSP. Free tool to add a fixed amount to your existing static QR Ph (GCash, Maya, banks) — in your browser.';

export async function generateMetadata({ params }: { params: { locale: string } }): Promise<Metadata> {
  const { locale } = params;
  return {
    title: TITLE,
    description: DESCRIPTION,
    keywords: ['qr ph', 'philippines qr payment', 'instapay qr', 'gcash qr', 'maya qr', 'bsp qr code', 'philippine payment'],
    robots: { index: true, follow: true },
    alternates: buildAlternates(locale, '/qr-ph'),
    openGraph: buildOpenGraph(locale, '/qr-ph', TITLE, DESCRIPTION),
    twitter: buildTwitterCard(TITLE, DESCRIPTION),
  };
}

const QUICK_FACTS = [
  { icon: '👥', value: '50M+',      label: 'Active Users' },
  { icon: '🌐', value: 'InstaPay',  label: 'Network' },
  { icon: '⚡', value: 'PHP Instant', label: 'Transfer' },
  { icon: '📅', value: 'BSP 2022',  label: 'Standard' },
];

const SUB_PAGES: SubPage[] = [
  {
    icon: '⚡',
    title: 'QR Ph Amount Converter',
    description: 'Add a fixed amount to the static QR Ph your bank or e-wallet issued',
    href: '/qr-ph/generator',
  },
  {
    icon: '📖',
    title: 'Guide',
    description: "Complete guide to QR Ph: personal and merchant codes, InstaPay network, GCash, Maya and financial inclusion",
    href: '/qr-ph/guide',
  },
  {
    icon: '❓',
    title: 'FAQ',
    description: '25 questions about QR Ph answered — InstaPay, PESONet, GCash and BSP standards',
    href: '/qr-ph/faq',
  },
];

const JSON_LD = {
  '@context': 'https://schema.org',
  '@type': 'WebPage',
  name: 'QR Ph – Philippines National QR Payment',
  description: 'QR Ph explained: personal and merchant codes, InstaPay, GCash and Maya — plus a free tool to add a fixed amount to your existing static QR Ph.',
  url: 'https://qrpayhub.com/en/qr-ph',
  breadcrumb: {
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home',   item: 'https://qrpayhub.com/en' },
      { '@type': 'ListItem', position: 2, name: 'QR Ph',  item: 'https://qrpayhub.com/en/qr-ph' },
    ],
  },
};

export default function QRPhHubPage({ params }: { params: { locale: string } }) {
  setRequestLocale(params.locale);
  return (
    <>
      <Script
        id="json-ld-qrph-hub"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(JSON_LD) }}
      />
      <PageContent />
    </>
  );
}

function PageContent() {
  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-16">

      {/* ── Hero ─────────────────────────────────────────────────────────── */}
      <section className="text-center space-y-6">
        <div
          className="inline-flex items-center gap-2 text-white text-sm font-medium px-4 py-1.5 rounded-full"
          style={{ backgroundColor: '#0038A8' }}
        >
          <span className="fi fi-ph" style={{ width: '1.2em', height: '0.9em', display: 'inline-block', backgroundSize: 'cover', borderRadius: '2px', verticalAlign: 'middle' }} />
          Philippine Payment Standard
        </div>
        <h1 className="text-4xl sm:text-5xl font-bold text-slate-900 tracking-tight">
          QR Ph – Philippines National QR Payment
        </h1>
        <p className="text-lg sm:text-xl text-slate-500 max-w-2xl mx-auto">
          Over 50 million Filipinos use QR Ph for instant transfers — GCash, Maya, BDO, BPI and
          all InstaPay-enabled banks speak the same BSP standard.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-3">
          <Link
            href="/qr-ph/generator"
            className="inline-flex items-center gap-2 px-6 py-3 text-white font-semibold rounded-xl shadow-sm transition-colors"
            style={{ backgroundColor: '#0038A8' }}
          >
            Add an Amount to Your QR Ph →
          </Link>
          <a
            href="#what-is-qrph"
            className="inline-flex items-center gap-2 px-6 py-3 border border-slate-200 text-slate-700 hover:bg-slate-50 font-semibold rounded-xl transition-colors"
          >
            Learn more ↓
          </a>
        </div>
      </section>

      {/* ── Quick Facts ──────────────────────────────────────────────────── */}
      <section className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        {QUICK_FACTS.map(({ icon, value, label }) => (
          <div
            key={label}
            className="bg-white border border-slate-100 rounded-2xl p-5 text-center shadow-sm"
          >
            <div className="text-3xl mb-2">{icon}</div>
            <div className="text-2xl font-bold text-slate-900">{value}</div>
            <div className="text-sm text-slate-500 mt-0.5">{label}</div>
          </div>
        ))}
      </section>

      {/* ── What is QR Ph ────────────────────────────────────────────────── */}
      <section id="what-is-qrph" className="space-y-6 scroll-mt-20">
        <h2 className="text-2xl sm:text-3xl font-bold text-slate-900">
          What is QR Ph?
        </h2>
        <div className="prose prose-slate max-w-none space-y-4 text-slate-600 leading-relaxed">
          <p>
            <strong>QR Ph</strong> is the Philippines&apos; national QR payment standard, developed
            and mandated by the{' '}
            <strong>Bangko Sentral ng Pilipinas (BSP)</strong> — the country&apos;s central bank.
            Launched in 2022, QR Ph unified a fragmented payments landscape where each bank and
            e-wallet operated its own proprietary QR format. Under QR Ph, any consumer with a
            mobile banking or e-wallet app can scan a single QR code and pay instantly, regardless
            of which institution issued their account.
          </p>
          <p>
            The standard is built on the{' '}
            <strong>EMV QR Code Merchant Presented Mode (MPM)</strong> specification — the same
            global framework used by PromptPay (Thailand), PIX (Brazil) and QRIS (Indonesia).
            A QR Ph payload is a TLV (Tag-Length-Value) encoded string, validated by a{' '}
            <strong>CRC16-CCITT checksum</strong> and settled via the{' '}
            <strong>InstaPay</strong> interbank network in real time.
          </p>
          <p>
            <strong>Two kinds of QR Ph code:</strong>
          </p>
          <ul className="list-disc pl-6 space-y-1">
            <li>
              <strong>Personal (P2P):</strong> the code you download from GCash, Maya or your bank
              app to receive money (&quot;Receive&quot; / &quot;My QR&quot;). It carries the template{' '}
              <code className="font-mono text-xs bg-slate-100 px-1 rounded">com.p2pqrpay</code> in tag 27;
              the name is often masked (e.g. &quot;JU*N D.&quot;).
            </li>
            <li>
              <strong>Merchant (P2M):</strong> issued to shops by their acquiring bank or payment
              provider, with{' '}
              <code className="font-mono text-xs bg-slate-100 px-1 rounded">ph.ppmi.p2m</code> in tag 28.
            </li>
          </ul>
          <p>
            Both name the issuing bank or e-wallet by its BIC (for example{' '}
            <code className="font-mono text-xs bg-slate-100 px-1 rounded">GXCHPHM2XXX</code> for GCash) and
            carry an account reference only that institution can create — so a working QR Ph can&apos;t be
            built from a phone number.
          </p>
          <p>
            <strong>Who uses QR Ph?</strong> The ecosystem is wide and growing rapidly:
          </p>
          <ul className="list-disc pl-6 space-y-1">
            <li>
              <strong>GCash</strong> (over 80 million registered users) and{' '}
              <strong>Maya (formerly PayMaya)</strong> — the two dominant super-apps in the
              Philippines — both fully support QR Ph, allowing their tens of millions of users
              to pay any QR Ph code in seconds.
            </li>
            <li>
              <strong>Traditional banks</strong> including BDO Unibank, BPI (Bank of the Philippine
              Islands), Metrobank, Landbank and UnionBank have all integrated QR Ph into their
              mobile banking apps.
            </li>
            <li>
              <strong>Sari-sari stores and market vendors</strong> across the archipelago display
              printed QR Ph codes at their counters, enabling cashless payments even in remote
              communities without card terminals.
            </li>
            <li>
              <strong>Online sellers and freelancers</strong> embed QR Ph codes in invoices and
              social media posts to collect payments instantly without sharing full account details.
            </li>
          </ul>
          <p>
            QR Ph payments settle through the{' '}
            <strong>InstaPay</strong> clearing network, which processes transfers in real time,
            24 hours a day, 7 days a week, including weekends and public holidays. Transaction
            fees are regulated by BSP and are either free or minimal for consumer-to-merchant
            payments below the prescribed threshold.
          </p>
          <p>
            We don&apos;t create QR Ph codes from scratch — your bank or e-wallet issues them. Our{' '}
            <strong>QR Ph Amount Converter</strong> takes the static code you already have, inserts a
            fixed amount and recalculates the CRC16 checksum, entirely in your browser. Test with a
            small amount first.
          </p>
        </div>
      </section>

      {/* ── Sub-page Links ───────────────────────────────────────────────── */}
      <section className="space-y-5">
        <h2 className="text-2xl sm:text-3xl font-bold text-slate-900">
          QR Ph Tools
        </h2>
        <SubPageGrid pages={SUB_PAGES} />
      </section>

      {/* ── Travel Guide Banner ──────────────────────────────────────────── */}
      <section className="bg-blue-50 border border-blue-200 rounded-2xl p-5 flex flex-col sm:flex-row items-center justify-between gap-4">
        <p className="text-blue-900 font-medium text-sm">
          ✈️ Traveling to the Philippines? Read our tourist guide →
        </p>
        <Link
          href="/guides/philippines"
          className="flex-shrink-0 inline-flex items-center gap-2 px-4 py-2 text-white text-sm font-semibold rounded-xl transition-colors hover:opacity-90"
          style={{ backgroundColor: '#0038A8' }}
        >
          Philippines Payment Guide →
        </Link>
      </section>

      {/* ── Related Standards ────────────────────────────────────────────── */}
      <RelatedStandards
        standards={[
          { flag: '🇮🇩', name: 'QRIS', href: '/qris' },
          { flag: '🇲🇾', name: 'DuitNow', href: '/duitnow' },
        ]}
      />

    </div>
  );
}
