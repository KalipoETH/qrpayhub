import type { Metadata } from 'next';
import Script from 'next/script';
import { setRequestLocale } from 'next-intl/server';
import { Link } from '@/i18n/navigation';
import Breadcrumb from '@/components/ui/Breadcrumb';
import RelatedToolCard from '@/components/ui/RelatedToolCard';
import { buildAlternates, buildOpenGraph, buildTwitterCard } from '@/lib/seo';

const TITLE_EN = "Touch 'n Go eWallet Guide for Tourists 2026 – Malaysia's Top App";
const TITLE_DE = "Touch 'n Go eWallet Guide für Touristen 2026 – Malaysias Top-App";
const DESC_EN =
  "Touch 'n Go eWallet is Malaysia's most popular payment app. How tourists set it up, reload it and use it for DuitNow QR, tolls, parking and transport.";
const DESC_DE =
  "Die Touch 'n Go eWallet ist Malaysias beliebteste Zahlungs-App. So richten Touristen sie ein, laden sie auf und nutzen sie für DuitNow QR, Maut, Parken und Nahverkehr.";

export async function generateMetadata({ params }: { params: { locale: string } }): Promise<Metadata> {
  const { locale } = params;
  const title = locale === 'de' ? TITLE_DE : TITLE_EN;
  const description = locale === 'de' ? DESC_DE : DESC_EN;
  return {
    title: `${title} | QRPayHub`,
    description,
    keywords: ['touch n go ewallet', 'touch n go tourist', 'tng ewallet reload', 'touch n go card', 'malaysia toll payment', 'tng ewallet foreigner'],
    robots: { index: true, follow: true },
    alternates: buildAlternates(locale, '/guides/malaysia/touch-n-go-guide'),
    openGraph: buildOpenGraph(locale, '/guides/malaysia/touch-n-go-guide', title, description),
    twitter: buildTwitterCard(title, description),
  };
}

const PAY_WITH = [
  { icon: '🛒', en: 'DuitNow QR merchants (shops, F&B, markets)', de: 'DuitNow-QR-Händler (Läden, Gastronomie, Märkte)' },
  { icon: '🛣️', en: 'Highway tolls (via TnG card / RFID)',        de: 'Autobahnmaut (über TnG-Karte / RFID)' },
  { icon: '🅿️', en: 'Parking',                                   de: 'Parken' },
  { icon: '🚆', en: 'Public transport (where supported)',          de: 'Nahverkehr (wo unterstützt)' },
  { icon: '📱', en: 'Bills and mobile reloads',                    de: 'Rechnungen und Handy-Aufladungen' },
  { icon: '🛍️', en: 'Online checkouts',                           de: 'Online-Einkäufe' },
];

const SETUP_STEPS_EN = [
  "Download Touch 'n Go eWallet (iOS / Android)",
  'Register with a phone number (a Malaysian number is easiest; foreign-number support varies — check current eligibility)',
  'Complete the basic verification',
  'Reload the wallet (see options below)',
  '✅ Start scanning DuitNow QR codes',
];
const SETUP_STEPS_DE = [
  "Touch 'n Go eWallet herunterladen (iOS / Android)",
  'Mit einer Handynummer registrieren (eine malaysische Nummer ist am einfachsten; Unterstützung ausländischer Nummern variiert — aktuelle Voraussetzungen prüfen)',
  'Die Basis-Verifizierung abschließen',
  'Die Wallet aufladen (Optionen siehe unten)',
  '✅ DuitNow-QR-Codes scannen',
];

const RELOAD_OPTIONS = [
  { icon: '🏧', en: ['Malaysian bank transfer / DuitNow', 'If you have a Malaysian account'],          de: ['Malaysische Banküberweisung / DuitNow', 'Wenn du ein malaysisches Konto hast'] },
  { icon: '💳', en: ['Credit / debit card', 'Foreign-card acceptance varies'],                        de: ['Kredit- / Debitkarte', 'Akzeptanz ausländischer Karten variiert'] },
  { icon: '🏪', en: ['Cash at the counter', '7-Eleven, 99 Speedmart, KK Super Mart'],                  de: ['Bargeld an der Kasse', '7-Eleven, 99 Speedmart, KK Super Mart'] },
  { icon: '🤝', en: ['Receive from a friend', "Transfer from another Touch 'n Go user"],               de: ['Von Freunden empfangen', "Überweisung von einem anderen Touch-'n-Go-Nutzer"] },
];

const CARD_VS_WALLET = (locale: 'en' | 'de') => [
  { feature: locale === 'de' ? 'Form' : 'Form',              card: locale === 'de' ? 'Physische Karte' : 'Physical card',            wallet: 'App' },
  { feature: locale === 'de' ? 'Maut' : 'Tolls',             card: locale === 'de' ? '✅ (antippen / RFID)' : '✅ (tap / RFID)',      wallet: locale === 'de' ? 'Über verknüpfte Karte / RFID' : 'Via linked card / RFID' },
  { feature: locale === 'de' ? 'Läden' : 'Shops',            card: '❌',                                                             wallet: '✅ DuitNow QR' },
  { feature: locale === 'de' ? 'Aufladen' : 'Reload',        card: locale === 'de' ? 'Schalter / Automaten' : 'Counters / kiosks',  wallet: 'App' },
  { feature: locale === 'de' ? 'Für Touristen' : 'Tourist use', card: locale === 'de' ? 'An Mautstelle / Flughafen kaufen' : 'Buy at toll plaza / airport', wallet: locale === 'de' ? 'Herunterladen + aufladen' : 'Download + reload' },
];

const JSON_LD_ARTICLE = {
  '@context': 'https://schema.org',
  '@type': 'Article',
  headline: TITLE_EN,
  description: DESC_EN,
  author: { '@type': 'Organization', name: 'QRPayHub' },
  publisher: { '@type': 'Organization', name: 'QRPayHub', url: 'https://qrpayhub.com' },
  mainEntityOfPage: { '@type': 'WebPage', '@id': 'https://qrpayhub.com/en/guides/malaysia/touch-n-go-guide' },
};

const JSON_LD_HOWTO = {
  '@context': 'https://schema.org',
  '@type': 'HowTo',
  name: "How tourists set up Touch 'n Go eWallet",
  description: "Set up Touch 'n Go eWallet as a tourist in Malaysia and start paying at DuitNow QR merchants.",
  step: SETUP_STEPS_EN.map((text) => ({ '@type': 'HowToStep', text })),
};

export default function TouchNGoGuidePage({ params }: { params: { locale: string } }) {
  setRequestLocale(params.locale);
  const locale = params.locale === 'de' ? 'de' : 'en';
  return (
    <>
      <Script id="json-ld-tng-article" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(JSON_LD_ARTICLE) }} />
      <Script id="json-ld-tng-howto" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(JSON_LD_HOWTO) }} />
      <PageContent locale={locale} />
    </>
  );
}

function StepList({ steps }: { steps: string[] }) {
  return (
    <ol className="space-y-3">
      {steps.map((text, i) => (
        <li key={i} className="flex gap-4">
          <div
            className="flex-shrink-0 w-8 h-8 rounded-full text-white flex items-center justify-center font-bold text-sm"
            style={{ backgroundColor: '#CC0001' }}
          >
            {i + 1}
          </div>
          <p className="text-sm text-slate-700 pt-1">{text}</p>
        </li>
      ))}
    </ol>
  );
}

function PageContent({ locale }: { locale: 'en' | 'de' }) {
  const cvw = CARD_VS_WALLET(locale);

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-4">

      <Breadcrumb
        items={[
          { label: 'Home', href: '/' },
          { label: 'Guides', href: '/guides' },
          { label: 'Malaysia', href: '/guides/malaysia' },
          { label: "Touch 'n Go Guide" },
        ]}
      />

      <header className="space-y-3 pt-4 pb-6 border-b border-slate-100">
        <h1 className="text-3xl sm:text-4xl font-bold text-slate-900 leading-tight">
          Touch &apos;n Go eWallet Guide
        </h1>
        <p className="text-lg text-slate-500">
          {locale === 'de'
            ? 'Malaysias Alltags-Super-App — für Touristen und Einheimische'
            : "Malaysia's everyday super-app — for tourists and locals"}
        </p>
      </header>

      <div className="space-y-14 pt-4">

        {/* What is TnG */}
        <section className="space-y-4">
          <h2 className="text-2xl font-bold text-slate-900">
            {locale === 'de' ? "Was ist Touch 'n Go?" : "What is Touch 'n Go?"}
          </h2>
          <div className="text-slate-600 leading-relaxed text-[15px] space-y-3">
            {locale === 'de' ? (
              <>
                <p>
                  <strong>Touch &apos;n Go</strong> ist Malaysias beliebteste E-Wallet mit über 18
                  Millionen Nutzern. Der Name steht allerdings für <strong>zwei verschiedene
                  Dinge</strong>: die physische <strong>Touch-&apos;n-Go-Karte</strong>, die seit
                  Jahrzehnten für Maut und Nahverkehr genutzt wird, und die{' '}
                  <strong>Touch &apos;n Go eWallet</strong> — eine Smartphone-App.
                </p>
                <p>
                  Die eWallet ist an DuitNow angeschlossen und bezahlt bei <strong>DuitNow-QR-Händlern</strong>,
                  dazu Maut, Parken, Nahverkehr, Rechnungen und Online-Einkäufe. Hinter der App stehen
                  ein Joint Venture von Touch &apos;n Go (Teil der CIMB-Gruppe) und der{' '}
                  <strong>Ant Group</strong>, dem Unternehmen hinter Alipay.
                </p>
                <p>
                  Für Touristen ist die eWallet die beste Allround-Lösung, wenn die heimische App
                  keine grenzüberschreitenden Zahlungen unterstützt: Sie funktioniert praktisch überall,
                  wo ein DuitNow-QR-Code hängt — vom Mamak-Stand bis zum Nachtmarkt.
                </p>
              </>
            ) : (
              <>
                <p>
                  <strong>Touch &apos;n Go</strong> is Malaysia&apos;s most popular e-wallet with 18M+
                  users. The name actually covers <strong>two different things</strong>: the physical{' '}
                  <strong>Touch &apos;n Go card</strong>, used for tolls and transit for decades, and the{' '}
                  <strong>Touch &apos;n Go eWallet</strong> — a smartphone app.
                </p>
                <p>
                  The eWallet is connected to DuitNow and pays at <strong>DuitNow QR merchants</strong>,
                  plus tolls, parking, public transport, bills and online checkouts. The app is run by a
                  joint venture between Touch &apos;n Go (part of the CIMB group) and{' '}
                  <strong>Ant Group</strong>, the company behind Alipay.
                </p>
                <p>
                  For tourists whose home app doesn&apos;t support cross-border payments, the eWallet is
                  the best all-round option: it works virtually everywhere a DuitNow QR code is shown —
                  from mamak stalls to night markets.
                </p>
              </>
            )}
          </div>
        </section>

        {/* What you can pay */}
        <section className="space-y-4">
          <h2 className="text-2xl font-bold text-slate-900">
            {locale === 'de' ? "Was du mit Touch 'n Go bezahlen kannst" : "What You Can Pay With Touch 'n Go"}
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {PAY_WITH.map(({ icon, en, de }) => (
              <div key={en} className="flex items-center gap-3 bg-white border border-slate-100 rounded-xl p-4 shadow-sm">
                <span className="text-2xl flex-shrink-0">{icon}</span>
                <span className="text-sm text-slate-700 font-medium">{locale === 'de' ? de : en}</span>
              </div>
            ))}
          </div>
        </section>

        {/* Setup */}
        <section className="space-y-4">
          <h2 className="text-2xl font-bold text-slate-900">
            {locale === 'de' ? "So richten Touristen Touch 'n Go ein" : "How Tourists Set Up Touch 'n Go"}
          </h2>
          <StepList steps={locale === 'de' ? SETUP_STEPS_DE : SETUP_STEPS_EN} />
          <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 text-sm text-amber-800">
            ⚠️ {locale === 'de'
              ? 'Der volle Funktionsumfang (eKYC-Verifizierung, höhere Limits) kann eine malaysische Handynummer oder ein malaysisches Ausweisdokument erfordern. Prüfe die aktuellen Voraussetzungen direkt in der App.'
              : 'Full features (eKYC verification, higher limits) may require a Malaysian phone number or ID. Verify the current requirements in the app.'}
          </div>
        </section>

        {/* Reload */}
        <section className="space-y-4">
          <h2 className="text-2xl font-bold text-slate-900">
            {locale === 'de' ? "Touch 'n Go aufladen (als Tourist)" : "How to Reload Touch 'n Go (as a Tourist)"}
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {RELOAD_OPTIONS.map((o) => {
              const [title, text] = locale === 'de' ? o.de : o.en;
              return (
                <div key={title} className="flex items-start gap-3 bg-white border border-slate-100 rounded-xl p-4 shadow-sm">
                  <span className="text-2xl flex-shrink-0">{o.icon}</span>
                  <div className="text-sm">
                    <p className="font-semibold text-slate-800">{title}</p>
                    <p className="text-slate-500 mt-0.5">{text}</p>
                  </div>
                </div>
              );
            })}
          </div>
          <div className="bg-green-50 border border-green-200 rounded-xl p-4 text-sm text-green-800">
            ✅ {locale === 'de'
              ? 'Bar-Aufladen an der Kasse im Convenience Store ist für Touristen ohne malaysisches Bankkonto die zuverlässigste Methode.'
              : 'Cash reload at convenience stores is the most reliable method for tourists without a Malaysian bank account.'}
          </div>
          <p className="text-sm text-slate-500">
            {locale === 'de'
              ? 'Alle Auflademethoden können sich ändern — prüfe die aktuellen Voraussetzungen, bevor du dich darauf verlässt.'
              : 'All reload methods can change — check the current eligibility before relying on any of them.'}
          </p>
        </section>

        {/* Card vs eWallet */}
        <section className="space-y-4">
          <h2 className="text-2xl font-bold text-slate-900">
            {locale === 'de' ? 'TnG-Karte vs. TnG eWallet' : 'TnG Card vs TnG eWallet'}
          </h2>
          <div className="overflow-x-auto rounded-2xl border border-slate-200">
            <table className="min-w-full text-sm">
              <thead className="bg-slate-50 text-left">
                <tr>
                  {['', locale === 'de' ? 'TnG-Karte' : 'TnG Card', 'TnG eWallet'].map((h) => (
                    <th key={h} className="px-4 py-3 font-semibold text-slate-700 border-b border-slate-200">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {cvw.map((row) => (
                  <tr key={row.feature} className="hover:bg-slate-50">
                    <td className="px-4 py-3 font-semibold text-slate-700">{row.feature}</td>
                    <td className="px-4 py-3 text-slate-600">{row.card}</td>
                    <td className="px-4 py-3 text-slate-600">{row.wallet}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* Driving */}
        <section className="space-y-4">
          <h2 className="text-2xl font-bold text-slate-900">
            {locale === 'de' ? "Touch 'n Go für Touristen mit Mietwagen" : "Touch 'n Go for Driving Tourists"}
          </h2>
          <ul className="space-y-2">
            {(locale === 'de' ? [
              ['🚗', 'Mietwagen? Für die Maut brauchst du eine TnG-Karte oder einen RFID-Tag'],
              ['🏪', 'Die Karte gibt es an Flughäfen, Tankstellen und in Convenience Stores'],
              ['📡', 'Ein RFID-Tag ermöglicht automatische Mautzahlung ohne Anhalten'],
              ['❓', 'Frag beim Verleih, ob das Auto schon eine Karte oder einen Tag hat'],
            ] : [
              ['🚗', "Renting a car? You'll need a TnG card or RFID tag for tolls"],
              ['🏪', 'Buy the card at airports, petrol stations and convenience stores'],
              ['📡', 'An RFID tag lets you pay tolls automatically without stopping'],
              ['❓', 'Ask your rental company whether the car already has a card or tag'],
            ]).map(([icon, tip]) => (
              <li key={tip} className="flex items-center gap-3 bg-white border border-slate-100 rounded-xl p-3 shadow-sm text-sm text-slate-700">
                <span>{icon}</span> {tip}
              </li>
            ))}
          </ul>
        </section>

        {/* Tips */}
        <section className="space-y-4">
          <h2 className="text-2xl font-bold text-slate-900">
            {locale === 'de' ? 'Tipps' : 'Tips'}
          </h2>
          <ul className="space-y-2">
            {(locale === 'de' ? [
              ['💰', 'Beim Selbstfahren immer etwas Guthaben für die Maut behalten'],
              ['🔀', 'eWallet und physische Karte sind getrennt — wisse, welches du hast'],
              ['📶', 'Die physische Karte funktioniert an Mautstellen und im Nahverkehr ohne Internet'],
            ] : [
              ['💰', 'Keep some balance for tolls if you are self-driving'],
              ['🔀', 'The eWallet and the physical card are separate — know which one you have'],
              ['📶', 'The physical card works at toll plazas and transit gates without internet'],
            ]).map(([icon, tip]) => (
              <li key={tip} className="flex items-center gap-3 bg-white border border-slate-100 rounded-xl p-3 shadow-sm text-sm text-slate-700">
                <span>{icon}</span> {tip}
              </li>
            ))}
          </ul>
        </section>

        {/* CTA */}
        <div className="rounded-2xl p-6 text-center space-y-3" style={{ backgroundColor: '#fef2f2', border: '1px solid #fecaca' }}>
          <p className="font-semibold text-lg" style={{ color: '#991b1b' }}>
            {locale === 'de' ? 'Du empfängst Zahlungen in Malaysia?' : 'Receiving payments in Malaysia?'}
          </p>
          <p className="text-sm text-slate-600">
            {locale === 'de'
              ? 'Wir erstellen keine DuitNow-QR-Codes von Grund auf — deine Bank oder dein E-Wallet stellt sie aus. Unser Tool fügt deinem vorhandenen Code einen festen Betrag hinzu. Teste zuerst mit einem kleinen Betrag.'
              : 'We don\'t create DuitNow QR codes from scratch — your bank or e-wallet issues them. Our tool adds a fixed amount to the code you already have. Test with a small amount first.'}
          </p>
          <Link
            href="/duitnow/generator"
            className="inline-flex items-center gap-2 px-6 py-3 text-white font-semibold rounded-xl shadow-sm transition-colors"
            style={{ backgroundColor: '#CC0001' }}
          >
            {locale === 'de' ? 'Betrag zu deinem DuitNow QR hinzufügen →' : 'Add an amount to your DuitNow QR →'}
          </Link>
        </div>

        <section className="space-y-4">
          <h2 className="text-xl font-bold text-slate-900">{locale === 'de' ? 'Mehr zu Malaysia' : 'Related in Malaysia'}</h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <RelatedToolCard
              icon="🌍"
              name={locale === 'de' ? 'DuitNow Touristen-Guide' : 'DuitNow Tourist Guide'}
              url="/guides/malaysia/duitnow-tourist-guide"
              description={locale === 'de' ? 'Können Touristen DuitNow nutzen?' : 'Can tourists use DuitNow?'}
              visitLabel={locale === 'de' ? 'Lesen →' : 'Read →'}
              external={false}
            />
            <RelatedToolCard
              icon="📷"
              name={locale === 'de' ? 'DuitNow QR scannen' : 'Scan DuitNow QR'}
              url="/guides/malaysia/scan-duitnow-qr"
              description={locale === 'de' ? "Mit Touch 'n Go, Maybank oder deiner App" : "With Touch 'n Go, Maybank or your app"}
              visitLabel={locale === 'de' ? 'Lesen →' : 'Read →'}
              external={false}
            />
            <RelatedToolCard
              icon="✈️"
              name={locale === 'de' ? 'Bargeldlos reisen' : 'Cashless Travel Malaysia'}
              url="/guides/malaysia/cashless-travel-malaysia"
              description={locale === 'de' ? 'Stadt-für-Stadt-Guide' : 'City-by-city guide'}
              visitLabel={locale === 'de' ? 'Lesen →' : 'Read →'}
              external={false}
            />
          </div>
        </section>

      </div>
    </div>
  );
}
