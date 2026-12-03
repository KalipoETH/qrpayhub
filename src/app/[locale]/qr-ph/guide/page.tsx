import type { Metadata } from 'next';
import Script from 'next/script';
import { setRequestLocale } from 'next-intl/server';
import { Link } from '@/i18n/navigation';
import { buildAlternates } from '@/lib/seo';
import { qrPhGuideContent } from '@/content/qr-ph/guide';
import type { GuideContent } from '@/content/types';

export async function generateMetadata({ params }: { params: { locale: string } }): Promise<Metadata> {
  const { locale } = params;
  const content = qrPhGuideContent[locale as 'en' | 'de'] ?? qrPhGuideContent.en;
  return {
    title: `${content.title} | QRPayHub`,
    description: content.description,
    keywords: [
      'qr ph guide',
      'how qr ph works',
      'instapay qr code',
      'philippines payment guide',
      'gcash qr ph',
      'bsp qr standard',
      'ph instapay me',
    ],
    robots: { index: true, follow: true },
    alternates: buildAlternates(locale, '/qr-ph/guide'),
  };
}

const CODE_KINDS = [
  {
    kind: { en: 'Personal (P2P)', de: 'Privat (P2P)' },
    tag: '27',
    guid: 'com.p2pqrpay',
    issuedBy: { en: 'GCash, Maya or your bank app ("Receive" / "My QR")', de: 'GCash, Maya oder deine Bank-App („Receive“ / „My QR“)' },
    name: { en: 'Often masked, e.g. "JU*N D."', de: 'Oft maskiert, z. B. „JU*N D.“' },
  },
  {
    kind: { en: 'Merchant (P2M)', de: 'Händler (P2M)' },
    tag: '28',
    guid: 'ph.ppmi.p2m',
    issuedBy: { en: "The shop's acquiring bank or payment provider", de: 'Acquiring-Bank oder Zahlungsdienstleister des Geschäfts' },
    name: { en: 'Business name', de: 'Geschäftsname' },
  },
];

const EMV_TAGS = [
  { tag: '00',      value: '01',               required: true,  description: { en: 'Payload Format Indicator', de: 'Payload Format Indicator' } },
  { tag: '01',      value: '11',               required: false, description: { en: 'Point of Initiation (11 = static, 12 = with fixed amount)', de: 'Point of Initiation (11 = statisch, 12 = mit festem Betrag)' } },
  { tag: '27 / 28', value: '...',              required: true,  description: { en: 'Account template: 27 = personal (P2P), 28 = merchant (P2M)', de: 'Konto-Template: 27 = privat (P2P), 28 = Händler (P2M)' } },
  { tag: '› 00',    value: 'com.p2pqrpay',     required: true,  description: { en: 'Identifier: com.p2pqrpay (27) or ph.ppmi.p2m (28)', de: 'Kennung: com.p2pqrpay (27) oder ph.ppmi.p2m (28)' } },
  { tag: '› 01',    value: 'GXCHPHM2XXX',      required: true,  description: { en: 'BIC of the issuing bank / e-wallet (here: GCash)', de: 'BIC der ausgebenden Bank / des E-Wallets (hier: GCash)' } },
  { tag: '› 02…',   value: '…',                required: true,  description: { en: 'Account reference, set by the issuer', de: 'Kontoreferenz, vom Aussteller festgelegt' } },
  { tag: '52',      value: '6016',             required: true,  description: { en: 'Merchant Category Code', de: 'Händlerkategorie (MCC)' } },
  { tag: '53',      value: '608',              required: true,  description: { en: 'Currency (608 = PHP)', de: 'Währung (608 = PHP)' } },
  { tag: '54',      value: '150.00',           required: false, description: { en: 'Amount with 2 decimals (optional)', de: 'Betrag mit 2 Nachkommastellen (optional)' } },
  { tag: '58',      value: 'PH',               required: true,  description: { en: 'Country Code', de: 'Ländercode' } },
  { tag: '59',      value: 'JU*N D.',          required: true,  description: { en: 'Account / merchant name (P2P names often masked)', de: 'Konto-/Händlername (P2P-Namen oft maskiert)' } },
  { tag: '60',      value: 'Manila',           required: true,  description: { en: 'City', de: 'Stadt' } },
  { tag: '62',      value: '...',              required: false, description: { en: 'Additional data, set by the issuer (merchant codes)', de: 'Zusatzdaten, vom Aussteller festgelegt (Händler-Codes)' } },
  { tag: '63',      value: '0258',             required: true,  description: { en: 'CRC16-CCITT checksum (4 hex chars)', de: 'CRC16-CCITT-Prüfsumme (4 Hex-Zeichen)' } },
];

const INSTAPAY_VS_PESONET = [
  { feature: 'Transfer speed',     instapay: 'Real-time (seconds)',       pesonet: 'Same-day batch (1–3 hours)' },
  { feature: 'Max per transaction', instapay: '₱50,000',                  pesonet: 'Higher amounts (no fixed cap)' },
  { feature: 'Availability',       instapay: '24/7/365',                  pesonet: 'Business days (cutoff times)' },
  { feature: 'Use case',           instapay: 'QR Ph, small transfers',    pesonet: 'Payroll, large B2B' },
  { feature: 'Settlement',         instapay: 'Gross real-time',           pesonet: 'Net batch' },
  { feature: 'Network operator',   instapay: 'BancNet',                   pesonet: 'BancNet' },
];

const PH_BANKS = [
  { name: 'GCash',             type: 'E-Wallet',    users: '94M+' },
  { name: 'Maya (PayMaya)',    type: 'E-Wallet',    users: '50M+' },
  { name: 'BDO Unibank',      type: 'Bank',        users: '14M+' },
  { name: 'BPI Mobile',       type: 'Bank',        users: '8M+' },
  { name: 'UnionBank',        type: 'Bank',        users: '5M+' },
  { name: 'Metrobank',        type: 'Bank',        users: '4M+' },
  { name: 'Landbank',         type: 'Bank',        users: '3M+' },
  { name: 'RCBC DiskarTech', type: 'App/Bank',    users: '3M+' },
];

const JSON_LD_ARTICLE = {
  '@context': 'https://schema.org',
  '@type': 'Article',
  headline: 'How QR Ph Works – Philippines Payment Guide',
  description:
    "Complete guide to QR Ph: the Philippines' national QR payment standard. Personal and merchant codes, InstaPay, GCash, Maya, and financial inclusion.",
  author: { '@type': 'Organization', name: 'QRPayHub' },
  publisher: { '@type': 'Organization', name: 'QRPayHub', url: 'https://qrpayhub.com' },
  mainEntityOfPage: { '@type': 'WebPage', '@id': 'https://qrpayhub.com/en/qr-ph/guide' },
  breadcrumb: {
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home',  item: 'https://qrpayhub.com/en' },
      { '@type': 'ListItem', position: 2, name: 'QR Ph', item: 'https://qrpayhub.com/en/qr-ph' },
      { '@type': 'ListItem', position: 3, name: 'Guide', item: 'https://qrpayhub.com/en/qr-ph/guide' },
    ],
  },
};

const PH_BLUE = '#0038A8';

export default function QRPhGuidePage({ params }: { params: { locale: string } }) {
  setRequestLocale(params.locale);
  const locale = params.locale as 'en' | 'de';
  const content = qrPhGuideContent[locale] ?? qrPhGuideContent.en;
  return (
    <>
      <Script
        id="json-ld-qrph-guide"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(JSON_LD_ARTICLE) }}
      />
      <PageContent content={content} locale={locale} />
    </>
  );
}

function PageContent({ content, locale }: { content: GuideContent; locale: 'en' | 'de' }) {
  const sectionMap = Object.fromEntries(content.sections.map((s) => [s.id, s]));

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-4">

      <Breadcrumb items={[
        { label: 'Home',  href: '/' },
        { label: 'QR Ph', href: '/qr-ph' },
        { label: 'Guide' },
      ]} />

      <header className="space-y-3 pt-4 pb-6 border-b border-slate-100">
        <h1 className="text-3xl sm:text-4xl font-bold text-slate-900 leading-tight">
          {content.title}
        </h1>
        <p className="text-lg text-slate-500">{content.description}</p>
        <div className="flex items-center gap-3">
          <Link
            href="/qr-ph/generator"
            className="inline-flex items-center gap-1.5 px-4 py-2 text-white text-sm font-semibold rounded-xl transition-colors"
            style={{ backgroundColor: PH_BLUE }}
          >
            {locale === 'de' ? 'Betrag einfügen →' : 'Open Amount Converter →'}
          </Link>
          <Link
            href="/qr-ph/faq"
            className="inline-flex items-center gap-1.5 px-4 py-2 border border-slate-200 text-slate-700 hover:bg-slate-50 text-sm font-semibold rounded-xl transition-colors"
          >
            {locale === 'de' ? 'QR Ph FAQ →' : 'QR Ph FAQ →'}
          </Link>
        </div>
      </header>

      <div className="space-y-14 pt-4">

        {/* Section 1: What is QR Ph */}
        {sectionMap['what-is-qrph'] && (
          <Section id="what-is-qrph" title={sectionMap['what-is-qrph'].heading}>
            <Prose>
              <p>{sectionMap['what-is-qrph'].content}</p>
            </Prose>
          </Section>
        )}

        {/* Section 2: Step by Step */}
        {sectionMap['how-it-works'] && (
          <Section id="how-it-works" title={sectionMap['how-it-works'].heading}>
            <ol className="space-y-4">
              {(locale === 'de' ? [
                { step: 1, title: 'Empfänger zeigt seinen QR Ph-Code', body: 'Der Code kommt von der eigenen Bank oder dem E-Wallet — in GCash oder Maya unter „Receive“ / „My QR“. Er enthält den BIC des Ausstellers und eine Kontoreferenz; optional kann ein fester Betrag eingefügt werden.' },
                { step: 2, title: 'Zahler öffnet eine QR Ph-fähige App', body: 'GCash, Maya, BDO, BPI, Metrobank, Landbank, UnionBank oder jedes andere BSP-beaufsichtigte Institut – alle unterstützen QR Ph-Scanning mit voller Interoperabilität im InstaPay-Netzwerk.' },
                { step: 3, title: 'Zahler scannt den QR-Code', body: 'Die App liest den EMV-Payload, erkennt am BIC in Tag 27 bzw. 28 die Bank oder das E-Wallet des Empfängers und leitet die Zahlung dorthin.' },
                { step: 4, title: 'Zahlungsdetails werden ausgefüllt', body: 'Empfängername und Betrag (falls eingebettet) werden zur Überprüfung angezeigt. Der Zahler bestätigt die Details.' },
                { step: 5, title: 'Zahler authentifiziert', body: 'Zahler nutzt die Authentifizierungsmethode seiner App (PIN, Fingerabdruck oder Face ID). Keine Zugangsdaten werden an den Empfänger übertragen.' },
                { step: 6, title: 'Überweisung über InstaPay abgewickelt', body: 'Die Transaktion wird in Echtzeit über BancNets InstaPay-Netzwerk verarbeitet. Gelder kommen innerhalb von Sekunden an, 24/7/365, auch an Feiertagen.' },
                { step: 7, title: 'Bestätigung für beide Parteien', body: 'Zahler und Empfänger erhalten sofortige Transaktionsbenachrichtigungen. Das Limit von ₱50.000 pro Transaktion gilt; größere Beträge erfordern PESONet.' },
              ] : [
                { step: 1, title: 'Payee shows their QR Ph code', body: 'The code comes from their own bank or e-wallet — in GCash or Maya under "Receive" / "My QR". It carries the issuer\'s BIC and an account reference; a fixed amount can optionally be added.' },
                { step: 2, title: 'Payer opens any QR Ph-enabled app', body: 'GCash, Maya, BDO, BPI, Metrobank, Landbank, UnionBank or any other BSP-supervised institution — all support QR Ph scanning. Full interoperability across the InstaPay network.' },
                { step: 3, title: 'Payer scans the QR code', body: "The app reads the EMV payload, recognises the payee's bank or e-wallet from the BIC in tag 27 or 28, and routes the payment there." },
                { step: 4, title: 'Payment details are pre-filled', body: 'The payee name and amount (if embedded) are displayed for review. The payer confirms the details before proceeding.' },
                { step: 5, title: 'Payer authenticates', body: "The payer uses their app's authentication method (PIN, fingerprint, or face ID). No credentials are transmitted to the payee." },
                { step: 6, title: 'Transfer settles via InstaPay', body: "The transaction is processed through BancNet's InstaPay network in real time. Funds arrive within seconds, 24/7/365, including holidays." },
                { step: 7, title: 'Confirmation for both parties', body: 'Both payer and payee receive instant transaction notifications. The ₱50,000 per-transaction limit applies; larger amounts require PESONet.' },
              ]).map(({ step, title, body }) => (
                <li key={step} className="flex gap-4">
                  <div
                    className="flex-shrink-0 w-8 h-8 rounded-full text-white flex items-center justify-center font-bold text-sm"
                    style={{ backgroundColor: PH_BLUE }}
                  >
                    {step}
                  </div>
                  <div>
                    <h3 className="font-semibold text-slate-800">{title}</h3>
                    <p className="text-sm text-slate-500 mt-0.5">{body}</p>
                  </div>
                </li>
              ))}
            </ol>
          </Section>
        )}

        {/* Section 3: Personal vs merchant codes */}
        {sectionMap['proxy-types'] && (
          <Section id="proxy-types" title={sectionMap['proxy-types'].heading}>
            <Prose>
              <p>{sectionMap['proxy-types'].content}</p>
            </Prose>
            <div className="overflow-x-auto rounded-2xl border border-slate-200 mt-3">
              <table className="min-w-full text-sm">
                <thead className="bg-slate-50 text-left">
                  <tr>
                    {(locale === 'de'
                      ? ['Art', 'Tag', 'Sub-Tag 00', 'Ausgestellt von', 'Name (Tag 59)']
                      : ['Kind', 'Tag', 'Sub-tag 00', 'Issued by', 'Name (tag 59)']
                    ).map((h) => (
                      <th key={h} className="px-4 py-3 font-semibold text-slate-700 border-b border-slate-200">
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {CODE_KINDS.map(({ kind, tag, guid, issuedBy, name }) => (
                    <tr key={tag} className="hover:bg-slate-50">
                      <td className="px-4 py-3 font-semibold text-slate-800">{kind[locale === 'de' ? 'de' : 'en']}</td>
                      <td className="px-4 py-3 font-mono font-bold" style={{ color: PH_BLUE }}>{tag}</td>
                      <td className="px-4 py-3 font-mono text-slate-600 text-xs">{guid}</td>
                      <td className="px-4 py-3 text-slate-500 text-xs">{issuedBy[locale === 'de' ? 'de' : 'en']}</td>
                      <td className="px-4 py-3 text-slate-500 text-xs">{name[locale === 'de' ? 'de' : 'en']}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Section>
        )}

        {/* Section 4: EMV Payload */}
        {sectionMap['payload-emv'] && (
          <Section id="payload-emv" title={sectionMap['payload-emv'].heading}>
            <Prose>
              <p>{sectionMap['payload-emv'].content}</p>
            </Prose>
            <pre className="bg-slate-900 text-emerald-400 text-sm font-mono rounded-2xl p-5 overflow-x-auto leading-relaxed my-4">
{`000201                 ← Payload Format Indicator
010211                 ← Point of Initiation: 11 (static)
2748                   ← Personal (P2P) template, tag 27
  0012com.p2pqrpay     ← identifier
  0111GXCHPHM2XXX      ← issuer BIC (GCash)
  0213TEST000000001    ← account reference (synthetic)
52046016               ← Merchant Category Code
5303608                ← Currency: PHP (608)
5802PH                 ← Country Code
5907JU*N D.            ← masked name
6006Manila             ← City
63040258               ← CRC16-CCITT checksum`}
            </pre>
            <p className="text-sm text-slate-500 mb-4">
              {locale === 'de'
                ? 'Synthetisches Beispiel. Mit ₱150.00 ändert unser Betragskonverter nur drei Stellen: 010211 → 010212, 5406150.00 wird vor 5802PH eingefügt, und die Prüfsumme wird neu berechnet (6304 9252). Alles andere bleibt Byte für Byte gleich.'
                : 'Synthetic example. With ₱150.00 our amount converter changes only three things: 010211 → 010212, 5406150.00 is inserted before 5802PH, and the checksum is recalculated (6304 9252). Everything else stays byte for byte the same.'}
            </p>
            <div className="overflow-x-auto rounded-2xl border border-slate-200">
              <table className="min-w-full text-sm">
                <thead className="bg-slate-50 text-left">
                  <tr>
                    {['Tag', locale === 'de' ? 'Beispielwert' : 'Example Value', locale === 'de' ? 'Pflicht' : 'Required', locale === 'de' ? 'Beschreibung' : 'Description'].map((h) => (
                      <th key={h} className="px-4 py-3 font-semibold text-slate-700 border-b border-slate-200">
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {EMV_TAGS.map(({ tag, value, required, description }) => (
                    <tr key={tag} className="hover:bg-slate-50">
                      <td className="px-4 py-3 font-mono font-bold" style={{ color: PH_BLUE }}>{tag}</td>
                      <td className="px-4 py-3 font-mono text-slate-600 text-xs">{value}</td>
                      <td className="px-4 py-3">
                        <span className={`text-xs font-semibold px-2 py-0.5 rounded-full ${
                          required ? 'bg-blue-100 text-blue-700' : 'bg-slate-100 text-slate-500'
                        }`}>
                          {required ? (locale === 'de' ? 'Pflicht' : 'Required') : 'Optional'}
                        </span>
                      </td>
                      <td className="px-4 py-3 text-slate-600">{description[locale === 'de' ? 'de' : 'en']}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Section>
        )}

        {/* Section 5: GCash & Maya */}
        {sectionMap['gcash-maya'] && (
          <Section id="gcash-maya" title={sectionMap['gcash-maya'].heading}>
            <Prose>
              <p>{sectionMap['gcash-maya'].content}</p>
            </Prose>
          </Section>
        )}

        {/* Section 6: InstaPay vs PESONet */}
        {sectionMap['instapay-vs-pesonet'] && (
          <Section id="instapay-vs-pesonet" title={sectionMap['instapay-vs-pesonet'].heading}>
            <Prose>
              <p>{sectionMap['instapay-vs-pesonet'].content}</p>
            </Prose>
            <div className="overflow-x-auto rounded-2xl border border-slate-200 mt-3">
              <table className="min-w-full text-sm">
                <thead className="bg-slate-50 text-left">
                  <tr>
                    <th className="px-4 py-3 font-semibold text-slate-700 border-b border-slate-200">{locale === 'de' ? 'Merkmal' : 'Feature'}</th>
                    <th className="px-4 py-3 font-semibold border-b border-slate-200" style={{ color: PH_BLUE }}>InstaPay (QR Ph)</th>
                    <th className="px-4 py-3 font-semibold text-amber-700 border-b border-slate-200">PESONet</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {INSTAPAY_VS_PESONET.map(({ feature, instapay, pesonet }) => (
                    <tr key={feature} className="hover:bg-slate-50">
                      <td className="px-4 py-3 font-semibold text-slate-700">{feature}</td>
                      <td className="px-4 py-3 text-slate-600">{instapay}</td>
                      <td className="px-4 py-3 text-slate-600">{pesonet}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Section>
        )}

        {/* Section 7: Supported Banks */}
        {sectionMap['supported-banks'] && (
          <Section id="supported-banks" title={sectionMap['supported-banks'].heading}>
            <Prose>
              <p>{sectionMap['supported-banks'].content}</p>
            </Prose>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-3">
              {PH_BANKS.map(({ name, type, users }) => (
                <div
                  key={name}
                  className="bg-white border border-slate-100 rounded-xl p-3 flex items-center justify-between shadow-sm"
                >
                  <div>
                    <p className="font-semibold text-slate-800 text-sm">{name}</p>
                    <p className="text-xs text-slate-400">{type}</p>
                  </div>
                  <span className="text-xs font-semibold px-2 py-0.5 rounded-full bg-blue-50 text-blue-700">
                    {users}
                  </span>
                </div>
              ))}
            </div>
          </Section>
        )}

        {/* Section 8: Financial Inclusion */}
        {sectionMap['financial-inclusion'] && (
          <Section id="financial-inclusion" title={sectionMap['financial-inclusion'].heading}>
            <Prose>
              <p>{sectionMap['financial-inclusion'].content}</p>
            </Prose>
          </Section>
        )}

        {/* CTA */}
        <div
          className="rounded-2xl p-6 text-center space-y-3"
          style={{ backgroundColor: '#eff6ff', border: '1px solid #bfdbfe' }}
        >
          <p className="font-semibold text-lg" style={{ color: '#1e3a5f' }}>
            {locale === 'de' ? 'Einen festen Betrag zu deinem QR Ph hinzufügen?' : 'Add a fixed amount to your QR Ph?'}
          </p>
          <p className="text-sm" style={{ color: '#1e40af' }}>
            {locale === 'de'
              ? 'Wir erstellen keine QR-Ph-Codes von Grund auf — wir erweitern den Code, den deine Bank oder dein E-Wallet ausgestellt hat. Teste zuerst mit einem kleinen Betrag.'
              : "We don't create QR Ph codes from scratch — we extend the code your bank or e-wallet issued. Test with a small amount first."}
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            <Link
              href="/qr-ph/generator"
              className="inline-flex items-center gap-2 px-6 py-3 text-white font-semibold rounded-xl shadow-sm transition-colors"
              style={{ backgroundColor: PH_BLUE }}
            >
              {locale === 'de' ? 'Betrag einfügen →' : 'Open Amount Converter →'}
            </Link>
            <Link
              href="/qr-ph/faq"
              className="inline-flex items-center gap-2 px-6 py-3 border font-semibold rounded-xl transition-colors"
              style={{ borderColor: '#bfdbfe', color: '#1e3a5f' }}
            >
              {locale === 'de' ? 'QR Ph FAQ lesen →' : 'Read QR Ph FAQ →'}
            </Link>
          </div>
        </div>

      </div>
    </div>
  );
}

// ── Shared UI helpers ──────────────────────────────────────────────────────────

function Breadcrumb({ items }: { items: { label: string; href?: string }[] }) {
  return (
    <nav aria-label="Breadcrumb">
      <ol className="flex items-center flex-wrap gap-1 text-sm text-slate-400">
        {items.map((item, i) => (
          <li key={i} className="flex items-center gap-1">
            {i > 0 && (
              <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            )}
            {item.href ? (
              <Link href={item.href as `/${string}`} className="hover:text-slate-600 transition-colors">
                {item.label}
              </Link>
            ) : (
              <span className="text-slate-900 font-semibold">{item.label}</span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}

function Section({ id, title, children }: { id: string; title: string; children: React.ReactNode }) {
  return (
    <section id={id} className="space-y-4 scroll-mt-20">
      <h2 className="text-2xl font-bold text-slate-900">{title}</h2>
      {children}
    </section>
  );
}

function Prose({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  return (
    <div className={`space-y-3 text-slate-600 leading-relaxed text-[15px] ${className}`}>
      {children}
    </div>
  );
}
