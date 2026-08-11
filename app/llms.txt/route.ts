import {
  ASSISTANT_TOOL_COUNT,
  AI_GATEWAY,
  CHROME_EXTENSION_ID,
  CHROME_STORE_URL,
  CONTACT_EMAIL,
  CREDIT_PACKS,
  CREDITS_PER_QUESTION,
  EXTENSION_VERSION,
  FREE_QUESTIONS_PER_MONTH,
  MAPSCALING_URL,
  PODCAST_URL,
  SELLER_NAME,
  SITE_URL,
  SUPPORT_RESPONSE_DAYS,
  TEAM_PACKS,
  formatPrice,
} from '@/lib/constants';
import { GUIDES } from '@/lib/guides';

/**
 * llms.txt (https://llmstxt.org): a curated, markdown map of the site for AI
 * assistants and agents, served at /llms.txt.
 *
 * Like the sitemap, it is generated from the registries the pages themselves
 * render from — constants and GUIDES — so a new guide is reflected here on
 * the next build with no separate edit. A hand-maintained llms.txt drifts;
 * this one cannot.
 *
 * GET route handlers are dynamic by default in this Next version; force-static
 * prerenders the file at build time, which is also when the directory
 * filesystem read is valid.
 */
export const dynamic = 'force-static';

function line(title: string, path: string, note: string): string {
  return `- [${title}](${SITE_URL}${path}): ${note}`;
}

export function GET(): Response {
  const starter = CREDIT_PACKS[0];
  const teamStarter = TEAM_PACKS[0];

  const facts = [
    `- Free browser extension, currently version ${EXTENSION_VERSION}, published on the Chrome Web Store: ${CHROME_STORE_URL} (extension ID ${CHROME_EXTENSION_ID}).`,
    `- Runs in Google Chrome and Microsoft Edge; other Chromium browsers such as Brave also work. In Edge, open the Chrome Web Store listing, choose "Allow extensions from other stores" when the banner appears, then choose Add to Chrome; Edge confirms adding it to Edge. Firefox is not supported.`,
    `- The detector and workbench are free with no account. It detects OGC services (WMS, WFS, WMTS, WCS, and the OGC API family), Esri ArcGIS REST services (FeatureServer, MapServer, ImageServer, and others), XYZ and vector tiles, and geospatial files (GeoJSON, KML, shapefile, GeoTIFF, GeoPackage).`,
    `- Detected service URLs can be copied straight into QGIS or ArcGIS Pro, or opened in the built-in workbench for mapping, filtering, buffers, and spatial joins in the browser.`,
    `- The AI assistant answers plain-English questions about detected data using ${ASSISTANT_TOOL_COUNT} GIS tools. Questions relay through ${AI_GATEWAY}, which routes to third-party model providers.`,
    `- Assistant pricing: up to ${FREE_QUESTIONS_PER_MONTH} free questions per month, then one-time credit packs from ${formatPrice(starter.price)} for ${starter.questions} questions (${CREDITS_PER_QUESTION} credit per question, credits never expire). Team packs with a shared pool start at ${formatPrice(teamStarter.price)}.`,
    `- Sold by ${SELLER_NAME}, the company behind the MapScaping podcast (${MAPSCALING_URL}). Support: ${CONTACT_EMAIL}, response within ${SUPPORT_RESPONSE_DAYS} business days.`,
  ];

  const docs = [
    line(
      'How Geo Hound works',
      '/how-it-works',
      'The full pipeline from installing the extension to finished analysis, in four steps.',
    ),
    line(
      'Finding and saving GIS services',
      '/docs/detector',
      'How the detector catches GIS services as you browse: service cards, CORS tests, copying URLs for QGIS and ArcGIS Pro, and downloading data.',
    ),
    line(
      'Using the workbench',
      '/docs/workbench',
      'Add layers, import files, filter the attribute table, run buffers and spatial joins, symbolize, and export.',
    ),
    line(
      'Using the assistant',
      '/docs/assistant',
      'A prompt cookbook, what data leaves the browser, how credits are spent, and restoring a balance on a new machine.',
    ),
    line(
      'Frequently asked questions',
      '/docs/faq',
      'Short answers on detection coverage, privacy, credits, and troubleshooting.',
    ),
  ];

  const guides = GUIDES.map((g) => line(g.title, `/guides/${g.slug}`, g.description));

  const product = [
    line(
      'Pricing',
      '/pricing',
      `Free to install; assistant credit packs from ${formatPrice(starter.price)}. Current prices for personal and team packs.`,
    ),
    line(
      'How payment works',
      '/billing',
      'Buying credits through Stripe, restoring a balance on a new machine, and how team pools work.',
    ),
    line(
      'Custom work',
      '/services',
      'Talk-to-your-map for your own portal, custom GIS tools, and data pipelines, built by the team behind the extension.',
    ),
    line('Support', '/support', `Contact form and email. ${CONTACT_EMAIL}.`),
  ];

  const optional = [
    line('About', '/about', `Who makes Geo Hound and why. ${SELLER_NAME}, of the MapScaping podcast.`),
    line('Privacy policy', '/privacy', 'What the extension and site collect, and what they do not.'),
    line('Terms of service', '/terms', 'Purchase terms for assistant credits.'),
    `- [MapScaping podcast](${PODCAST_URL}): the geospatial podcast run by the same company.`,
  ];

  const body = [
    '# Geo Hound',
    '',
    '> Geo Hound is a free browser extension for Chrome and Microsoft Edge that detects the GIS services behind the web maps you browse — WMS, WFS, ArcGIS FeatureServer and MapServer, tile layers, and geospatial files — then maps, queries, and analyses them in the browser, or hands the URLs to QGIS and ArcGIS Pro. This site carries its documentation and how-to guides.',
    '',
    ...facts,
    '',
    '## Documentation',
    '',
    ...docs,
    '',
    '## Guides',
    '',
    ...guides,
    '',
    '## Product',
    '',
    ...product,
    '',
    '## Optional',
    '',
    ...optional,
    '',
  ].join('\n');

  return new Response(body, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
}
