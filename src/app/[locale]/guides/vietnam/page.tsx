import type { Metadata } from 'next';
import Script from 'next/script';
import { setRequestLocale } from 'next-intl/server';
import { Link } from '@/i18n/navigation';
import Breadcrumb from '@/components/ui/Breadcrumb';
import SubPageGrid from '@/components/ui/SubPageGrid';
import type { SubPage } from '@/components/ui/SubPageGrid';
import { buildAlternates, buildOpenGraph, buildTwitterCard } from '@/lib/seo';

const TITLE_EN = 'Paying in Vietnam as a Tourist 2026 – VietQR, MoMo & Cash Guide';
const TITLE_DE = 'In Vietnam bezahlen als Tourist 2026 – VietQR, MoMo & Bargeld';
const DESC_EN =
  "Complete guide to paying in Vietnam. VietQR bank transfers dominate locally, MoMo leads e-wallets, and cash rules street food. Here's what works for tourists.";
const DESC_DE =
  'Der komplette Guide zum Bezahlen in Vietnam. VietQR-Banküberweisungen dominieren im Alltag, MoMo führt bei den E-Wallets, und beim Streetfood regiert Bargeld. Das funktioniert für Touristen.';

export async function generateMetadata({ params }: { params: { locale: string } }): Promise<Metadata> {
  const { locale } = params;
  const title = locale === 'de' ? TITLE_DE : TITLE_EN;
  const description = locale === 'de' ? DESC_DE : DESC_EN;
  return {
    title: `${title} | QRPayHub`,
    description,
    keywords: [
      'paying in vietnam tourist',
      'vietqr tourist',
      'momo tourist vietnam',
      'vietnam cash or card',
      'vietnam payment methods',
      'vietnam cashless travel',
    ],
    robots: { index: true, follow: true },
    alternates: buildAlternates(locale, '/guides/vietnam'),
    openGraph: buildOpenGraph(locale, '/guides/vietnam', title, description),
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
  mainEntityOfPage: { '@type': 'WebPage', '@id': 'https://qrpayhub.com/en/guides/vietnam' },
  breadcrumb: {
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home',    item: 'https://qrpayhub.com/en' },
      { '@type': 'ListItem', position: 2, name: 'Guides',  item: 'https://qrpayhub.com/en/guides' },
      { '@type': 'ListItem', position: 3, name: 'Vietnam', item: 'https://qrpayhub.com/en/guides/vietnam' },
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
  { icon: '📖', title: 'How to Use VietQR',              description: 'Scan to transfer, receive with your own QR',   href: '/guides/vietnam/how-to-use-vietqr' },
  { icon: '🌍', title: 'Vietnam Tourist Payment Guide',  description: 'The honest guide for international visitors',  href: '/guides/vietnam/vietnam-tourist-payment-guide' },
  { icon: '📱', title: 'VietQR Explained',               description: 'How the NAPAS QR standard works',              href: '/guides/vietnam/vietqr-explained',          comingSoon: true },
  { icon: '👛', title: 'MoMo & ZaloPay for Tourists',    description: 'What the big e-wallets mean for visitors',     href: '/guides/vietnam/momo-zalopay-for-tourists', comingSoon: true },
  { icon: '🤳', title: 'VietQR for Foreigners',          description: 'Bank accounts, requirements and alternatives', href: '/guides/vietnam/vietqr-for-foreigners',     comingSoon: true },
  { icon: '✈️', title: 'Cashless Travel Vietnam',        description: 'From Hanoi to the Mekong with less cash',      href: '/guides/vietnam/cashless-travel-vietnam',   comingSoon: true },
  { icon: '📷', title: 'Scan a VietQR Code',             description: 'Scan and pay step by step',                    href: '/guides/vietnam/scan-vietqr-code',          comingSoon: true },
];

const SUB_PAGES_DE: SubPage[] = [
  { ...SUB_PAGES[0], title: 'Wie man VietQR benutzt',         description: 'Scannen und überweisen, mit eigenem QR empfangen' },
  { ...SUB_PAGES[1], title: 'Vietnam Reise-Zahlungsguide',    description: 'Der ehrliche Guide für internationale Besucher' },
  { ...SUB_PAGES[2], title: 'VietQR erklärt',                 description: 'Wie der NAPAS-QR-Standard funktioniert' },
  { ...SUB_PAGES[3], title: 'MoMo & ZaloPay für Touristen',   description: 'Was die großen E-Wallets für Besucher bedeuten' },
  { ...SUB_PAGES[4], title: 'VietQR für Ausländer',           description: 'Bankkonto, Voraussetzungen und Alternativen' },
  { ...SUB_PAGES[5], title: 'Bargeldlos reisen',              description: 'Von Hanoi bis zum Mekong mit weniger Bargeld' },
  { ...SUB_PAGES[6], title: 'VietQR-Code scannen',            description: 'Scannen und bezahlen Schritt für Schritt' },
];

const QUICK_FACTS = (locale: 'en' | 'de') => [
  { icon: '💳', value: 'VietQR',                        note: locale === 'de' ? '+ MoMo / ZaloPay (E-Wallets)' : '+ MoMo / ZaloPay (e-wallets)',            label: locale === 'de' ? 'Hauptsystem' : 'Main System' },
  { icon: '📱', value: 'MoMo · ZaloPay · Banken',       note: locale === 'de' ? 'Vietcombank, BIDV, Techcombank' : 'Vietcombank, BIDV, Techcombank',      label: locale === 'de' ? 'Top-Apps' : 'Top Apps' },
  { icon: '🌍', value: locale === 'de' ? 'Begrenzt' : 'Limited', note: locale === 'de' ? 'Link zu PromptPay (TH); weitere im Aufbau' : 'PromptPay (TH) link; others developing', label: locale === 'de' ? 'Grenzüberschreitend' : 'Cross-border' },
  { icon: '💰', value: '₫ VND',                         note: locale === 'de' ? 'Vietnamesischer Đồng' : 'Vietnamese Dong',                                 label: locale === 'de' ? 'Währung' : 'Currency' },
];

const TOURIST_OPTIONS = [
  {
    icon: '💳',
    en: ['Contactless Visa/Mastercard', 'Hotels, malls, bigger restaurants and tour operators.'],
    de: ['Kontaktlose Visa/Mastercard', 'Hotels, Malls, größere Restaurants und Tourveranstalter.'],
  },
  {
    icon: '💵',
    en: ['Cash (dong)', 'Street food, markets, taxis, small vendors and tips.'],
    de: ['Bargeld (Đồng)', 'Streetfood, Märkte, Taxis, kleine Händler und Trinkgeld.'],
  },
  {
    icon: '🏧',
    en: ['ATM withdrawals', 'Widely available in cities — expect fees and per-withdrawal caps.'],
    de: ['Abhebungen am Geldautomaten', 'In Städten weit verbreitet — mit Gebühren und Höchstbeträgen pro Abhebung rechnen.'],
  },
];

const WHERE_CASHLESS = [
  { icon: '🏬', en: 'Malls & chains (Vincom, Lotte) — cards + VietQR',          de: 'Malls & Ketten (Vincom, Lotte) — Karte + VietQR' },
  { icon: '🏪', en: 'Convenience stores (Circle K, WinMart) — cards + QR',      de: 'Convenience Stores (Circle K, WinMart) — Karte + QR' },
  { icon: '🛵', en: 'Grab / Be / Gojek — card or wallet',                        de: 'Grab / Be / Gojek — Karte oder Wallet' },
  { icon: '🍜', en: 'Street food & markets — cash',                              de: 'Streetfood & Märkte — bar' },
  { icon: '🏨', en: 'Hotels & tour operators — cards',                           de: 'Hotels & Tourveranstalter — Karte' },
  { icon: '☕', en: 'City cafés & restaurants — cards + VietQR',                 de: 'Cafés & Restaurants in der Stadt — Karte + VietQR' },
];

export default function VietnamGuideHubPage({ params }: { params: { locale: string } }) {
  setRequestLocale(params.locale);
  const locale = params.locale === 'de' ? 'de' : 'en';
  return (
    <>
      <Script id="json-ld-vietnam-hub" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(JSON_LD_ARTICLE) }} />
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
          { label: 'Vietnam' },
        ]}
      />

      {/* ── Hero ─────────────────────────────────────────────────────────── */}
      <section className="text-center space-y-6">
        <div className="inline-flex items-center gap-2 text-sm font-medium px-4 py-1.5 rounded-full border" style={{ backgroundColor: '#fef2f2', color: '#DA251D', borderColor: '#fecaca' }}>
          <Flag code="vn" /> {de ? 'Aktualisiert Dezember 2026' : 'Updated December 2026'}
        </div>
        <h1 className="text-4xl sm:text-5xl font-bold text-slate-900 tracking-tight">
          {de ? 'In Vietnam bezahlen als Tourist' : 'Paying in Vietnam as a Tourist'}
        </h1>
        <p className="text-lg sm:text-xl text-slate-500 max-w-2xl mx-auto">
          {de
            ? 'VietQR, MoMo und Bargeld — wie Bezahlen in Vietnam wirklich funktioniert'
            : 'VietQR, MoMo and cash — how payments really work in Vietnam'}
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
          ⚠️ {de ? 'Vietnam ist Bargeld-und-Banküberweisung, nicht Karten-first' : 'Vietnam is cash-and-bank-transfer, not card-first'}
        </p>
        <p className="text-amber-700 max-w-2xl mx-auto">
          {de
            ? 'VietQR-Banküberweisungen sind für Einheimische überall — brauchen aber ein vietnamesisches Bankkonto. MoMo führt bei den E-Wallets, verlangt aber eine lokale Verifizierung. Für Touristen: Karten funktionieren in Städten und Hotels, und Bargeld ist unverzichtbar für Streetfood, Märkte und kleine Händler.'
            : 'VietQR bank transfers are everywhere for locals, but need a Vietnamese bank account. MoMo leads e-wallets but needs local verification. For tourists: cards work in cities and hotels, and cash is essential for street food, markets and small vendors.'}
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
          {de ? 'Die vietnamesische Zahlungslandschaft' : 'The Vietnamese Payment Landscape'}
        </h2>
        <div className="text-slate-600 leading-relaxed text-[15px] space-y-3">
          {de ? (
            <>
              <p>
                <strong>VietQR</strong> ist der nationale QR-Standard für Banküberweisungen, betrieben von{' '}
                <strong>NAPAS</strong>, dem nationalen Zahlungsnetz Vietnams, und seit 2022 breit ausgerollt.
                Ein VietQR-Code enthält die Bank des Empfängers (als sechsstellige <strong>BIN</strong>) und
                seine Kontonummer, optional auch Betrag und Verwendungszweck. Scannt man ihn mit einer
                Banking-App, ist die Überweisung sofort vorausgefüllt.
              </p>
              <p>
                VietQR ist enorm verbreitet: Vom Kaffeestand bis zum Restaurant hängen ausgedruckte Codes an
                der Kasse. Selbst erstellte VietQR-Codes sind in Vietnam völlig normal — viele Händler drucken
                einfach den Code ihres Bankkontos aus.
              </p>
              <p>
                <strong>MoMo</strong> ist die dominierende E-Wallet mit rund 31 Millionen Nutzern — für
                QR-Zahlungen, Überweisungen und Rechnungen. <strong>ZaloPay</strong> ist die starke Nummer
                zwei und profitiert vom Zalo-Messenger-Ökosystem.
              </p>
              <p>
                Praktisch alle großen Banken unterstützen VietQR, darunter <strong>Vietcombank, BIDV,
                Agribank, Techcombank, MB und VPBank</strong>.
              </p>
              <p>
                <strong>Bargeld</strong> bleibt trotzdem zentral: Streetfood, Märkte, Taxis und kleine Läden
                laufen häufig bar — besonders außerhalb der Großstädte.
              </p>
              <p>
                <strong>Ehrlich zum grenzüberschreitenden QR:</strong> Es gibt eine Verbindung mit Thailands
                PromptPay, weitere Verknüpfungen sind im Aufbau. Für die meisten Touristen ist
                grenzüberschreitender QR aber noch begrenzt — verlass dich nicht auf die App aus deinem
                Heimatland.
              </p>
            </>
          ) : (
            <>
              <p>
                <strong>VietQR</strong> is the national bank-transfer QR standard, run by{' '}
                <strong>NAPAS</strong>, Vietnam&apos;s national payment network, and rolled out widely since
                2022. A VietQR code contains the recipient&apos;s bank (as a six-digit <strong>BIN</strong>) and
                their account number, optionally also an amount and description. Scan it with a banking app and
                the transfer is prefilled instantly.
              </p>
              <p>
                VietQR is hugely popular: from coffee stalls to restaurants, printed codes sit at the counter.
                Self-generated VietQR codes are completely normal in Vietnam — many merchants simply print the
                code of their bank account.
              </p>
              <p>
                <strong>MoMo</strong> is the dominant e-wallet with around 31 million users — for QR payments,
                transfers and bills. <strong>ZaloPay</strong> is the strong number two, powered by the Zalo
                messenger ecosystem.
              </p>
              <p>
                Practically every major bank supports VietQR, including <strong>Vietcombank, BIDV, Agribank,
                Techcombank, MB and VPBank</strong>.
              </p>
              <p>
                <strong>Cash</strong> is still central: street food, markets, taxis and small shops often run on
                cash — especially outside the big cities.
              </p>
              <p>
                <strong>Honestly on cross-border QR:</strong> a link with Thailand&apos;s PromptPay exists, and
                other links are developing. For most tourists, though, cross-border QR is still limited —
                don&apos;t rely on your home-country app.
              </p>
            </>
          )}
        </div>
        <p className="text-sm">
          <Link href="/vietqr" className="text-blue-700 font-medium hover:underline">
            {de ? 'Mehr über den VietQR-Standard →' : 'More about the VietQR standard →'}
          </Link>
        </p>
      </section>

      {/* ── Can Tourists Use VietQR / MoMo? ──────────────────────────────── */}
      <section className="space-y-4">
        <h2 className="text-2xl sm:text-3xl font-bold text-slate-900">
          {de ? 'Können Touristen VietQR / MoMo nutzen?' : 'Can Tourists Use VietQR / MoMo?'}
        </h2>
        <div className="text-slate-600 leading-relaxed text-[15px] space-y-3">
          {de ? (
            <>
              <p>
                <strong>VietQR</strong> ist eine Banküberweisung. Zum Empfangen braucht man ein vietnamesisches
                Bankkonto — und als Zahler eine vietnamesische Banking-App. Beides steht Kurzzeit-Touristen in
                der Regel nicht zur Verfügung.
              </p>
              <p>
                <strong>MoMo</strong> und <strong>ZaloPay</strong> brauchen eine Verknüpfung mit einem
                vietnamesischen Bankkonto und eine Identitätsprüfung. Für Touristen ist das im Allgemeinen
                nicht möglich — prüfe die aktuellen Voraussetzungen in der App, falls sich etwas ändert.
              </p>
              <p>Das funktioniert für Touristen zuverlässig:</p>
            </>
          ) : (
            <>
              <p>
                <strong>VietQR</strong> is a bank transfer. To receive, you need a Vietnamese bank account — and
                to pay, a Vietnamese banking app. Neither is usually available to short-term tourists.
              </p>
              <p>
                <strong>MoMo</strong> and <strong>ZaloPay</strong> need a link to a Vietnamese bank account and
                identity verification. That&apos;s generally not available to tourists — check current
                eligibility in the app in case it changes.
              </p>
              <p>This is what reliably works for tourists:</p>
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
            ? 'Grenzüberschreitender QR: begrenzt. Falls deine heimische App in Vietnam funktioniert, dann nur bei teilnehmenden Händlern — eine Karte ist der zuverlässige Plan B.'
            : "Cross-border QR: limited. If your home app works in Vietnam at all, it's only at participating merchants — a card is the reliable fallback."}
        </p>
        <p className="text-sm">
          <Link href="/guides/vietnam/vietnam-tourist-payment-guide" className="text-blue-700 font-medium hover:underline">
            {de ? 'Vollständigen Touristen-Guide lesen →' : 'Read the full tourist guide →'}
          </Link>
        </p>
      </section>

      {/* ── Where Cashless Works ─────────────────────────────────────────── */}
      <section className="space-y-5">
        <h2 className="text-2xl sm:text-3xl font-bold text-slate-900">
          {de ? 'Wo bargeldlos funktioniert' : 'Where Cashless Works in Vietnam'}
        </h2>
        <p className="text-slate-600 leading-relaxed text-[15px]">
          {de
            ? 'In Hanoi und Ho-Chi-Minh-Stadt zahlst du in Malls, Ketten und Hotels problemlos mit Karte, und VietQR-Codes hängen an vielen Kassen. Je kleiner und mobiler der Händler, desto eher brauchst du Bargeld:'
            : 'In Hanoi and Ho Chi Minh City you can pay by card in malls, chains and hotels, and VietQR codes sit at many counters. The smaller and more mobile the vendor, the more likely you need cash:'}
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {WHERE_CASHLESS.map(({ icon, en, de: deText }) => (
            <div key={en} className="flex items-center gap-3 bg-white border border-slate-100 rounded-xl p-4 shadow-sm">
              <span className="text-2xl flex-shrink-0">{icon}</span>
              <span className="text-sm text-slate-700 font-medium">{de ? deText : en}</span>
            </div>
          ))}
        </div>
      </section>

      {/* ── Generator CTA ────────────────────────────────────────────────── */}
      <section className="rounded-2xl p-6 sm:p-8 text-center space-y-3" style={{ backgroundColor: '#fef2f2', border: '1px solid #fecaca' }}>
        <p className="font-semibold text-lg" style={{ color: '#7f1d1d' }}>
          {de ? 'Du hast ein vietnamesisches Bankkonto?' : 'Have a Vietnamese bank account?'}
        </p>
        <p className="text-sm text-slate-600">
          {de
            ? 'Erstelle einen VietQR-Code für dein Konto, damit andere dir direkt per Banking-App überweisen können.'
            : 'Create a VietQR code for your account so others can transfer to you straight from their banking app.'}
        </p>
        <Link
          href="/vietqr/generator"
          className="inline-flex items-center gap-2 px-6 py-3 text-white font-semibold rounded-xl shadow-sm transition-colors"
          style={{ backgroundColor: '#DA251D' }}
        >
          {de ? 'VietQR-Code erstellen →' : 'Generate your VietQR code →'}
        </Link>
      </section>

      {/* ── Related Guides ───────────────────────────────────────────────── */}
      <section className="space-y-5">
        <h2 className="text-2xl sm:text-3xl font-bold text-slate-900">{de ? 'Weitere Reiseguides' : 'Related Guides'}</h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {[
            { flag: 'th', name: de ? 'Bezahlen in Thailand 🇹🇭' : 'Paying in Thailand 🇹🇭',             href: '/guides/thailand' },
            { flag: 'id', name: de ? 'Bezahlen in Indonesien 🇮🇩' : 'Paying in Indonesia 🇮🇩',         href: '/guides/indonesia' },
            { flag: 'ph', name: de ? 'Bezahlen auf den Philippinen 🇵🇭' : 'Paying in the Philippines 🇵🇭', href: '/guides/philippines' },
          ].map(({ flag, name, href }) => (
            <Link
              key={flag}
              href={href as `/${string}`}
              className="relative bg-white border border-slate-100 rounded-2xl p-5 hover:shadow-md hover:border-red-100 hover:-translate-y-0.5 transition-all duration-200 flex items-center gap-3"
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
