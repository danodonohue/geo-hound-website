/**
 * Single point of change for every value the owner expects to edit after launch.
 * Nothing in this file may be duplicated into a component, a string of copy, or
 * an image. If a number appears on the site, it is read from here.
 *
 * House rule: no emoji or dingbat characters anywhere in this codebase.
 */

/* --------------------------------------------------------------------------
   Identity and URLs
   -------------------------------------------------------------------------- */

/** Confirmed by the owner. Matches the HTTP-Referer the chat proxy already sends. */
export const SITE_DOMAIN = 'geohound.app';
export const SITE_URL = `https://${SITE_DOMAIN}`;

/**
 * PENDING OWNER CONFIRMATION. Working candidate from the brief.
 * Used by /support, /services, the footer imprint, and the contact form target.
 */
export const CONTACT_EMAIL = 'geohound@mapscaping.com';

/**
 * Confirmed by the owner 2026-07-22. The MapScaping business entity as it
 * appears on the Stripe account and must appear on the store listing's EU
 * trader disclosure. The site imprint and /terms match this exactly.
 */
export const SELLER_NAME = 'MapScaping Limited';

/** True once the owner has confirmed the legal seller identity. Gates a build check. */
export const SELLER_NAME_CONFIRMED = true;

/**
 * Live on the Chrome Web Store as of 2026-07-17.
 *
 * Deliberately stored without the authuser and hl query parameters the owner's
 * dashboard link carried: authuser=0 is specific to a signed-in Google profile
 * and misroutes anyone whose default profile differs. The canonical detail URL
 * is the one to publish.
 */
export const CHROME_STORE_URL: string | null =
  'https://chromewebstore.google.com/detail/geo-hound/nooldeimgcodenhncjkjagbmppdinhfe';

/** Assigned by the Chrome Web Store. Useful for support instructions. */
export const CHROME_EXTENSION_ID = 'nooldeimgcodenhncjkjagbmppdinhfe';

/**
 * PENDING. Google Analytics measurement ID (format G-XXXXXXXXXX). While null,
 * no analytics script is injected and no consent banner is shown, so local and
 * preview builds stay clean.
 */
export const GA_MEASUREMENT_ID: string | null = null;

export const MAPSCALING_URL = 'https://mapscaping.com';
export const PODCAST_URL = 'https://mapscaping.com/podcast';

/* --------------------------------------------------------------------------
   Product facts
   Verified against the extension source on 2026-07-17, not copied from memory.
   -------------------------------------------------------------------------- */

/** Extension version from manifest.json. */
export const EXTENSION_VERSION = '1.9';

/* --------------------------------------------------------------------------
   Legal page dates
   Bump when the substantive content of the page changes.
   -------------------------------------------------------------------------- */

export const PRIVACY_LAST_UPDATED = '2026-12-11';
export const TERMS_LAST_UPDATED = '2026-12-11';

/** Support response expectation stated on /support. */
export const SUPPORT_RESPONSE_DAYS = 2;

/* --------------------------------------------------------------------------
   Derived helpers
   -------------------------------------------------------------------------- */

export const IS_STORE_LIVE = CHROME_STORE_URL !== null;

/** The one place the coming-soon wording lives. */
export const INSTALL_CTA_LABEL = IS_STORE_LIVE
  ? 'Add to Chrome'
  : 'Coming soon to the Chrome Web Store';
