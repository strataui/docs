import { defineConfig } from 'vitepress';

export default defineConfig({
  title: 'Onyx',
  description: 'A sovereign web browser in pure Rust. No Chromium, no WebKit, no system WebView.',
  lang: 'en-US',
  cleanUrls: true,
  lastUpdated: true,
  head: [
    ['link', { rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' }],
    ['meta', { name: 'theme-color', content: '#08090a' }],
    ['meta', { property: 'og:title', content: 'Onyx | Strata ecosystem' }],
    ['meta', { property: 'og:description', content: 'A sovereign web browser in pure Rust. No Chromium, no WebKit, no system WebView.' }],
    ['meta', { property: 'og:url', content: 'https://onyx.larvance.com' }]
  ],
  themeConfig: {
    logo: '/logo.svg',
    siteTitle: 'Onyx',
    nav: [
      { text: 'Guide', link: '/guide/architecture' }, { text: 'Build', link: '/guide/build' },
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
        { text: 'Guide', items: [{ text: 'Architecture', link: '/guide/architecture' }, { text: 'Reader Pipeline', link: '/guide/reader' }, { text: 'Build and Test', link: '/guide/build' }] }
    ],
    socialLinks: [{ icon: 'github', link: 'https://github.com/strataui/onyx' }],
    search: { provider: 'local' },
    footer: { message: 'Part of the Strata ecosystem. MIT licensed.', copyright: 'Copyright (c) 2026 larvance' },
    outline: { level: [2, 3], label: 'On this page' }
  }
});
