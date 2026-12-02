import type { Metadata } from 'next';
import Script from 'next/script';
import { setRequestLocale } from 'next-intl/server';
import { Link } from '@/i18n/navigation';
import SubPageGrid from '@/components/ui/SubPageGrid';
import type { SubPage } from '@/components/ui/SubPageGrid';
import { buildAlternates, buildOpenGraph, buildTwitterCard } from '@/lib/seo';
import RelatedStandards from '@/components/ui/RelatedStandards';

const TITLE = "CoDi & SPEI – Mexico's Official QR System Explained | QRPayHub";
const DESCRIPTION =
  "CoDi is Banxico's official QR payment system on SPEI (bank-app only, limited adoption). QRPayHub offers a free SPEI / CLABE transfer-details QR instead — not an official CoDi code.";

export async function generateMetadata({ params }: { params: { locale: string } }): Promise<Metadata> {
  const { locale } = params;
  return {
    title: TITLE,
    description: DESCRIPTION,
    keywords: ['codi qr', 'codi mexico', 'spei qr code', 'cobro digital', 'banxico qr', 'mexican payment qr', 'clabe qr'],
    robots: { index: true, follow: true },
    alternates: buildAlternates(locale, '/codi'),
    openGraph: buildOpenGraph(locale, '/codi', TITLE, DESCRIPTION),
    twitter: buildTwitterCard(TITLE, DESCRIPTION),
  };
}

const QUICK_FACTS = [
  { icon: '🏛️', value: 'Banxico',  label: 'Official Standard' },
  { icon: '🏦', value: 'All MX',   label: 'Banks' },
  { icon: '⚡', value: 'MXN Instant', label: 'via SPEI' },
  { icon: '📅', value: 'Since 2019', label: 'Established' },
];

const SUB_PAGES: SubPage[] = [
  {
    icon: '⚡',
    title: 'SPEI / CLABE Transfer QR',
    description: 'Put CLABE, name, amount and concept in a QR — the payer reads it and transfers manually via SPEI. Not an official CoDi code',
    href: '/codi/generator',
  },
  {
    icon: '📖',
    title: 'Guide',
    description: "Complete guide to CoDi: CLABE validation, SPEI infrastructure, adoption and DiMo",
    href: '/codi/guide',
  },
  {
    icon: '❓',
    title: 'FAQ',
    description: '25 questions about CoDi answered — CLABE, SPEI, DiMo, Banxico and Mexican payments',
    href: '/codi/faq',
  },
];

const JSON_LD = {
  '@context': 'https://schema.org',
  '@type': 'WebPage',
  name: "CoDi – Mexico's Digital Payment System",
  description: "CoDi explained: Banxico's official QR system on SPEI. Plus a free SPEI / CLABE transfer-details QR tool (not an official CoDi code).",
  url: 'https://qrpayhub.com/en/codi',
  breadcrumb: {
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://qrpayhub.com/en' },
      { '@type': 'ListItem', position: 2, name: 'CoDi',  item: 'https://qrpayhub.com/en/codi' },
    ],
  },
};

export default function CoDiHubPage({ params }: { params: { locale: string } }) {
  setRequestLocale(params.locale);
  return (
    <>
      <Script
        id="json-ld-codi-hub"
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
          style={{ backgroundColor: '#006847' }}
        >
          <span className="fi fi-mx" style={{ width: '1.2em', height: '0.9em', display: 'inline-block', backgroundSize: 'cover', borderRadius: '2px', verticalAlign: 'middle' }} />
          Mexican Payment Standard
        </div>
        <h1 className="text-4xl sm:text-5xl font-bold text-slate-900 tracking-tight">
          CoDi – Mexico&apos;s Digital Payment System
        </h1>
        <p className="text-lg sm:text-xl text-slate-500 max-w-2xl mx-auto">
          The official QR payment system launched by Banxico in 2019, built on SPEI. Available
          in the banking apps of millions of Mexican accounts — though everyday adoption has
          stayed limited.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-3">
          <Link
            href="/codi/generator"
            className="inline-flex items-center gap-2 px-6 py-3 text-white font-semibold rounded-xl shadow-sm transition-colors"
            style={{ backgroundColor: '#006847' }}
          >
            SPEI / CLABE Transfer QR →
          </Link>
          <a
            href="#what-is-codi"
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

      {/* ── What is CoDi ─────────────────────────────────────────────────── */}
      <section id="what-is-codi" className="space-y-6 scroll-mt-20">
        <h2 className="text-2xl sm:text-3xl font-bold text-slate-900">
          What is CoDi?
        </h2>
        <div className="prose prose-slate max-w-none space-y-4 text-slate-600 leading-relaxed">
          <p>
            <strong>CoDi</strong> (Cobro Digital — &ldquo;Digital Collection&rdquo;) is Mexico&apos;s
            national instant payment system, developed by{' '}
            <strong>Banxico (Banco de México)</strong>, the country&apos;s central bank. Launched in
            September 2019, CoDi was designed to extend the reach of{' '}
            <strong>SPEI</strong> (Sistema de Pagos Electrónicos Interbancarios) — Mexico&apos;s
            established interbank electronic payment infrastructure — to QR-code transactions
            at the point of sale and online.
          </p>
          <p>
            SPEI has been Mexico&apos;s backbone for electronic bank transfers since 2004. It
            processes transfers between all Mexican banks in under 30 seconds around the clock,
            every day of the year. CoDi takes this proven settlement layer and wraps it in a
            simple QR code workflow: a merchant generates a CoDi QR code with the amount, concept
            and their CLABE or phone number; the payer scans the code in their bank&apos;s mobile
            app; and the funds arrive in the merchant&apos;s account almost instantly, settled
            directly through SPEI.
          </p>
          <p>
            <strong>CLABE</strong> (Clave Bancaria Estandarizada) is the 18-digit standardised
            bank account number used throughout Mexico. Every Mexican bank account has a unique
            CLABE, which encodes the bank code (first 3 digits), city code (next 3 digits),
            account number (11 digits) and a check digit (final digit) validated by a weighted
            modulo-10 algorithm. CoDi QR codes can identify the recipient either by CLABE or by
            registered mobile phone number.
          </p>
          <p>
            <strong>Who CoDi is designed for:</strong>
          </p>
          <ul className="list-disc pl-6 space-y-1">
            <li>
              <strong>Retail merchants and restaurants</strong> can accept CoDi as a no-terminal
              alternative to card payments — zero per-transaction fee for consumer payments,
              no card reader hardware required.
            </li>
            <li>
              <strong>Small businesses and freelancers</strong> can share CoDi QR codes on
              invoices and WhatsApp to collect payments from clients at any Mexican bank.
            </li>
            <li>
              <strong>Online merchants</strong> can offer CoDi as a payment option for customers
              who prefer bank transfers over cards.
            </li>
            <li>
              <strong>Fintech apps</strong> such as Mercado Pago MX, Spin by OXXO and Cuenca
              support CoDi alongside their own payment rails.
            </li>
          </ul>
          <p>
            <strong>Adoption reality:</strong> despite broad bank support, everyday use of CoDi
            has stayed limited. In practice most people in Mexico pay with cards, cash and Mercado
            Pago, and person-to-person transfers increasingly use DiMo, Banxico&apos;s 2023
            phone-number system. CoDi remains the official QR standard — useful for invoices and
            collections from Mexican bank customers.
          </p>
          <p>
            CoDi is <strong>free for consumers</strong> — Banxico mandated zero-fee retail
            payments to drive adoption. Businesses may incur a small fee depending on their
            bank agreement, but typically far less than card-processing rates. Because CoDi
            settles through SPEI, all 47+ regulated banks in Mexico — including BBVA México,
            Santander, Banorte, HSBC and Citibanamex — are obligated to support it.
          </p>
          <p>
            Official CoDi payment requests are created inside Mexican banking apps through
            Banxico&apos;s system — they can&apos;t be produced by a standalone website.
          </p>
        </div>
      </section>

      {/* ── CoDi vs our tool ─────────────────────────────────────────────── */}
      <section className="rounded-2xl p-6 bg-amber-50 border border-amber-200 space-y-2">
        <h2 className="text-lg font-bold text-amber-900">
          CoDi vs the tool on this site
        </h2>
        <p className="text-sm text-amber-900 leading-relaxed">
          <strong>CoDi is Banxico&apos;s official system (bank-app only).</strong> This site offers a{' '}
          <strong>SPEI / CLABE transfer-details QR</strong> instead: it puts the CLABE, beneficiary
          name, amount, concept and reference into a QR code as readable text. The payer scans it to
          read the details, then makes a normal SPEI transfer manually in their banking app. It is not
          an official CoDi code, and banking apps will not pay it automatically.
        </p>
        <Link href="/codi/generator" className="inline-block text-sm font-semibold text-amber-900 underline">
          Open the SPEI / CLABE transfer QR tool →
        </Link>
      </section>

      {/* ── Sub-page Links ───────────────────────────────────────────────── */}
      <section className="space-y-5">
        <h2 className="text-2xl sm:text-3xl font-bold text-slate-900">
          SPEI / CLABE Tools
        </h2>
        <SubPageGrid pages={SUB_PAGES} />
      </section>

      {/* ── Travel Guide Banner ──────────────────────────────────────────── */}
      <section className="bg-green-50 border border-green-200 rounded-2xl p-5 flex flex-col sm:flex-row items-center justify-between gap-4">
        <p className="text-green-800 font-medium text-sm">
          ✈️ Traveling to Mexico? Read our tourist payment guide →
        </p>
        <Link
          href="/guides/mexico"
          className="flex-shrink-0 inline-flex items-center gap-2 px-4 py-2 text-white text-sm font-semibold rounded-xl transition-colors hover:opacity-90"
          style={{ backgroundColor: '#006847' }}
        >
          Mexico Payment Guide →
        </Link>
      </section>

      {/* ── Related Standards ────────────────────────────────────────────── */}
      <RelatedStandards
        standards={[
          { flag: '🇧🇷', name: 'PIX QR', href: '/pix' },
          { flag: '🇮🇳', name: 'UPI QR', href: '/upi' },
        ]}
      />

    </div>
  );
}
