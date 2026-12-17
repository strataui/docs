import { defineConfig } from 'vitepress';

export default defineConfig({
  title: 'Earth',
  description: 'High-precision f64 geospatial engine for Strata: WGS84 geodesy, quadtree tile streaming and digital twins.',
  lang: 'en-US',
  cleanUrls: true,
  lastUpdated: true,
  head: [
    ['link', { rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' }],
    ['meta', { name: 'theme-color', content: '#08090a' }],
    ['meta', { property: 'og:title', content: 'Earth | Strata ecosystem' }],
    ['meta', { property: 'og:description', content: 'High-precision f64 geospatial engine for Strata: WGS84 geodesy, quadtree tile streaming and digital twins.' }],
    ['meta', { property: 'og:url', content: 'https://earth.larvance.com' }]
  ],
  themeConfig: {
    logo: '/logo.svg',
    siteTitle: 'Earth',
    nav: [
      { text: 'Guide', link: '/guide/quick-start' }, { text: 'Concepts', link: '/guide/geodesy' },
      {
        text: 'Ecosystem',
        items: [
          { text: 'Strata Framework', link: 'https://strata.larvance.com' },
          { text: 'Slate IDE', link: 'https://slate.larvance.com' },
          { text: 'Onyx Browser', link: 'https://onyx.larvance.com' },
          { text: 'Mica Engine', link: 'https://mica.larvance.com' },
          { text: 'Strata Earth', link: 'https://earth.larvance.com' },
          { text: 'All crates', link: 'https://strata.larvance.com/crates/' }
        ]
      }
    ],
    sidebar: [
        { text: 'Guide', items: [{ text: 'Quick Start', link: '/guide/quick-start' }, { text: 'Geodesy', link: '/guide/geodesy' }, { text: 'Tiles and LOD', link: '/guide/tiles' }] }
    ],
    socialLinks: [{ icon: 'github', link: 'https://github.com/strataui/earth' }],
    search: { provider: 'local' },
    footer: { message: 'Part of the Strata ecosystem. MIT licensed.', copyright: 'Copyright (c) 2026 larvance' },
    outline: { level: [2, 3], label: 'On this page' }
  }
});
