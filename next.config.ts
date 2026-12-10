import type { NextConfig } from 'next';
import createMDX from '@next/mdx';

const nextConfig: NextConfig = {
  /* Guides and docs are authored as .mdx so the prose can be edited without
     touching a component, per the brief's "content lives in easily editable
     places" rule. */
  pageExtensions: ['ts', 'tsx', 'mdx'],
  /* Pages for the retired Assistant and credit sales (removed 2026-12-11).
     Permanent redirects keep old links and search results working. */
  async redirects() {
    return [
      { source: '/pricing', destination: '/', permanent: true },
      { source: '/billing', destination: '/', permanent: true },
      { source: '/docs/assistant', destination: '/docs/workbench', permanent: true },
      {
        source: '/guides/ai-gis-assistant-talk-to-your-map',
        destination: '/guides/browser-gis-analysis-without-qgis',
        permanent: true,
      },
    ];
  },
};

const withMDX = createMDX({});

export default withMDX(nextConfig);
