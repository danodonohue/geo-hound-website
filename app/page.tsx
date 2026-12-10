import type { Metadata } from 'next';
import Link from 'next/link';
import { Plate } from '@/components/Plate';
import { InstallCta } from '@/components/InstallCta';
import {
  ArrowRightIcon,
  BuildingsIcon,
  CheckIcon,
  CompassIcon,
  CrosshairIcon,
  PlantIcon,
  StackIcon,
} from '@/components/icons';
import { SERVICE_GROUPS, SERVICE_TYPE_COUNT, USE_CASES } from '@/lib/content';
import { MAPSCALING_URL, SITE_URL } from '@/lib/constants';
import styles from './page.module.css';

export const metadata: Metadata = {
  /* absolute so the homepage title is not double-branded by the "| Geo Hound"
     template in the root layout. */
  title: { absolute: 'Geo Hound: find the GIS data behind any web map' },
  description:
    'Free browser extension for Chrome and Edge that detects the WMS, WFS, and ArcGIS services behind any web map as you browse, then maps and analyses them in your browser.',
  alternates: { canonical: '/' },
};

const CASE_ICONS = {
  compass: CompassIcon,
  buildings: BuildingsIcon,
  plant: PlantIcon,
} as const;

/* Structured data. SoftwareApplication on the landing page per the brief.
   Geo Hound is free: one zero-price offer, nothing else is sold. */
function StructuredData() {
  const json = {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: 'Geo Hound',
    applicationCategory: 'BrowserApplication',
    operatingSystem: 'Chrome, Microsoft Edge',
    description:
      'Browser extension for Chrome and Microsoft Edge that detects GIS services and files on any web page, then maps, queries, and analyses them in the browser.',
    url: SITE_URL,
    offers: [
      {
        '@type': 'Offer',
        price: '0',
        priceCurrency: 'USD',
        description: 'Free. Detector and Workbench included, no account needed.',
      },
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(json) }}
    />
  );
}

export default function LandingPage() {
  return (
    <>
      <StructuredData />

      {/* 1. Hero */}
      <section className={`${styles.hero} gh-graticule`}>
        <div className={`gh-wrap ${styles.heroGrid}`}>
          <div>
            <span className="gh-label gh-eyebrow">Browser extension</span>
            <h1 className={styles.heroTitle}>
              The GIS data behind any web map. Found, saved, ready to analyse.
            </h1>
            <p className={styles.heroSub}>
              Geo Hound spots the map services on a page as you browse, then lets you map,
              query, and analyse them right in your browser. No DevTools. No desktop GIS
              required.
            </p>
            <div className={styles.heroActions}>
              <InstallCta />
              <Link href="/how-it-works" className="gh-btn gh-btn--lg">
                See how it works
                <ArrowRightIcon size={15} />
              </Link>
            </div>
            <p className={styles.heroNote}>
              Free in Chrome or Edge. No account, no sign-up, nothing to buy.
            </p>
          </div>

          <Plate
            fig="01"
            caption="WORKBENCH / SAVED SERVICE AS A LIVE LAYER"
            priority
            src="/shots/workbench-hero.jpg"
            alt="The Geo Hound workbench with four council layers, flood prone areas, park extents, stormwater watercourses and notable trees, drawn over satellite imagery, the layer list on the left and a legend on the right."
          />
        </div>
      </section>

      {/* 2. The pain, in one image */}
      <section className={`gh-section ${styles.pain}`}>
        <div className="gh-wrap">
          <span className="gh-label gh-eyebrow">The old way</span>
          <h2 className="gh-measure">
            You should not need the network tab to find out what is drawing the map.
          </h2>
          <div className={styles.painGrid}>
            <div>
              <div className={styles.painHead}>
                <span className="gh-label">Before</span>
                <span className="gh-faint" style={{ fontSize: 13 }}>
                  Open DevTools, watch requests, scroll, guess, copy, clean up the URL.
                </span>
              </div>
              <Plate
                fig="02a"
                caption="DEVTOOLS / NETWORK TAB ON A PUBLIC MAP VIEWER"
                src="/shots/devtools-network.jpg"
                alt="A public map viewer with the browser DevTools Network tab open beside it, showing a hundred-plus tile and export requests you would have to scroll through and decode by hand to find the service URL."
              />
            </div>
            <div>
              <div className={styles.painHead}>
                <span className="gh-label">After</span>
                <span className="gh-faint" style={{ fontSize: 13 }}>
                  Browse the map. The services are caught, named, and saved.
                </span>
              </div>
              <Plate
                fig="02b"
                caption="GEO HOUND / POPUP WITH DETECTED SERVICES"
                src="/shots/popup-detected-services.jpg"
                alt="The Geo Hound popup over a public flood hazard web map, listing the six GIS services it detected on the page in a folder, with a search box and buttons to copy the URL or open the service in QGIS or ArcGIS."
              />
            </div>
          </div>
        </div>
      </section>

      {/* 3. Three layers */}
      <section className="gh-section">
        <div className="gh-wrap">
          <span className="gh-label gh-eyebrow">How it fits together</span>
          <h2 className="gh-measure">Two parts, in the order you meet them.</h2>

          <div className={styles.layerRow}>
            <div className={styles.layerCopy}>
              <span className={styles.layerNum}>
                <CrosshairIcon size={22} className={styles.layerIcon} />
                <span className="gh-label">Part 1 / Detector</span>
                <span className={styles.priceTag}>free</span>
              </span>
              <h3 className={styles.layerTitle}>It watches the network so you do not have to.</h3>
              <p className={styles.layerBody}>
                As you browse, Geo Hound reads the traffic and the page for geospatial
                services and files, and saves what it finds with its metadata. The toolbar
                badge counts them as they arrive.
              </p>
              <ul className={styles.featureList}>
                <li>
                  <CheckIcon size={16} />
                  <span>
                    Detects {SERVICE_TYPE_COUNT} service and file types, from WMS and
                    FeatureServer to OGC API and GeoPackage.
                  </span>
                </li>
                <li>
                  <CheckIcon size={16} />
                  <span>
                    Saves title, provider, layers, keywords, CRS, and bounding box. Sort into
                    folders, search across the lot.
                  </span>
                </li>
                <li>
                  <CheckIcon size={16} />
                  <span>
                    Tests CORS, and hands you the URL pre-formatted for QGIS or ArcGIS Pro.
                  </span>
                </li>
              </ul>
            </div>
            <Plate
              fig="03"
              caption="DETECTOR / SERVICE CARD, METADATA AND CORS BADGE"
              src="/shots/service-metadata.jpg"
              alt="A service metadata panel in the Geo Hound popup showing the title, provider, description, layer count, and keywords for a detected map service, with save and cancel actions."
            />
          </div>

          <div className={styles.layerRow}>
            <div className={styles.layerCopy}>
              <span className={styles.layerNum}>
                <StackIcon size={22} className={styles.layerIcon} />
                <span className="gh-label">Part 2 / Workbench</span>
                <span className={styles.priceTag}>free</span>
              </span>
              <h3 className={styles.layerTitle}>A GIS workspace, in a browser tab.</h3>
              <p className={styles.layerBody}>
                Saved services become live map layers. Import your own files alongside them,
                then do the work: filter, select, analyse, symbolize, export. Sessions save
                themselves and come back when you return.
              </p>
              <ul className={styles.featureList}>
                <li>
                  <CheckIcon size={16} />
                  <span>
                    Attribute table with an AND/OR filter builder, column stats, and CSV
                    export.
                  </span>
                </li>
                <li>
                  <CheckIcon size={16} />
                  <span>
                    Buffer, spatial join, nearest distance, select by location, split
                    multipart. Result layers chain into further analysis.
                  </span>
                </li>
                <li>
                  <CheckIcon size={16} />
                  <span>
                    Export to GeoJSON, KML, Shapefile, XLSX, CSV, a PNG map, or a PDF report.
                  </span>
                </li>
              </ul>
            </div>
            <Plate
              fig="04"
              caption="WORKBENCH / A BUFFER RESULT OVER IMAGERY"
              src="/shots/workbench-buffer.jpg"
              alt="The Geo Hound workbench with the analysis tools open on the left and 400-metre buffers drawn around selected school locations over satellite imagery, both layers named in the legend."
            />
          </div>

        </div>
      </section>

      {/* 4. Use-case vignettes */}
      <section className="gh-section">
        <div className="gh-wrap">
          <span className="gh-label gh-eyebrow">Who uses it</span>
          <h2 className="gh-measure">Different jobs, the same public map data.</h2>
          <div className={styles.caseGrid}>
            {USE_CASES.map((c) => {
              const CaseIcon = CASE_ICONS[c.icon];
              return (
                <article key={c.audience} className="gh-card">
                  <CaseIcon size={24} className={styles.caseIcon} />
                  <h3 style={{ fontSize: '0.9375rem' }}>{c.audience}</h3>
                  <p className={styles.caseBody}>{c.body}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5. Service-type wall */}
      <section className={`gh-section ${styles.wall}`}>
        <div className="gh-wrap">
          <span className="gh-label gh-eyebrow">What it catches</span>
          <h2 className="gh-measure">
            {SERVICE_TYPE_COUNT} service and file types, detected as you browse.
          </h2>
          <div className={styles.wallGrid}>
            {SERVICE_GROUPS.map((group) => (
              <div key={group.heading} className={styles.wallGroup}>
                <p className="gh-label">{group.heading}</p>
                <ul className={styles.wallList}>
                  {group.items.map((item) => (
                    <li key={item} className={styles.chip}>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <p className={styles.wallLink}>
            New to any of these? The <Link href="/guides">guides</Link> explain how to find
            each one behind a web map and get it into QGIS or the workbench.
          </p>
        </div>
      </section>

      {/* 6. Free */}
      <section className="gh-section">
        <div className={`gh-wrap ${styles.teaser}`}>
          <div>
            <span className="gh-label gh-eyebrow">Price</span>
            <h2>Free. No account, nothing to buy.</h2>
            <ul className={styles.teaserPoints}>
              <li>
                <CheckIcon size={16} />
                <span>The detector and the workbench are free to use, with no time limit.</span>
              </li>
              <li>
                <CheckIcon size={16} />
                <span>No sign-up and no login. Your catalog stays in your browser.</span>
              </li>
              <li>
                <CheckIcon size={16} />
                <span>No ads, no tracking, no analytics in the extension.</span>
              </li>
            </ul>
          </div>
          <InstallCta />
        </div>
      </section>

      {/* 7. MapScaping strip */}
      <section className={`gh-section ${styles.strip}`}>
        <div className="gh-wrap">
          <div className={styles.stripInner}>
            <div className={styles.stripCopy}>
              <span className="gh-label gh-eyebrow">
                From the maker of the MapScaping Podcast
              </span>
              <p>
                Geo Hound is a MapScaping product, built by a GIS specialist who got tired of
                digging through network requests to find the data behind a map.
              </p>
            </div>
            <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
              <Link href="/about" className="gh-btn">
                Read the story
              </Link>
              <a href={MAPSCALING_URL} className="gh-btn">
                mapscaping.com
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
