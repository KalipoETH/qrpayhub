const BASE_URL = 'https://www.qrpayhub.com';

const LOCALES = ['en', 'de'] as const;

type PageDef = {
  path: string;
  priority: number;
  changeFreq: string;
};

const PAGES: PageDef[] = [
  // Homepage
  { path: '',                      priority: 1.0, changeFreq: 'daily' },

  // GiroCode (Phase 1 – live)
  { path: '/girocode',             priority: 0.8, changeFreq: 'weekly' },
  { path: '/girocode/generator',   priority: 0.9, changeFreq: 'weekly' },
  { path: '/girocode/guide',       priority: 0.7, changeFreq: 'monthly' },
  { path: '/girocode/faq',         priority: 0.7, changeFreq: 'monthly' },

  // Swiss QR (Phase 1 – live)
  { path: '/swiss-qr',             priority: 0.8, changeFreq: 'weekly' },
  { path: '/swiss-qr/generator',   priority: 0.9, changeFreq: 'weekly' },
  { path: '/swiss-qr/guide',       priority: 0.7, changeFreq: 'monthly' },
  { path: '/swiss-qr/faq',         priority: 0.7, changeFreq: 'monthly' },

  // UPI (Phase 1 – live)
  { path: '/upi',                  priority: 0.8, changeFreq: 'weekly' },
  { path: '/upi/generator',        priority: 0.9, changeFreq: 'weekly' },
  { path: '/upi/guide',            priority: 0.7, changeFreq: 'monthly' },
  { path: '/upi/faq',              priority: 0.7, changeFreq: 'monthly' },

  // PIX (Phase 1 – live)
  { path: '/pix',                  priority: 0.8, changeFreq: 'weekly' },
  { path: '/pix/generator',        priority: 0.9, changeFreq: 'weekly' },
  { path: '/pix/guide',            priority: 0.7, changeFreq: 'monthly' },
  { path: '/pix/faq',              priority: 0.7, changeFreq: 'monthly' },

  // PromptPay (Phase 1 – live)
  { path: '/promptpay',            priority: 0.8, changeFreq: 'weekly' },
  { path: '/promptpay/generator',  priority: 0.9, changeFreq: 'weekly' },
  { path: '/promptpay/guide',      priority: 0.7, changeFreq: 'monthly' },
  { path: '/promptpay/faq',        priority: 0.7, changeFreq: 'monthly' },

  // QRIS (Phase 2 – live)
  { path: '/qris',                 priority: 0.8, changeFreq: 'weekly' },
  { path: '/qris/generator',       priority: 0.9, changeFreq: 'weekly' },
  { path: '/qris/guide',           priority: 0.7, changeFreq: 'monthly' },
  { path: '/qris/faq',             priority: 0.7, changeFreq: 'monthly' },

  // FPS (Phase 2 – live)
  { path: '/fps',                  priority: 0.8, changeFreq: 'weekly' },
  { path: '/fps/generator',        priority: 0.9, changeFreq: 'weekly' },
  { path: '/fps/guide',            priority: 0.7, changeFreq: 'monthly' },
  { path: '/fps/faq',              priority: 0.7, changeFreq: 'monthly' },

  // VietQR (Phase 2 – live)
  { path: '/vietqr',               priority: 0.8, changeFreq: 'weekly' },
  { path: '/vietqr/generator',     priority: 0.9, changeFreq: 'weekly' },
  { path: '/vietqr/guide',         priority: 0.7, changeFreq: 'monthly' },
  { path: '/vietqr/faq',           priority: 0.7, changeFreq: 'monthly' },

  // DuitNow (Phase 2 – live)
  { path: '/duitnow',              priority: 0.8, changeFreq: 'weekly' },
  { path: '/duitnow/generator',    priority: 0.9, changeFreq: 'weekly' },
  { path: '/duitnow/guide',        priority: 0.7, changeFreq: 'monthly' },
  { path: '/duitnow/faq',          priority: 0.7, changeFreq: 'monthly' },

  // PayNow (Phase 2 – live)
  { path: '/paynow',               priority: 0.8, changeFreq: 'weekly' },
  { path: '/paynow/generator',     priority: 0.9, changeFreq: 'weekly' },
  { path: '/paynow/guide',         priority: 0.7, changeFreq: 'monthly' },
  { path: '/paynow/faq',           priority: 0.7, changeFreq: 'monthly' },

  // QR Ph (Phase 2 – live)
  { path: '/qr-ph',                priority: 0.8, changeFreq: 'weekly' },
  { path: '/qr-ph/generator',      priority: 0.9, changeFreq: 'weekly' },
  { path: '/qr-ph/guide',          priority: 0.7, changeFreq: 'monthly' },
  { path: '/qr-ph/faq',            priority: 0.7, changeFreq: 'monthly' },

  // CoDi (Phase 2 – live)
  { path: '/codi',                 priority: 0.8, changeFreq: 'weekly' },
  { path: '/codi/generator',       priority: 0.9, changeFreq: 'weekly' },
  { path: '/codi/guide',           priority: 0.7, changeFreq: 'monthly' },
  { path: '/codi/faq',             priority: 0.7, changeFreq: 'monthly' },

  // Legal / Contact (noindex pages excluded; contact is indexable)
  { path: '/contact',              priority: 0.3, changeFreq: 'monthly' },

  // Travel Guides — Thailand (Phase 1 – live)
  { path: '/guides',                                        priority: 0.8, changeFreq: 'weekly' },
  { path: '/guides/thailand',                               priority: 0.8, changeFreq: 'weekly' },
  { path: '/guides/thailand/how-to-use-promptpay',          priority: 0.7, changeFreq: 'monthly' },
  { path: '/guides/thailand/promptpay-tourist-guide',       priority: 0.7, changeFreq: 'monthly' },
  { path: '/guides/thailand/thai-qr-code-payment',          priority: 0.7, changeFreq: 'monthly' },
  { path: '/guides/thailand/promptpay-for-foreigners',      priority: 0.7, changeFreq: 'monthly' },
  { path: '/guides/thailand/cashless-travel-thailand',      priority: 0.7, changeFreq: 'monthly' },
  { path: '/guides/thailand/scan-thai-qr-code',             priority: 0.7, changeFreq: 'monthly' },

  // Travel Guides — India (Phase 3 – live)
  { path: '/guides/india',                               priority: 0.8, changeFreq: 'weekly' },
  { path: '/guides/india/how-to-use-upi',                priority: 0.7, changeFreq: 'weekly' },
  { path: '/guides/india/upi-tourist-guide',             priority: 0.7, changeFreq: 'weekly' },
  { path: '/guides/india/india-qr-code-payment',         priority: 0.7, changeFreq: 'weekly' },
  { path: '/guides/india/upi-for-foreigners',            priority: 0.7, changeFreq: 'weekly' },
  { path: '/guides/india/cashless-travel-india',         priority: 0.7, changeFreq: 'weekly' },
  { path: '/guides/india/scan-upi-qr-code',             priority: 0.7, changeFreq: 'weekly' },
  { path: '/guides/india/upi-apps-comparison',          priority: 0.7, changeFreq: 'weekly' },

  // Travel Guides — Brazil (Phase 4 – live)
  { path: '/guides/brazil',                          priority: 0.8, changeFreq: 'weekly' },
  { path: '/guides/brazil/how-to-use-pix',           priority: 0.7, changeFreq: 'monthly' },
  { path: '/guides/brazil/pix-tourist-guide',        priority: 0.7, changeFreq: 'monthly' },
  { path: '/guides/brazil/pix-qr-code-explained',    priority: 0.7, changeFreq: 'weekly' },
  { path: '/guides/brazil/pix-for-foreigners',       priority: 0.7, changeFreq: 'weekly' },
  { path: '/guides/brazil/cashless-travel-brazil',   priority: 0.7, changeFreq: 'weekly' },
  { path: '/guides/brazil/scan-pix-qr-code',         priority: 0.7, changeFreq: 'weekly' },
  { path: '/guides/brazil/pix-keys-explained',        priority: 0.7, changeFreq: 'weekly' },

  // Travel Guides — Indonesia (Phase 1 – live)
  { path: '/guides/indonesia',                              priority: 0.8, changeFreq: 'weekly' },
  { path: '/guides/indonesia/how-to-use-qris',              priority: 0.7, changeFreq: 'weekly' },
  { path: '/guides/indonesia/qris-tourist-guide',           priority: 0.7, changeFreq: 'weekly' },
  { path: '/guides/indonesia/indonesia-qr-code-payment',    priority: 0.7, changeFreq: 'weekly' },
  { path: '/guides/indonesia/qris-for-foreigners',          priority: 0.7, changeFreq: 'weekly' },
  { path: '/guides/indonesia/cashless-travel-indonesia',    priority: 0.7, changeFreq: 'weekly' },
  { path: '/guides/indonesia/cashless-travel-bali',         priority: 0.7, changeFreq: 'weekly' },
  { path: '/guides/indonesia/scan-qris-qr-code',            priority: 0.7, changeFreq: 'weekly' },

  // Travel Guides — Singapore (Phase 5 – live)
  { path: '/guides/singapore',                              priority: 0.8, changeFreq: 'weekly' },
  { path: '/guides/singapore/how-to-use-paynow',            priority: 0.7, changeFreq: 'monthly' },
  { path: '/guides/singapore/paynow-tourist-guide',         priority: 0.7, changeFreq: 'monthly' },
  { path: '/guides/singapore/sgqr-explained',               priority: 0.7, changeFreq: 'monthly' },
  { path: '/guides/singapore/paynow-for-foreigners',        priority: 0.7, changeFreq: 'monthly' },
  { path: '/guides/singapore/cashless-travel-singapore',    priority: 0.7, changeFreq: 'monthly' },
  { path: '/guides/singapore/scan-sgqr-code',               priority: 0.7, changeFreq: 'monthly' },

  // Travel Guides — Malaysia (Phase 6 – live)
  { path: '/guides/malaysia',                               priority: 0.8, changeFreq: 'weekly' },
  { path: '/guides/malaysia/how-to-use-duitnow',            priority: 0.7, changeFreq: 'monthly' },
  { path: '/guides/malaysia/duitnow-tourist-guide',         priority: 0.7, changeFreq: 'monthly' },
  { path: '/guides/malaysia/duitnow-qr-explained',          priority: 0.7, changeFreq: 'monthly' },
  { path: '/guides/malaysia/duitnow-for-foreigners',        priority: 0.7, changeFreq: 'monthly' },
  { path: '/guides/malaysia/cashless-travel-malaysia',      priority: 0.7, changeFreq: 'monthly' },
  { path: '/guides/malaysia/touch-n-go-guide',              priority: 0.7, changeFreq: 'monthly' },
  { path: '/guides/malaysia/scan-duitnow-qr',               priority: 0.7, changeFreq: 'monthly' },

  // Travel Guides — Mexico (Phase 7 – live)
  { path: '/guides/mexico',                                 priority: 0.8, changeFreq: 'weekly' },
  { path: '/guides/mexico/how-to-pay-in-mexico',            priority: 0.7, changeFreq: 'monthly' },
  { path: '/guides/mexico/mexico-tourist-payment-guide',    priority: 0.7, changeFreq: 'monthly' },
  { path: '/guides/mexico/codi-explained',                  priority: 0.7, changeFreq: 'monthly' },
  { path: '/guides/mexico/mercado-pago-for-tourists',       priority: 0.7, changeFreq: 'monthly' },
  { path: '/guides/mexico/cashless-travel-mexico',          priority: 0.7, changeFreq: 'monthly' },
  { path: '/guides/mexico/cashless-travel-cancun',          priority: 0.7, changeFreq: 'monthly' },
  { path: '/guides/mexico/scan-qr-code-mexico',             priority: 0.7, changeFreq: 'monthly' },

  // Travel Guides — Philippines (Phase 8 – live)
  { path: '/guides/philippines',                                     priority: 0.8, changeFreq: 'weekly' },
  { path: '/guides/philippines/how-to-use-gcash',                    priority: 0.7, changeFreq: 'monthly' },
  { path: '/guides/philippines/philippines-tourist-payment-guide',   priority: 0.7, changeFreq: 'monthly' },
  { path: '/guides/philippines/qr-ph-explained',                     priority: 0.7, changeFreq: 'monthly' },
  { path: '/guides/philippines/gcash-for-foreigners',                priority: 0.7, changeFreq: 'monthly' },
  { path: '/guides/philippines/cashless-travel-philippines',         priority: 0.7, changeFreq: 'monthly' },
  { path: '/guides/philippines/gcash-vs-maya',                       priority: 0.7, changeFreq: 'monthly' },
  { path: '/guides/philippines/scan-qr-ph-code',                     priority: 0.7, changeFreq: 'monthly' },

  // Travel Guides — Vietnam (Phase 9 – live)
  { path: '/guides/vietnam',                                         priority: 0.8, changeFreq: 'weekly' },
  { path: '/guides/vietnam/how-to-use-vietqr',                       priority: 0.7, changeFreq: 'monthly' },
  { path: '/guides/vietnam/vietnam-tourist-payment-guide',           priority: 0.7, changeFreq: 'monthly' },
  { path: '/guides/vietnam/vietqr-explained',                        priority: 0.7, changeFreq: 'monthly' },
  { path: '/guides/vietnam/momo-zalopay-for-tourists',               priority: 0.7, changeFreq: 'monthly' },
  { path: '/guides/vietnam/cashless-travel-vietnam',                 priority: 0.7, changeFreq: 'monthly' },
  { path: '/guides/vietnam/vietqr-for-foreigners',                   priority: 0.7, changeFreq: 'monthly' },
  { path: '/guides/vietnam/scan-vietqr-code',                        priority: 0.7, changeFreq: 'monthly' },
];

export async function GET() {
  const lastmod = new Date().toISOString();
  const urlEntries: string[] = [];

  for (const locale of LOCALES) {
    for (const page of PAGES) {
      const loc      = `${BASE_URL}/${locale}${page.path}`;
      const xdefault = `${BASE_URL}/en${page.path}`;

      const langLinks = [
        `    <xhtml:link rel="alternate" hreflang="x-default" href="${xdefault}"/>`,
        `    <xhtml:link rel="alternate" hreflang="en" href="${BASE_URL}/en${page.path}"/>`,
        `    <xhtml:link rel="alternate" hreflang="de" href="${BASE_URL}/de${page.path}"/>`,
      ].join('\n');

      urlEntries.push(
        [
          '  <url>',
          `    <loc>${loc}</loc>`,
          `    <lastmod>${lastmod}</lastmod>`,
          `    <changefreq>${page.changeFreq}</changefreq>`,
          `    <priority>${page.priority.toFixed(1)}</priority>`,
          langLinks,
          '  </url>',
        ].join('\n'),
      );
    }
  }

  const xml = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<?xml-stylesheet type="text/xsl" href="/sitemap.xsl"?>',
    '<urlset',
    '  xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"',
    '  xmlns:xhtml="http://www.w3.org/1999/xhtml">',
    urlEntries.join('\n'),
    '</urlset>',
  ].join('\n');

  return new Response(xml, {
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
      'Cache-Control': 'public, max-age=3600, stale-while-revalidate=86400',
    },
  });
}
