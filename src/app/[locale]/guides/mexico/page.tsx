import type { Metadata } from 'next';
import Script from 'next/script';
import { setRequestLocale } from 'next-intl/server';
import { Link } from '@/i18n/navigation';
import Breadcrumb from '@/components/ui/Breadcrumb';
import SubPageGrid from '@/components/ui/SubPageGrid';
import type { SubPage } from '@/components/ui/SubPageGrid';
import { buildAlternates, buildOpenGraph, buildTwitterCard } from '@/lib/seo';

const TITLE_EN = 'Paying in Mexico as a Tourist 2026 – Cards, Mercado Pago & CoDi';
const TITLE_DE = 'In Mexiko bezahlen als Tourist 2026 – Karten, Mercado Pago & CoDi';
const DESC_EN =
  "Complete guide to paying in Mexico as a tourist. Cards work almost everywhere, Mercado Pago QR is widespread, and CoDi is the official (if niche) QR system. Here's what actually works.";
const DESC_DE =
  'Der komplette Guide zum Bezahlen in Mexiko als Tourist. Karten funktionieren fast überall, Mercado Pago QR ist weit verbreitet und CoDi ist das offizielle (aber wenig genutzte) QR-System. Das funktioniert wirklich.';

export async function generateMetadata({ params }: { params: { locale: string } }): Promise<Metadata> {
  const { locale } = params;
  const title = locale === 'de' ? TITLE_DE : TITLE_EN;
  const description = locale === 'de' ? DESC_DE : DESC_EN;
  return {
    title: `${title} | QRPayHub`,
    description,
    keywords: [
      'paying in mexico tourist',
      'mexico payment methods tourist',
      'mercado pago tourist',
      'codi mexico tourist',
      'mexico cards or cash',
      'mexico cashless travel',
    ],
    robots: { index: true, follow: true },
    alternates: buildAlternates(locale, '/guides/mexico'),
    openGraph: buildOpenGraph(locale, '/guides/mexico', title, description),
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
  mainEntityOfPage: { '@type': 'WebPage', '@id': 'https://qrpayhub.com/en/guides/mexico' },
  breadcrumb: {
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home',   item: 'https://qrpayhub.com/en' },
      { '@type': 'ListItem', position: 2, name: 'Guides', item: 'https://qrpayhub.com/en/guides' },
      { '@type': 'ListItem', position: 3, name: 'Mexico', item: 'https://qrpayhub.com/en/guides/mexico' },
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
  { icon: '📖', title: 'How to Pay in Mexico',            description: 'Cards, Mercado Pago, CoDi and cash — in practical order', href: '/guides/mexico/how-to-pay-in-mexico' },
  { icon: '🌍', title: 'Mexico Tourist Payment Guide',    description: 'The honest guide for international visitors',             href: '/guides/mexico/mexico-tourist-payment-guide' },
  { icon: '📱', title: 'CoDi Explained',                  description: "How Banxico's official QR system works",                  href: '/guides/mexico/codi-explained', },
  { icon: '💙', title: 'Mercado Pago for Tourists',       description: 'The most useful payment app for visitors',                href: '/guides/mexico/mercado-pago-for-tourists', },
  { icon: '✈️', title: 'Cashless Travel Mexico',          description: 'From Mexico City to Oaxaca with less cash',               href: '/guides/mexico/cashless-travel-mexico', },
  { icon: '🏖️', title: 'Cashless Travel Cancún & Riviera Maya', description: 'Paying in Cancún, Playa del Carmen and Tulum',      href: '/guides/mexico/cashless-travel-cancun', },
  { icon: '📷', title: 'Scan a QR Code in Mexico',        description: 'Mercado Pago and CoDi QR codes step by step',             href: '/guides/mexico/scan-qr-code-mexico', },
];

const SUB_PAGES_DE: SubPage[] = [
  { ...SUB_PAGES[0], title: 'Wie man in Mexiko bezahlt',          description: 'Karten, Mercado Pago, CoDi und Bargeld — in praktischer Reihenfolge' },
  { ...SUB_PAGES[1], title: 'Mexiko Reise-Zahlungsguide',         description: 'Der ehrliche Guide für internationale Besucher' },
  { ...SUB_PAGES[2], title: 'CoDi erklärt',                       description: 'Wie das offizielle QR-System der Banxico funktioniert' },
  { ...SUB_PAGES[3], title: 'Mercado Pago für Touristen',         description: 'Die nützlichste Bezahl-App für Besucher' },
  { ...SUB_PAGES[4], title: 'Bargeldlos reisen in Mexiko',        description: 'Von Mexiko-Stadt bis Oaxaca mit weniger Bargeld' },
  { ...SUB_PAGES[5], title: 'Bargeldlos in Cancún & Riviera Maya', description: 'Bezahlen in Cancún, Playa del Carmen und Tulum' },
  { ...SUB_PAGES[6], title: 'QR-Code in Mexiko scannen',          description: 'Mercado-Pago- und CoDi-QR-Codes Schritt für Schritt' },
];

const QUICK_FACTS = (locale: 'en' | 'de') => [
  { icon: '💳', value: locale === 'de' ? 'Karten + Mercado Pago' : 'Cards + Mercado Pago', note: locale === 'de' ? 'CoDi offiziell, aber Nische' : 'CoDi is official but niche', label: locale === 'de' ? 'Hauptsysteme' : 'Main Systems' },
  { icon: '📱', value: 'Mercado Pago · BBVA · Santander · Banorte', note: '',                                                                    label: locale === 'de' ? 'Top-Apps' : 'Top Apps' },
  { icon: '🌍', value: locale === 'de' ? 'Eingeschränkt' : 'Limited',  note: locale === 'de' ? 'CoDi ist rein national' : 'CoDi is domestic only',  label: locale === 'de' ? 'Grenzüberschreitend' : 'Cross-border' },
  { icon: '💰', value: '$ MXN', note: locale === 'de' ? 'Mexikanischer Peso' : 'Mexican Peso',                                                    label: locale === 'de' ? 'Währung' : 'Currency' },
];

const TOURIST_OPTIONS = [
  {
    icon: '💳',
    en: ['Contactless Visa/Mastercard', 'Accepted nearly everywhere in cities and tourist areas.'],
    de: ['Kontaktlose Visa/Mastercard', 'In Städten und Urlaubsregionen fast überall akzeptiert.'],
  },
  {
    icon: '📱',
    en: ['Mercado Pago', 'Register, add an international card, and pay at Mercado Pago QR merchants and online — check the current eligibility for foreign-card acceptance.'],
    de: ['Mercado Pago', 'Registrieren, internationale Karte hinterlegen und bei Mercado-Pago-QR-Händlern sowie online bezahlen — prüfe die aktuellen Voraussetzungen für ausländische Karten.'],
  },
  {
    icon: '💵',
    en: ['Cash (pesos)', 'Street food, markets, taxis and small towns.'],
    de: ['Bargeld (Pesos)', 'Streetfood, Märkte, Taxis und kleine Orte.'],
  },
];

const WHERE_CASHLESS = [
  { icon: '🏬', en: 'Malls and supermarkets (Walmart, Soriana, Chedraui) — cards', de: 'Einkaufszentren und Supermärkte (Walmart, Soriana, Chedraui) — Karte' },
  { icon: '🌮', en: 'Street tacos and markets — mostly cash',                       de: 'Taco-Stände und Märkte — meist bar' },
  { icon: '🏨', en: 'Hotels and resorts — cards',                                   de: 'Hotels und Resorts — Karte' },
  { icon: '🚕', en: 'Uber / DiDi — in the app (card)',                              de: 'Uber / DiDi — in der App (Karte)' },
  { icon: '🍽️', en: 'Restaurants in cities — cards, some Mercado Pago',             de: 'Restaurants in Städten — Karte, teils Mercado Pago' },
  { icon: '⛽', en: 'Pemex petrol stations — cards (sometimes cash preferred)',      de: 'Pemex-Tankstellen — Karte (teils lieber bar)' },
];

export default function MexicoGuideHubPage({ params }: { params: { locale: string } }) {
  setRequestLocale(params.locale);
  const locale = params.locale === 'de' ? 'de' : 'en';
  return (
    <>
      <Script id="json-ld-mexico-hub" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(JSON_LD_ARTICLE) }} />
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
          { label: locale === 'de' ? 'Mexiko' : 'Mexico' },
        ]}
      />

      {/* ── Hero ─────────────────────────────────────────────────────────── */}
      <section className="text-center space-y-6">
        <div className="inline-flex items-center gap-2 text-sm font-medium px-4 py-1.5 rounded-full border" style={{ backgroundColor: '#f0fdf4', color: '#006847', borderColor: '#bbf7d0' }}>
          <Flag code="mx" /> {locale === 'de' ? 'Aktualisiert Dezember 2026' : 'Updated December 2026'}
        </div>
        <h1 className="text-4xl sm:text-5xl font-bold text-slate-900 tracking-tight">
          {locale === 'de' ? 'In Mexiko bezahlen als Tourist' : 'Paying in Mexico as a Tourist'}
        </h1>
        <p className="text-lg sm:text-xl text-slate-500 max-w-2xl mx-auto">
          {locale === 'de'
            ? 'Karten, Mercado Pago und CoDi — was für Besucher wirklich funktioniert'
            : 'Cards, Mercado Pago and CoDi — what actually works for visitors'}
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
          ⚠️ {locale === 'de' ? 'Mexiko ist Karten-first, nicht QR-first' : 'Mexico is card-first, not QR-first'}
        </p>
        <p className="text-amber-700 max-w-2xl mx-auto">
          {locale === 'de'
            ? 'Anders als in Südostasien gibt es in Mexiko kein großes grenzüberschreitendes QR-Netzwerk. Für Touristen funktionieren kontaktlose Karten fast überall, und Mercado Pago ist die nützlichste App. CoDi ist zwar das offizielle QR-System, wird im Alltag aber wenig genutzt.'
            : 'Unlike Southeast Asia, Mexico has no big cross-border QR network. For tourists, contactless cards work almost everywhere, and Mercado Pago is the most useful app. CoDi exists as the official QR system but has low everyday adoption.'}
        </p>
      </section>

      {/* ── In This Guide ────────────────────────────────────────────────── */}
      <section className="space-y-5">
        <h2 className="text-2xl sm:text-3xl font-bold text-slate-900">
          {locale === 'de' ? 'In diesem Guide' : 'In This Guide'}
        </h2>
        <SubPageGrid pages={subPages} />
      </section>

      {/* ── Payment Landscape ────────────────────────────────────────────── */}
      <section className="space-y-4">
        <h2 className="text-2xl sm:text-3xl font-bold text-slate-900">
          {locale === 'de' ? 'Mexikos Zahlungslandschaft' : "Mexico's Payment Landscape"}
        </h2>
        <div className="text-slate-600 leading-relaxed text-[15px] space-y-3">
          {locale === 'de' ? (
            <>
              <p>
                <strong>Karten dominieren.</strong> Visa und Mastercard — zunehmend kontaktlos — werden
                in den meisten Geschäften, Restaurants, Hotels und Ketten akzeptiert. In Mexiko-Stadt,
                Guadalajara, Monterrey und den Urlaubsregionen kommst du mit Karte sehr weit.
              </p>
              <p>
                <strong>Mercado Pago</strong> gehört zu MercadoLibre, dem größten Fintech- und
                E-Commerce-Konzern Lateinamerikas, und ist in Mexiko enorm verbreitet. Die App bietet
                QR-Zahlungen im Laden, Online-Bezahlung und ein eigenes Konto. Viele kleinere Händler
                haben einen Mercado-Pago-QR oder ein Mercado-Pago-Kartenterminal an der Kasse. Auch
                Ausländer können die App mit internationaler Karte nutzen — wie gut das klappt, hängt
                von Karte und aktuellen Bedingungen ab.
              </p>
              <p>
                <strong>CoDi (Cobro Digital)</strong> wurde 2019 von der mexikanischen Zentralbank{' '}
                <strong>Banxico</strong> gestartet. Es nutzt QR-Codes und NFC und läuft über{' '}
                <strong>SPEI</strong>, Mexikos Echtzeit-Überweisungssystem. CoDi ist offiziell und in
                vielen Banking-Apps eingebaut, die tatsächliche Nutzung im Alltag ist aber gering
                geblieben. Als Tourist wirst du kaum darauf stoßen.
              </p>
              <p>
                <strong>DiMo (Dinero Móvil)</strong> startete 2023 als neueres Banxico-System für
                Überweisungen per Handynummer — ähnlich wie PIX in Brasilien. Es ergänzt CoDi und
                wächst noch.
              </p>
              <p>
                <strong>Bargeld (Pesos)</strong> bleibt wichtig: an Straßenständen, auf Märkten, in
                kleinen Orten und für Trinkgeld. Plane immer etwas Bargeld ein.
              </p>
            </>
          ) : (
            <>
              <p>
                <strong>Cards dominate.</strong> Visa and Mastercard — increasingly contactless — are
                accepted in most shops, restaurants, hotels and chains. In Mexico City, Guadalajara,
                Monterrey and the tourist regions, a card gets you a long way.
              </p>
              <p>
                <strong>Mercado Pago</strong> belongs to MercadoLibre, Latin America&apos;s largest
                fintech and e-commerce group, and is huge in Mexico. The app offers in-store QR
                payments, online checkout and its own account. Many smaller merchants have a Mercado
                Pago QR or a Mercado Pago card terminal at the counter. Foreigners can use the app with
                an international card too — how well that works depends on the card and current
                conditions.
              </p>
              <p>
                <strong>CoDi (Cobro Digital)</strong> was launched in 2019 by Mexico&apos;s central
                bank, <strong>Banxico</strong>. It uses QR codes and NFC and runs over{' '}
                <strong>SPEI</strong>, Mexico&apos;s real-time transfer system. CoDi is official and
                built into many banking apps, but everyday adoption has stayed low. As a tourist you
                will rarely come across it.
              </p>
              <p>
                <strong>DiMo (Dinero Móvil)</strong> launched in 2023 as Banxico&apos;s newer system
                for transfers by phone number — similar to PIX in Brazil. It complements CoDi and is
                still growing.
              </p>
              <p>
                <strong>Cash (pesos)</strong> is still important: at street stalls, in markets, in
                small towns and for tips. Always plan for some cash.
              </p>
            </>
          )}
        </div>
        <p className="text-sm">
          <Link href="/codi" className="text-blue-700 font-medium hover:underline">
            {locale === 'de' ? 'Mehr über den CoDi-Standard →' : 'More about the CoDi standard →'}
          </Link>
        </p>
      </section>

      {/* ── Can Tourists Use CoDi? ───────────────────────────────────────── */}
      <section className="space-y-4">
        <h2 className="text-2xl sm:text-3xl font-bold text-slate-900">
          {locale === 'de' ? 'Können Touristen CoDi nutzen?' : 'Can Tourists Use CoDi?'}
        </h2>
        <div className="text-slate-600 leading-relaxed text-[15px] space-y-3">
          {locale === 'de' ? (
            <>
              <p>
                <strong>Praktisch nein.</strong> CoDi setzt ein mexikanisches Bankkonto voraus, das
                für SPEI registriert ist — für Kurzzeit-Touristen ist das keine Option.
              </p>
              <p>
                Anders als in Singapur, Thailand oder Malaysia gibt es auch{' '}
                <strong>keinen nennenswerten grenzüberschreitenden QR-Weg</strong>, mit dem du per
                heimischer Banking-App mexikanische QR-Codes bezahlen könntest. Das nutzen Touristen
                stattdessen:
              </p>
            </>
          ) : (
            <>
              <p>
                <strong>Practically, no.</strong> CoDi requires a Mexican bank account enrolled in SPEI
                — not an option for short-term tourists.
              </p>
              <p>
                Unlike Singapore, Thailand or Malaysia, there is also{' '}
                <strong>no meaningful cross-border QR route</strong> that lets you pay Mexican QR codes
                with your home banking app. This is what tourists actually use:
              </p>
            </>
          )}
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {TOURIST_OPTIONS.map((o) => {
            const [title, text] = locale === 'de' ? o.de : o.en;
            return (
              <div key={title} className="bg-white border border-slate-100 rounded-xl p-4 shadow-sm text-sm space-y-1">
                <p className="font-semibold text-slate-800">{o.icon} {title}</p>
                <p className="text-slate-600">{text}</p>
              </div>
            );
          })}
        </div>
        <p className="text-sm">
          <Link href="/guides/mexico/mexico-tourist-payment-guide" className="text-blue-700 font-medium hover:underline">
            {locale === 'de' ? 'Vollständigen Touristen-Guide lesen →' : 'Read the full tourist guide →'}
          </Link>
        </p>
      </section>

      {/* ── Where Cashless ───────────────────────────────────────────────── */}
      <section className="space-y-5">
        <h2 className="text-2xl sm:text-3xl font-bold text-slate-900">
          {locale === 'de' ? 'Wo du in Mexiko bargeldlos bezahlen kannst' : 'Where You Can Pay Cashless in Mexico'}
        </h2>
        <p className="text-slate-600 leading-relaxed text-[15px]">
          {locale === 'de'
            ? 'Grob gilt: Je größer und formeller das Geschäft, desto sicherer klappt die Karte. Je kleiner und mobiler der Stand, desto eher brauchst du Pesos in bar.'
            : 'Roughly: the bigger and more formal the business, the safer a card is. The smaller and more mobile the stall, the more likely you need cash pesos.'}
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {WHERE_CASHLESS.map(({ icon, en, de }) => (
            <div key={en} className="flex items-center gap-3 bg-white border border-slate-100 rounded-xl p-4 shadow-sm">
              <span className="text-2xl flex-shrink-0">{icon}</span>
              <span className="text-sm text-slate-700 font-medium">{locale === 'de' ? de : en}</span>
            </div>
          ))}
        </div>
      </section>

      {/* ── Generator CTA ────────────────────────────────────────────────── */}
      <section className="rounded-2xl p-6 sm:p-8 text-center space-y-3" style={{ backgroundColor: '#f0fdf4', border: '1px solid #bbf7d0' }}>
        <p className="font-semibold text-lg" style={{ color: '#14532d' }}>
          {locale === 'de'
            ? 'Hast du ein mexikanisches Bankkonto oder bist Händler in Mexiko?'
            : 'Do you have a Mexican bank account or run a business in Mexico?'}
        </p>
        <p className="text-sm text-slate-600">
          {locale === 'de'
            ? 'Unser SPEI-/CLABE-Überweisungs-QR schreibt deine Kontodaten in einen QR-Code: Der Zahler liest sie und überweist manuell per SPEI. Kein offizieller CoDi-Code — und nichts für Touristen.'
            : 'Our SPEI / CLABE transfer QR puts your account details into a QR code: the payer reads them and transfers manually via SPEI. Not an official CoDi code — and not for tourists.'}
        </p>
        <Link
          href="/codi/generator"
          className="inline-flex items-center gap-2 px-6 py-3 text-white font-semibold rounded-xl shadow-sm transition-colors"
          style={{ backgroundColor: '#006847' }}
        >
          {locale === 'de' ? 'SPEI-/CLABE-Überweisungs-QR erstellen →' : 'Create a SPEI / CLABE transfer QR →'}
        </Link>
      </section>

      {/* ── Related Guides ───────────────────────────────────────────────── */}
      <section className="space-y-5">
        <h2 className="text-2xl sm:text-3xl font-bold text-slate-900">
          {locale === 'de' ? 'Weitere Reiseguides' : 'Related Guides'}
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {[
            { flag: 'br', name: locale === 'de' ? 'Bezahlen in Brasilien 🇧🇷' : 'Paying in Brazil 🇧🇷', href: '/guides/brazil' },
            { flag: 'in', name: locale === 'de' ? 'Bezahlen in Indien 🇮🇳' : 'Paying in India 🇮🇳',     href: '/guides/india' },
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
