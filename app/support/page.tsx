import type { Metadata } from 'next';
import Link from 'next/link';
import {
  CHROME_EXTENSION_ID,
  CONTACT_EMAIL,
  EXTENSION_VERSION,
  SUPPORT_RESPONSE_DAYS,
} from '@/lib/constants';
import styles from './page.module.css';

export const metadata: Metadata = {
  title: 'Support',
  description:
    'Get help with Geo Hound: fix a service that will not load, find out why nothing is detected, or contact us. We reply within two business days.',
  alternates: { canonical: '/support' },
};

const COMMON = [
  {
    q: 'A service will not load in the workbench',
    body: (
      <>
        Almost always CORS: the service has not opted in to being read by a browser. Open the
        service&rsquo;s details in the popup and run the CORS test. If it says{' '}
        <code>Disabled</code>, nothing we can do will load it, and neither could any other
        browser app. Copy it for QGIS instead. The{' '}
        <Link href="/guides/why-wont-service-load-cors">full explanation is here</Link>.
      </>
    ),
  },
  {
    q: 'My layer only has some of the features',
    body: (
      <>
        Adding a layer fetches the features in your current map view, so you do not
        accidentally download a national dataset. If the server also capped the response, a{' '}
        <strong>Fetch all</strong> button appears on the layer card and pages through the
        whole thing. Do that before running analysis on everything.
      </>
    ),
  },
  {
    q: 'The extension is not detecting anything',
    body: (
      <>
        Check the site actually uses a GIS service: some maps are plain images. Check you have
        not silenced it under <strong>Settings</strong>, <strong>Disabled URLs</strong>. Note
        the big commercial basemaps (Google, Mapbox, and similar) are ignored on purpose.
        Reload the page after installing: the extension only sees requests made after it
        loaded.
      </>
    ),
  },
] as const;

export default function SupportPage() {
  return (
    <div className={styles.page}>
      <div className={`gh-wrap ${styles.inner}`}>
        <span className="gh-label gh-eyebrow">Support</span>
        <h1>Help with Geo Hound</h1>
        <p className={styles.lede}>
          Email <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a> and a person will
          reply, normally within {SUPPORT_RESPONSE_DAYS} business days. There is no ticket
          system and no bot.
        </p>

        <section className={styles.section}>
          <h2>Before you email</h2>
          <div className={styles.list}>
            {COMMON.map((item) => (
              <div key={item.q} className={styles.item}>
                <p className={styles.q}>{item.q}</p>
                <p className={styles.a}>{item.body}</p>
              </div>
            ))}
          </div>
          <p className={styles.more}>
            More in the <Link href="/docs/faq">FAQ</Link>, the{' '}
            <Link href="/docs/detector">detector docs</Link>, and the{' '}
            <Link href="/docs/workbench">workbench docs</Link>.
          </p>
        </section>

        <section className={styles.section}>
          <h2>Reporting a problem</h2>
          <p className={styles.a}>
            Email <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>. It helps enormously
            if you include the URL of the page you were on, what you expected, what happened,
            and your browser. If it is about a specific service, the service URL from the
            popup saves a round trip.
          </p>
          <dl className={styles.meta}>
            <div>
              <dt className="gh-label">Extension version</dt>
              <dd className="gh-mono">{EXTENSION_VERSION}</dd>
            </div>
            <div>
              <dt className="gh-label">Extension ID</dt>
              <dd className="gh-mono">{CHROME_EXTENSION_ID}</dd>
            </div>
            <div>
              <dt className="gh-label">Response time</dt>
              <dd className="gh-mono">{SUPPORT_RESPONSE_DAYS} business days</dd>
            </div>
          </dl>
        </section>

        <section className={styles.section}>
          <h2>Privacy and your data</h2>
          <p className={styles.a}>
            What Geo Hound collects and sends is set out in the{' '}
            <Link href="/privacy">privacy policy</Link>. Your catalog and sessions live on your
            own machine: <strong>Clear All</strong> in the popup, <strong>Start fresh</strong>{' '}
            in the workbench, or uninstalling removes them.
          </p>
        </section>

        <section className={styles.section}>
          <h2>Custom work</h2>
          <p className={styles.a}>
            Want a custom GIS tool or web map built? That is a different conversation: see{' '}
            <Link href="/services">custom work</Link>.
          </p>
        </section>
      </div>
    </div>
  );
}
