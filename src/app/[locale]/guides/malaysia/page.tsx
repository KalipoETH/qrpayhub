import type { Metadata } from 'next';
import Script from 'next/script';
import { setRequestLocale } from 'next-intl/server';
import { Link } from '@/i18n/navigation';
import Breadcrumb from '@/components/ui/Breadcrumb';
import SubPageGrid from '@/components/ui/SubPageGrid';
import type { SubPage } from '@/components/ui/SubPageGrid';
import { buildAlternates, buildOpenGraph, buildTwitterCard } from '@/lib/seo';

const TITLE_EN = 'Paying in Malaysia as a Tourist 2026 – DuitNow QR Guide';
const TITLE_DE = 'In Malaysia bezahlen als Tourist 2026 – DuitNow QR Guide';
const DESC_EN =
  'Complete guide to cashless payments in Malaysia. DuitNow QR works with tourists from Singapore, Thailand and Indonesia via cross-border QR. Here\'s how.';
const DESC_DE =
  'Der komplette Guide für bargeldloses Bezahlen in Malaysia. DuitNow QR funktioniert für Touristen aus Singapur, Thailand und Indonesien per grenzüberschreitendem QR. So geht\'s.';

export async function generateMetadata({ params }: { params: { locale: string } }): Promise<Metadata> {
  const { locale } = params;
  const title = locale === 'de' ? TITLE_DE : TITLE_EN;
  const description = locale === 'de' ? DESC_DE : DESC_EN;
  return {
    title: `${title} | QRPayHub`,
    description,
    keywords: [
      'malaysia payment tourist',
      'duitnow tourist',
      'paying in malaysia',
      'duitnow qr tourist',
      'touch n go tourist',
      'malaysia cashless travel',
      'duitnow cross-border',
    ],
    robots: { index: true, follow: true },
    alternates: buildAlternates(locale, '/guides/malaysia'),
    openGraph: buildOpenGraph(locale, '/guides/malaysia', title, description),
    twitter: buildTwitterCard(title, description),
  };
}

const JSON_LD_ARTICLE = {
  '@context': 'https://schema.org',
  '@type': 'Article',
  headline: TITLE_EN,
  description: DESC_EN,
  author: { '@type': 'Organization', name: 'QRPayHub' },
  publisher: { '@type': 'Organization', name: 'QRPayHub', url: 'https://qrpayhub.com' },
  mainEntityOfPage: { '@type': 'WebPage', '@id': 'https://qrpayhub.com/en/guides/malaysia' },
  breadcrumb: {
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home',     item: 'https://qrpayhub.com/en' },
      { '@type': 'ListItem', position: 2, name: 'Guides',   item: 'https://qrpayhub.com/en/guides' },
      { '@type': 'ListItem', position: 3, name: 'Malaysia', item: 'https://qrpayhub.com/en/guides/malaysia' },
    ],
  },
};

function Flag({ code, className = '' }: { code: string; className?: string }) {
  return (
    <span
      className={`fi fi-${code} ${className}`}
      style={{ width: '1.2em', height: '0.9em', display: 'inline-block', backgroundSize: 'cover', borderRadius: '2px', verticalAlign: 'middle' }}
    />
  );
}

const SUB_PAGES: SubPage[] = [
  { icon: '📖', title: 'How to Use DuitNow',       description: 'Step-by-step: scan, send and receive with DuitNow',      href: '/guides/malaysia/how-to-use-duitnow' },
  { icon: '🌍', title: 'DuitNow Tourist Guide',    description: 'Can foreigners use DuitNow? Cross-border QR + TnG',     href: '/guides/malaysia/duitnow-tourist-guide' },
  { icon: '📱', title: 'DuitNow QR Explained',     description: 'How the DuitNow QR format technically works',           href: '/guides/malaysia/duitnow-qr-explained' },
  { icon: '🤳', title: 'DuitNow for Foreigners',   description: 'Expats and long-term residents in Malaysia',            href: '/guides/malaysia/duitnow-for-foreigners' },
  { icon: '✈️', title: 'Cashless Travel Malaysia', description: 'Going cash-free from KL to Penang and Langkawi',         href: '/guides/malaysia/cashless-travel-malaysia' },
  { icon: '💙', title: "Touch 'n Go Guide",        description: "Malaysia's most popular e-wallet for visitors",         href: '/guides/malaysia/touch-n-go-guide' },
  { icon: '📷', title: 'Scan DuitNow QR',          description: 'Scan DuitNow QR with your home banking app',            href: '/guides/malaysia/scan-duitnow-qr' },
];

const SUB_PAGES_DE: SubPage[] = [
  { ...SUB_PAGES[0], title: 'Wie man DuitNow benutzt',   description: 'Schritt für Schritt: scannen, senden und empfangen mit DuitNow' },
  { ...SUB_PAGES[1], title: 'DuitNow Touristen-Guide',   description: 'Können Ausländer DuitNow nutzen? Grenzüberschreitender QR + TnG' },
  { ...SUB_PAGES[2], title: 'DuitNow QR erklärt',        description: 'Wie das DuitNow-QR-Format technisch funktioniert' },
  { ...SUB_PAGES[3], title: 'DuitNow für Ausländer',     description: 'Expats und Langzeitbewohner in Malaysia' },
  { ...SUB_PAGES[4], title: 'Bargeldlos reisen',         description: 'Bargeldlos von KL bis Penang und Langkawi' },
  { ...SUB_PAGES[5], title: "Touch 'n Go Guide",         description: 'Malaysias beliebteste E-Wallet für Besucher' },
  { ...SUB_PAGES[6], title: 'DuitNow QR scannen',        description: 'DuitNow QR mit deiner heimischen Banking-App scannen' },
];

const QUICK_FACTS = (locale: 'en' | 'de') => [
  { icon: '💳', value: 'DuitNow QR',                          label: locale === 'de' ? 'Hauptsystem' : 'Main System' },
  { icon: '📱', value: "Maybank · CIMB · TnG · Grab · Boost", label: locale === 'de' ? 'Top-Apps' : 'Top Apps' },
  { icon: '🌍', value: '🇸🇬 🇹🇭 🇮🇩 (🇮🇳)',                      label: locale === 'de' ? 'Grenzüberschreitend' : 'Cross-border' },
  { icon: '💰', value: 'RM MYR',                              label: locale === 'de' ? 'Währung' : 'Currency' },
];

const CROSS_BORDER = [
  { flag: 'sg', en: 'Singapore', de: 'Singapur',   system: 'PayNow',    apps: 'DBS PayLah!, OCBC, UOB' },
  { flag: 'th', en: 'Thailand',  de: 'Thailand',   system: 'PromptPay', apps: 'Bangkok Bank, KBank, SCB' },
  { flag: 'id', en: 'Indonesia', de: 'Indonesien', system: 'QRIS',      apps: 'GoPay, OVO, Dana' },
];

const WHERE_ACCEPTED = [
  { icon: '🍢', en: 'Mamak stalls and hawker courts',                   de: 'Mamak-Stände und Hawker-Courts' },
  { icon: '🏪', en: '99 Speedmart, KK Super Mart, 7-Eleven',            de: '99 Speedmart, KK Super Mart, 7-Eleven' },
  { icon: '🚕', en: 'Grab rides and food delivery',                    de: 'Grab-Fahrten und Essenslieferung' },
  { icon: '🛍️', en: 'Malls (Pavilion, Suria KLCC, Mid Valley)',         de: 'Einkaufszentren (Pavilion, Suria KLCC, Mid Valley)' },
  { icon: '☕', en: 'Kopitiams and cafes',                             de: 'Kopitiams und Cafés' },
  { icon: '🏨', en: 'Hotels and guesthouses',                          de: 'Hotels und Gästehäuser' },
  { icon: '🅿️', en: "Parking and tolls (via Touch 'n Go)",             de: "Parken und Maut (über Touch 'n Go)" },
];

export default function MalaysiaGuideHubPage({ params }: { params: { locale: string } }) {
  setRequestLocale(params.locale);
  const locale = params.locale === 'de' ? 'de' : 'en';
  return (
    <>
      <Script id="json-ld-malaysia-hub" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(JSON_LD_ARTICLE) }} />
      <PageContent locale={locale} />
    </>
  );
}

function PageContent({ locale }: { locale: 'en' | 'de' }) {
  const facts = QUICK_FACTS(locale);
  const subPages = locale === 'de' ? SUB_PAGES_DE : SUB_PAGES;

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-16">

      <Breadcrumb
        items={[
          { label: 'Home', href: '/' },
          { label: 'Guides', href: '/guides' },
          { label: 'Malaysia' },
        ]}
      />

      {/* ── Hero ─────────────────────────────────────────────────────────── */}
      <section className="text-center space-y-6">
        <div className="inline-flex items-center gap-2 text-sm font-medium px-4 py-1.5 rounded-full border" style={{ backgroundColor: '#fef2f2', color: '#CC0001', borderColor: '#fecaca' }}>
          <Flag code="my" /> {locale === 'de' ? 'Aktualisiert Dezember 2026' : 'Updated December 2026'}
        </div>
        <h1 className="text-4xl sm:text-5xl font-bold text-slate-900 tracking-tight">
          {locale === 'de' ? 'In Malaysia bezahlen als Tourist' : 'Paying in Malaysia as a Tourist'}
        </h1>
        <p className="text-lg sm:text-xl text-slate-500 max-w-2xl mx-auto">
          {locale === 'de'
            ? 'DuitNow QR — Malaysias nationales Netzwerk für bargeldloses Bezahlen'
            : "DuitNow QR — Malaysia's national cashless payment network"}
        </p>
      </section>

      {/* ── Quick Facts ──────────────────────────────────────────────────── */}
      <section className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        {facts.map(({ icon, value, label }) => (
          <div key={label} className="bg-white border border-slate-100 rounded-2xl p-5 text-center shadow-sm">
            <div className="text-3xl mb-2">{icon}</div>
            <div className="text-lg font-bold text-slate-900">{value}</div>
            <div className="text-sm text-slate-500 mt-0.5">{label}</div>
          </div>
        ))}
      </section>

      {/* ── Tourist-Friendly Banner ──────────────────────────────────────── */}
      <section className="bg-green-50 border border-green-200 rounded-2xl p-6 sm:p-8 text-center space-y-3">
        <p className="text-xl font-bold text-green-800">
          ✅ {locale === 'de'
            ? 'Malaysia bietet starke grenzüberschreitende QR-Unterstützung'
            : 'Malaysia has strong cross-border QR support'}
        </p>
        <p className="text-green-700 max-w-2xl mx-auto">
          {locale === 'de'
            ? "Besucher aus Singapur, Thailand und Indonesien können DuitNow-QR-Codes bei teilnehmenden Händlern direkt mit ihrer heimischen Banking-App scannen. Für alle anderen ist die Touch 'n Go eWallet die erste Wahl."
            : "Visitors from Singapore, Thailand and Indonesia can scan DuitNow QR codes directly with their home banking apps at participating merchants. Touch 'n Go eWallet is the go-to app for everyone else."}
        </p>
      </section>

      {/* ── In This Guide ────────────────────────────────────────────────── */}
      <section className="space-y-5">
        <h2 className="text-2xl sm:text-3xl font-bold text-slate-900">
          {locale === 'de' ? 'In diesem Guide' : 'In This Guide'}
        </h2>
        <SubPageGrid pages={subPages} />
      </section>

      {/* ── What is DuitNow ──────────────────────────────────────────────── */}
      <section className="space-y-4">
        <h2 className="text-2xl sm:text-3xl font-bold text-slate-900">
          {locale === 'de' ? 'Was ist DuitNow?' : 'What is DuitNow?'}
        </h2>
        <div className="text-slate-600 leading-relaxed text-[15px] space-y-3">
          {locale === 'de' ? (
            <>
              <p>
                <strong>DuitNow</strong> ist Malaysias nationaler Sofortzahlungsdienst. Er wird von{' '}
                <strong>PayNet (Payments Network Malaysia)</strong> betrieben, dem zentralen
                Zahlungsnetzwerk des Landes, an dem <strong>Bank Negara Malaysia</strong> beteiligt
                ist. Die DuitNow-Überweisungen starteten Ende 2018, der nationale QR-Standard{' '}
                <strong>DuitNow QR</strong> folgte kurz darauf.
              </p>
              <p>
                DuitNow besteht aus zwei Teilen: <strong>DuitNow-Überweisungen</strong> laufen über
                eine sogenannte DuitNow ID — einen Proxy wie Handynummer, MyKad-Ausweisnummer,
                Passnummer oder Unternehmensregistrierungsnummer. <strong>DuitNow QR</strong> ist der
                einheitliche Händler-QR-Standard für Zahlungen an der Kasse.
              </p>
              <p>
                Das Besondere: DuitNow ist <strong>vollständig interoperabel</strong>. Alle
                malaysischen Banken und die großen E-Wallets wie Touch &apos;n Go, GrabPay und Boost
                sind angeschlossen. <strong>Ein einziger QR-Code</strong> funktioniert mit jeder
                DuitNow-fähigen App — Händler brauchen keine separaten Aufkleber mehr für jede Wallet.
              </p>
              <p>
                Malaysia ist außerdem Teil des <strong>ASEAN-Netzwerks für grenzüberschreitende
                QR-Zahlungen</strong>. Die mit Abstand beliebteste Wallet im Land ist die{' '}
                <strong>Touch &apos;n Go eWallet</strong> mit über 18 Millionen Nutzern — sie bezahlt
                neben DuitNow-QR-Codes auch Maut, Parken und öffentliche Verkehrsmittel.
              </p>
            </>
          ) : (
            <>
              <p>
                <strong>DuitNow</strong> is Malaysia&apos;s national instant payment service. It is
                operated by <strong>PayNet (Payments Network Malaysia)</strong>, the country&apos;s
                central payments network, in which <strong>Bank Negara Malaysia</strong> is a
                shareholder. DuitNow transfers launched in late 2018, and the national QR standard,{' '}
                <strong>DuitNow QR</strong>, followed shortly after.
              </p>
              <p>
                DuitNow has two parts: <strong>DuitNow transfers</strong> use a DuitNow ID — a proxy
                such as a mobile number, MyKad IC number, passport number or business registration
                number. <strong>DuitNow QR</strong> is the unified merchant QR standard for paying at
                the counter.
              </p>
              <p>
                The key feature: DuitNow is <strong>fully interoperable</strong>. Every Malaysian bank
                and the major e-wallets such as Touch &apos;n Go, GrabPay and Boost are connected.{' '}
                <strong>One single QR code</strong> works with any DuitNow-enabled app — merchants no
                longer need a separate sticker for every wallet.
              </p>
              <p>
                Malaysia is also part of the <strong>ASEAN cross-border QR network</strong>. By far
                the most popular wallet in the country is <strong>Touch &apos;n Go eWallet</strong>{' '}
                with 18M+ users — besides DuitNow QR codes it also pays for tolls, parking and public
                transport.
              </p>
            </>
          )}
        </div>
        <p className="text-sm">
          <Link href="/duitnow" className="text-blue-700 font-medium hover:underline">
            {locale === 'de' ? 'Mehr über den DuitNow-Standard →' : 'More about the DuitNow standard →'}
          </Link>
        </p>
      </section>

      {/* ── Can Tourists Use DuitNow? ────────────────────────────────────── */}
      <section className="space-y-4">
        <h2 className="text-2xl sm:text-3xl font-bold text-slate-900">
          {locale === 'de' ? 'Können Touristen DuitNow nutzen?' : 'Can Tourists Use DuitNow?'}
        </h2>
        <div className="text-slate-600 leading-relaxed text-[15px] space-y-3">
          {locale === 'de' ? (
            <>
              <p>
                Für <strong>vollwertiges DuitNow</strong> (Geld per DuitNow ID senden und empfangen)
                brauchst du ein malaysisches Bankkonto oder eine malaysische E-Wallet.
              </p>
              <p>
                <strong>Aber:</strong> Das grenzüberschreitende Scannen funktioniert bei teilnehmenden
                Händlern mit der App, die du von zu Hause kennst — eine Karte ist der zuverlässige
                Plan B:
              </p>
            </>
          ) : (
            <>
              <p>
                <strong>Full DuitNow</strong> (sending and receiving via DuitNow ID) requires a
                Malaysian bank account or a Malaysian e-wallet.
              </p>
              <p>
                <strong>But</strong> cross-border scanning works at participating merchants with the
                app you already use at home — a card is the reliable fallback:
              </p>
            </>
          )}
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {CROSS_BORDER.map((c) => (
            <div key={c.flag} className="flex items-center gap-3 bg-white border border-slate-100 rounded-xl p-4 shadow-sm">
              <Flag code={c.flag} className="text-2xl flex-shrink-0" />
              <div className="text-sm">
                <p className="font-semibold text-slate-800">
                  {locale === 'de' ? c.de : c.en} → {c.system}
                </p>
                <p className="text-slate-500">{c.apps}</p>
              </div>
            </div>
          ))}
        </div>
        <div className="text-slate-600 leading-relaxed text-[15px] space-y-3">
          {locale === 'de' ? (
            <>
              <p>
                <strong>Beste Option für alle anderen: Touch &apos;n Go eWallet.</strong> Die App kann
                auch von Touristen genutzt werden. Die Auflademöglichkeiten unterscheiden sich jedoch
                — einige akzeptieren ausländische Karten, andere nicht. Prüfe die aktuellen
                Voraussetzungen, bevor du dich darauf verlässt.
              </p>
              <p>
                <strong>Karten</strong> (Visa/Mastercard) werden in Einkaufszentren, Hotels und Ketten
                breit akzeptiert. Kleinere Händler bevorzugen QR oder Bargeld.
              </p>
            </>
          ) : (
            <>
              <p>
                <strong>Best option for everyone else: Touch &apos;n Go eWallet.</strong> Tourists can
                use it, but reload options vary — some methods accept foreign cards, others
                don&apos;t. Check the current eligibility before relying on it.
              </p>
              <p>
                <strong>Cards</strong> (Visa/Mastercard) are widely accepted in malls, hotels and
                chains. Smaller vendors prefer QR or cash.
              </p>
            </>
          )}
        </div>
        <p className="text-sm">
          <Link href="/guides/malaysia/duitnow-tourist-guide" className="text-blue-700 font-medium hover:underline">
            {locale === 'de' ? 'Vollständigen Touristen-Guide lesen →' : 'Read the full tourist guide →'}
          </Link>
        </p>
      </section>

      {/* ── Where Accepted ───────────────────────────────────────────────── */}
      <section className="space-y-5">
        <h2 className="text-2xl sm:text-3xl font-bold text-slate-900">
          {locale === 'de' ? 'Wo DuitNow QR akzeptiert wird' : 'Where DuitNow QR is Accepted'}
        </h2>
        <p className="text-slate-600 leading-relaxed text-[15px]">
          {locale === 'de'
            ? 'DuitNow QR hat sich in Malaysia schnell verbreitet — vom Mamak-Stand an der Ecke bis zur Luxus-Mall in Kuala Lumpur. Hier begegnet dir der Code am häufigsten:'
            : "DuitNow QR has spread fast across Malaysia — from the corner mamak stall to luxury malls in Kuala Lumpur. These are the places you'll see it most:"}
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {WHERE_ACCEPTED.map(({ icon, en, de }) => (
            <div key={en} className="flex items-center gap-3 bg-white border border-slate-100 rounded-xl p-4 shadow-sm">
              <span className="text-2xl flex-shrink-0">{icon}</span>
              <span className="text-sm text-slate-700 font-medium">{locale === 'de' ? de : en}</span>
            </div>
          ))}
        </div>
        <p className="text-sm text-slate-500">
          {locale === 'de'
            ? "Hinweis: Maut und Parken bezahlst du nicht per DuitNow QR, sondern über Touch 'n Go (Karte, RFID oder eWallet)."
            : "Note: tolls and parking aren't paid by DuitNow QR — they run through Touch 'n Go (card, RFID or eWallet)."}
        </p>
      </section>

      {/* ── Amount converter CTA ─────────────────────────────────────────── */}
      <section className="rounded-2xl p-6 sm:p-8 text-center space-y-3" style={{ backgroundColor: '#fef2f2', border: '1px solid #fecaca' }}>
        <p className="font-semibold text-lg" style={{ color: '#991b1b' }}>
          {locale === 'de'
            ? 'Bist du Händler oder empfängst Zahlungen in Malaysia?'
            : 'Are you a merchant or receiving payments in Malaysia?'}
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
      </section>

      {/* ── Related Guides ───────────────────────────────────────────────── */}
      <section className="space-y-5">
        <h2 className="text-2xl sm:text-3xl font-bold text-slate-900">
          {locale === 'de' ? 'Weitere Reiseguides' : 'Related Guides'}
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {[
            { flag: 'sg', name: locale === 'de' ? 'Bezahlen in Singapur 🇸🇬' : 'Paying in Singapore 🇸🇬', href: '/guides/singapore' },
            { flag: 'th', name: locale === 'de' ? 'Bezahlen in Thailand 🇹🇭' : 'Paying in Thailand 🇹🇭', href: '/guides/thailand' },
            { flag: 'id', name: locale === 'de' ? 'Bezahlen in Indonesien 🇮🇩' : 'Paying in Indonesia 🇮🇩', href: '/guides/indonesia' },
          ].map(({ flag, name, href }) => (
            <Link
              key={flag}
              href={href as `/${string}`}
              className="relative bg-white border border-slate-100 rounded-2xl p-5 hover:shadow-md hover:border-blue-100 hover:-translate-y-0.5 transition-all duration-200 flex items-center gap-3"
            >
              <Flag code={flag} className="text-2xl flex-shrink-0" />
              <span className="text-sm font-medium text-slate-700">{name}</span>
            </Link>
          ))}
        </div>
      </section>

    </div>
  );
}
