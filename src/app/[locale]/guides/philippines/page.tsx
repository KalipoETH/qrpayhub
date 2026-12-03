import type { Metadata } from 'next';
import Script from 'next/script';
import { setRequestLocale } from 'next-intl/server';
import { Link } from '@/i18n/navigation';
import Breadcrumb from '@/components/ui/Breadcrumb';
import SubPageGrid from '@/components/ui/SubPageGrid';
import type { SubPage } from '@/components/ui/SubPageGrid';
import { buildAlternates, buildOpenGraph, buildTwitterCard } from '@/lib/seo';

const TITLE_EN = 'Paying in the Philippines as a Tourist 2026 – GCash & QR Ph Guide';
const TITLE_DE = 'Auf den Philippinen bezahlen als Tourist 2026 – GCash & QR Ph Guide';
const DESC_EN =
  "Complete guide to cashless payments in the Philippines. GCash dominates, Maya and QR Ph round it out, and cards work in malls. Here's what works for tourists.";
const DESC_DE =
  'Der komplette Guide zum bargeldlosen Bezahlen auf den Philippinen. GCash dominiert, Maya und QR Ph ergänzen, Karten funktionieren in Malls. Das funktioniert für Touristen.';

export async function generateMetadata({ params }: { params: { locale: string } }): Promise<Metadata> {
  const { locale } = params;
  const title = locale === 'de' ? TITLE_DE : TITLE_EN;
  const description = locale === 'de' ? DESC_DE : DESC_EN;
  return {
    title: `${title} | QRPayHub`,
    description,
    keywords: [
      'paying in the philippines tourist',
      'gcash tourist',
      'qr ph tourist',
      'philippines cashless travel',
      'maya tourist',
      'philippines payment methods',
    ],
    robots: { index: true, follow: true },
    alternates: buildAlternates(locale, '/guides/philippines'),
    openGraph: buildOpenGraph(locale, '/guides/philippines', title, description),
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
  mainEntityOfPage: { '@type': 'WebPage', '@id': 'https://qrpayhub.com/en/guides/philippines' },
  breadcrumb: {
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home',        item: 'https://qrpayhub.com/en' },
      { '@type': 'ListItem', position: 2, name: 'Guides',      item: 'https://qrpayhub.com/en/guides' },
      { '@type': 'ListItem', position: 3, name: 'Philippines', item: 'https://qrpayhub.com/en/guides/philippines' },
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
  { icon: '📖', title: 'How to Use GCash',                  description: 'Pay by QR Ph, send money, cash in and out',      href: '/guides/philippines/how-to-use-gcash' },
  { icon: '🌍', title: 'Philippines Tourist Payment Guide', description: 'The honest guide for international visitors',     href: '/guides/philippines/philippines-tourist-payment-guide' },
  { icon: '📱', title: 'QR Ph Explained',                   description: 'How the national QR standard works',              href: '/guides/philippines/qr-ph-explained' },
  { icon: '🤳', title: 'GCash for Foreigners',              description: 'Registration, verification and limits',           href: '/guides/philippines/gcash-for-foreigners' },
  { icon: '⚖️', title: 'GCash vs Maya',                     description: 'The two big e-wallets compared',                  href: '/guides/philippines/gcash-vs-maya', },
  { icon: '✈️', title: 'Cashless Travel Philippines',       description: 'From Manila to Palawan with less cash',           href: '/guides/philippines/cashless-travel-philippines' },
  { icon: '📷', title: 'Scan a QR Ph Code',                 description: 'Scan and pay step by step',                       href: '/guides/philippines/scan-qr-ph-code', },
];

const SUB_PAGES_DE: SubPage[] = [
  { ...SUB_PAGES[0], title: 'Wie man GCash benutzt',          description: 'Per QR Ph bezahlen, Geld senden, ein- und auszahlen' },
  { ...SUB_PAGES[1], title: 'Philippinen Reise-Zahlungsguide', description: 'Der ehrliche Guide für internationale Besucher' },
  { ...SUB_PAGES[2], title: 'QR Ph erklärt',                  description: 'Wie der nationale QR-Standard funktioniert' },
  { ...SUB_PAGES[3], title: 'GCash für Ausländer',            description: 'Registrierung, Verifizierung und Limits' },
  { ...SUB_PAGES[4], title: 'GCash vs Maya',                  description: 'Die zwei großen E-Wallets im Vergleich' },
  { ...SUB_PAGES[5], title: 'Bargeldlos reisen',              description: 'Von Manila bis Palawan mit weniger Bargeld' },
  { ...SUB_PAGES[6], title: 'QR-Ph-Code scannen',             description: 'Scannen und bezahlen Schritt für Schritt' },
];

const QUICK_FACTS = (locale: 'en' | 'de') => [
  { icon: '💳', value: 'QR Ph',                       note: locale === 'de' ? 'GCash & Maya dominieren' : 'GCash & Maya dominate',             label: locale === 'de' ? 'Hauptsystem' : 'Main System' },
  { icon: '📱', value: 'GCash · Maya · BPI · BDO',    note: locale === 'de' ? 'plus UnionBank u. a.' : 'plus UnionBank and others',             label: locale === 'de' ? 'Top-Apps' : 'Top Apps' },
  { icon: '🌍', value: locale === 'de' ? 'Im Aufbau' : 'Developing', note: locale === 'de' ? 'weniger ausgereift als TH/SG' : 'less mature than TH/SG', label: locale === 'de' ? 'Grenzüberschreitend' : 'Cross-border' },
  { icon: '💰', value: '₱ PHP',                       note: locale === 'de' ? 'Philippinischer Peso' : 'Philippine Peso',                     label: locale === 'de' ? 'Währung' : 'Currency' },
];

const TOURIST_OPTIONS = [
  {
    icon: '💳',
    en: ['Contactless Visa/Mastercard', 'Malls, hotels, chains and bigger restaurants.'],
    de: ['Kontaktlose Visa/Mastercard', 'Malls, Hotels, Ketten und größere Restaurants.'],
  },
  {
    icon: '💵',
    en: ['Cash (pesos)', 'Jeepneys, tricycles, markets, sari-sari stores and tips.'],
    de: ['Bargeld (Pesos)', 'Jeepneys, Tricycles, Märkte, Sari-Sari-Läden und Trinkgeld.'],
  },
  {
    icon: '📱',
    en: ['GCash / Maya', 'If you can register — eligibility varies, so check current eligibility in the app.'],
    de: ['GCash / Maya', 'Wenn du dich registrieren kannst — die Voraussetzungen variieren, prüfe sie aktuell in der App.'],
  },
];

const WHERE_ACCEPTED = [
  { icon: '🏬', en: 'Malls (SM, Ayala, Robinsons) — cards + QR',                         de: 'Malls (SM, Ayala, Robinsons) — Karte + QR' },
  { icon: '🏪', en: 'Convenience stores (7-Eleven, Alfamart) — QR + cash',               de: 'Convenience Stores (7-Eleven, Alfamart) — QR + bar' },
  { icon: '🍛', en: 'Restaurants and fast food (Jollibee etc.) — cards + QR',            de: 'Restaurants und Fast Food (Jollibee u. a.) — Karte + QR' },
  { icon: '🛵', en: 'Grab (rides + food) — card or GCash',                               de: 'Grab (Fahrten + Essen) — Karte oder GCash' },
  { icon: '🧺', en: 'Sari-sari stores and markets — cash, some GCash',                   de: 'Sari-Sari-Läden und Märkte — bar, teils GCash' },
  { icon: '🚍', en: 'Jeepneys and tricycles — cash (some modern jeepneys take beep cards)', de: 'Jeepneys und Tricycles — bar (manche modernen Jeepneys nehmen beep-Karten)' },
];

export default function PhilippinesGuideHubPage({ params }: { params: { locale: string } }) {
  setRequestLocale(params.locale);
  const locale = params.locale === 'de' ? 'de' : 'en';
  return (
    <>
      <Script id="json-ld-philippines-hub" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(JSON_LD_ARTICLE) }} />
      <PageContent locale={locale} />
    </>
  );
}

function PageContent({ locale }: { locale: 'en' | 'de' }) {
  const facts = QUICK_FACTS(locale);
  const subPages = locale === 'de' ? SUB_PAGES_DE : SUB_PAGES;
  const de = locale === 'de';

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-16">

      <Breadcrumb
        items={[
          { label: 'Home', href: '/' },
          { label: 'Guides', href: '/guides' },
          { label: de ? 'Philippinen' : 'Philippines' },
        ]}
      />

      {/* ── Hero ─────────────────────────────────────────────────────────── */}
      <section className="text-center space-y-6">
        <div className="inline-flex items-center gap-2 text-sm font-medium px-4 py-1.5 rounded-full border" style={{ backgroundColor: '#eff6ff', color: '#0038A8', borderColor: '#bfdbfe' }}>
          <Flag code="ph" /> {de ? 'Aktualisiert Dezember 2026' : 'Updated December 2026'}
        </div>
        <h1 className="text-4xl sm:text-5xl font-bold text-slate-900 tracking-tight">
          {de ? 'Auf den Philippinen bezahlen als Tourist' : 'Paying in the Philippines as a Tourist'}
        </h1>
        <p className="text-lg sm:text-xl text-slate-500 max-w-2xl mx-auto">
          {de
            ? 'GCash, Maya und QR Ph — wie bargeldloses Bezahlen wirklich funktioniert'
            : 'GCash, Maya and QR Ph — how cashless payments really work'}
        </p>
      </section>

      {/* ── Quick Facts ──────────────────────────────────────────────────── */}
      <section className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        {facts.map(({ icon, value, note, label }) => (
          <div key={label} className="bg-white border border-slate-100 rounded-2xl p-5 text-center shadow-sm">
            <div className="text-3xl mb-2">{icon}</div>
            <div className="text-lg font-bold text-slate-900">{value}</div>
            {note && <div className="text-xs text-slate-400 mt-0.5">{note}</div>}
            <div className="text-sm text-slate-500 mt-0.5">{label}</div>
          </div>
        ))}
      </section>

      {/* ── Reality-Check Banner ─────────────────────────────────────────── */}
      <section className="bg-amber-50 border border-amber-200 rounded-2xl p-6 sm:p-8 text-center space-y-3">
        <p className="text-xl font-bold text-amber-800">
          ⚠️ {de ? 'Die Philippinen sind App-und-Bargeld, nicht Karten-first' : 'The Philippines is app-and-cash, not card-first'}
        </p>
        <p className="text-amber-700 max-w-2xl mx-auto">
          {de
            ? 'GCash ist überall — aber der Zugang für Touristen variiert. Karten funktionieren in Malls, Hotels und Ketten; Bargeld ist unverzichtbar für Jeepneys, Sari-Sari-Läden und Märkte. Grenzüberschreitender QR existiert, ist aber noch begrenzt.'
            : 'GCash is everywhere — but tourist access varies. Cards work in malls, hotels and chains; cash is essential for jeepneys, sari-sari stores and markets. Cross-border QR exists but is still limited.'}
        </p>
      </section>

      {/* ── In This Guide ────────────────────────────────────────────────── */}
      <section className="space-y-5">
        <h2 className="text-2xl sm:text-3xl font-bold text-slate-900">{de ? 'In diesem Guide' : 'In This Guide'}</h2>
        <SubPageGrid pages={subPages} />
      </section>

      {/* ── Payment Landscape ────────────────────────────────────────────── */}
      <section className="space-y-4">
        <h2 className="text-2xl sm:text-3xl font-bold text-slate-900">
          {de ? 'Die philippinische Zahlungslandschaft' : 'The Philippine Payment Landscape'}
        </h2>
        <div className="text-slate-600 leading-relaxed text-[15px] space-y-3">
          {de ? (
            <>
              <p>
                <strong>GCash</strong> ist die dominierende E-Wallet der Philippinen mit über 90 Millionen
                Nutzern. Damit bezahlt man per QR, schickt Geld, begleicht Rechnungen und kauft online ein —
                für viele Filipinos ist GCash das eigentliche Konto.
              </p>
              <p>
                <strong>Maya</strong> (früher PayMaya) ist die starke Nummer zwei und kombiniert Wallet,
                digitale Bank und Karten.
              </p>
              <p>
                Dahinter steht <strong>QR Ph</strong>, der nationale QR-Standard der Zentralbank{' '}
                <strong>BSP (Bangko Sentral ng Pilipinas)</strong>. QR Ph ist über InstaPay
                interoperabel: Ein einziger QR-Code funktioniert mit GCash, Maya und Banking-Apps. Große
                Banken wie BPI, BDO, UnionBank, Metrobank und Landbank unterstützen QR Ph.
              </p>
              <p>
                <strong>Bargeld</strong> bleibt außerhalb der Städte zentral: Jeepneys, Tricycles und die
                kleinen Sari-Sari-Läden an jeder Ecke laufen überwiegend bar.
              </p>
              <p>
                <strong>Ehrlich zum grenzüberschreitenden QR:</strong> Verbindungen zu anderen Ländern sind
                im Aufbau, aber noch nicht so zuverlässig wie in Thailand oder Singapur. Verlass dich nicht
                auf die App aus deinem Heimatland.
              </p>
            </>
          ) : (
            <>
              <p>
                <strong>GCash</strong> is the Philippines&apos; dominant e-wallet with 90M+ users. People
                use it to pay by QR, send money, pay bills and shop online — for many Filipinos, GCash is
                their main account.
              </p>
              <p>
                <strong>Maya</strong> (formerly PayMaya) is the strong number two, combining a wallet, a
                digital bank and cards.
              </p>
              <p>
                Behind them sits <strong>QR Ph</strong>, the national QR standard of the central bank,{' '}
                <strong>BSP (Bangko Sentral ng Pilipinas)</strong>. QR Ph is interoperable via InstaPay:
                one QR code works across GCash, Maya and banking apps. Major banks such as BPI, BDO,
                UnionBank, Metrobank and Landbank support QR Ph.
              </p>
              <p>
                <strong>Cash</strong> is still central outside the cities: jeepneys, tricycles and the
                small sari-sari stores on every corner run mostly on cash.
              </p>
              <p>
                <strong>Honestly on cross-border QR:</strong> links with other countries are developing,
                but they&apos;re not yet as reliable as in Thailand or Singapore. Don&apos;t rely on your
                home-country app.
              </p>
            </>
          )}
        </div>
        <p className="text-sm">
          <Link href="/qr-ph" className="text-blue-700 font-medium hover:underline">
            {de ? 'Mehr über den QR-Ph-Standard →' : 'More about the QR Ph standard →'}
          </Link>
        </p>
      </section>

      {/* ── Can Tourists Use GCash / QR Ph? ──────────────────────────────── */}
      <section className="space-y-4">
        <h2 className="text-2xl sm:text-3xl font-bold text-slate-900">
          {de ? 'Können Touristen GCash / QR Ph nutzen?' : 'Can Tourists Use GCash / QR Ph?'}
        </h2>
        <div className="text-slate-600 leading-relaxed text-[15px] space-y-3">
          {de ? (
            <>
              <p>
                Vollwertiges GCash oder Maya setzte bisher eine philippinische Handynummer und eine
                Identitätsprüfung voraus. Der Zugang für Touristen wurde erweitert — prüfe aber die aktuellen
                Voraussetzungen in der App, bevor du dich darauf verlässt.
              </p>
              <p>
                Manche ausländischen Nummern oder Ausweise lassen sich mit Einschränkungen registrieren; die
                Anforderungen an die Verifizierung ändern sich. Das funktioniert für Touristen zuverlässig:
              </p>
            </>
          ) : (
            <>
              <p>
                Full GCash or Maya has historically required a Philippine mobile number and identity
                verification. Tourist access has been expanding — but check the current eligibility in the
                app before relying on it.
              </p>
              <p>
                Some foreign numbers or IDs can register with limits, and verification requirements change.
                This is what reliably works for tourists:
              </p>
            </>
          )}
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {TOURIST_OPTIONS.map((o) => {
            const [title, text] = de ? o.de : o.en;
            return (
              <div key={title} className="bg-white border border-slate-100 rounded-xl p-4 shadow-sm text-sm space-y-1">
                <p className="font-semibold text-slate-800">{o.icon} {title}</p>
                <p className="text-slate-600">{text}</p>
              </div>
            );
          })}
        </div>
        <p className="text-sm text-slate-500">
          {de
            ? 'Grenzüberschreitender QR: begrenzt. Falls deine heimische App QR Ph unterstützt, dann nur bei teilnehmenden Händlern — eine Karte ist der zuverlässige Plan B.'
            : "Cross-border QR: limited. If your home app supports QR Ph at all, it's only at participating merchants — a card is the reliable fallback."}
        </p>
        <p className="text-sm">
          <Link href="/guides/philippines/philippines-tourist-payment-guide" className="text-blue-700 font-medium hover:underline">
            {de ? 'Vollständigen Touristen-Guide lesen →' : 'Read the full tourist guide →'}
          </Link>
        </p>
      </section>

      {/* ── Where Accepted ───────────────────────────────────────────────── */}
      <section className="space-y-5">
        <h2 className="text-2xl sm:text-3xl font-bold text-slate-900">
          {de ? 'Wo QR Ph / GCash akzeptiert wird' : 'Where QR Ph / GCash is Accepted'}
        </h2>
        <p className="text-slate-600 leading-relaxed text-[15px]">
          {de
            ? 'In Städten begegnet dir der QR-Ph-Code an vielen Kassen — von der Mall bis zur Fast-Food-Kette. Je kleiner und mobiler der Händler, desto eher brauchst du Bargeld:'
            : 'In cities you will see QR Ph codes at many counters — from malls to fast-food chains. The smaller and more mobile the vendor, the more likely you need cash:'}
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {WHERE_ACCEPTED.map(({ icon, en, de: deText }) => (
            <div key={en} className="flex items-center gap-3 bg-white border border-slate-100 rounded-xl p-4 shadow-sm">
              <span className="text-2xl flex-shrink-0">{icon}</span>
              <span className="text-sm text-slate-700 font-medium">{de ? deText : en}</span>
            </div>
          ))}
        </div>
      </section>

      {/* ── Amount converter CTA ─────────────────────────────────────────── */}
      <section className="rounded-2xl p-6 sm:p-8 text-center space-y-3" style={{ backgroundColor: '#eff6ff', border: '1px solid #bfdbfe' }}>
        <p className="font-semibold text-lg" style={{ color: '#1e3a8a' }}>
          {de ? 'Bist du Händler oder empfängst Zahlungen auf den Philippinen?' : 'Are you a merchant or receiving payments in the Philippines?'}
        </p>
        <p className="text-sm text-slate-600">
          {de
            ? 'Wir erstellen keine QR-Ph-Codes von Grund auf — deine Bank oder dein E-Wallet stellt sie aus (in GCash oder Maya: „Receive“ / „My QR“). Unser Tool fügt deinem vorhandenen Code einen festen Betrag hinzu. Teste zuerst mit einem kleinen Betrag.'
            : 'We don\'t create QR Ph codes from scratch — your bank or e-wallet issues them (in GCash or Maya: "Receive" / "My QR"). Our tool adds a fixed amount to the code you already have. Test with a small amount first.'}
        </p>
        <Link
          href="/qr-ph/generator"
          className="inline-flex items-center gap-2 px-6 py-3 text-white font-semibold rounded-xl shadow-sm transition-colors"
          style={{ backgroundColor: '#0038A8' }}
        >
          {de ? 'Betrag zu deinem QR Ph hinzufügen →' : 'Add an amount to your QR Ph →'}
        </Link>
      </section>

      {/* ── Related Guides ───────────────────────────────────────────────── */}
      <section className="space-y-5">
        <h2 className="text-2xl sm:text-3xl font-bold text-slate-900">{de ? 'Weitere Reiseguides' : 'Related Guides'}</h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {[
            { flag: 'th', name: de ? 'Bezahlen in Thailand 🇹🇭' : 'Paying in Thailand 🇹🇭',     href: '/guides/thailand' },
            { flag: 'id', name: de ? 'Bezahlen in Indonesien 🇮🇩' : 'Paying in Indonesia 🇮🇩', href: '/guides/indonesia' },
            { flag: 'sg', name: de ? 'Bezahlen in Singapur 🇸🇬' : 'Paying in Singapore 🇸🇬',   href: '/guides/singapore' },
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
