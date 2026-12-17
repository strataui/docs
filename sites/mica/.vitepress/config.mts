import { defineConfig } from 'vitepress';

export default defineConfig({
  title: 'Mica',
  description: 'A pure-Rust ECMAScript runtime with a W3C DOM simulation. No V8, no C++.',
  lang: 'en-US',
  cleanUrls: true,
  lastUpdated: true,
  head: [
    ['link', { rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' }],
    ['meta', { name: 'theme-color', content: '#08090a' }],
    ['meta', { property: 'og:title', content: 'Mica | Strata ecosystem' }],
    ['meta', { property: 'og:description', content: 'A pure-Rust ECMAScript runtime with a W3C DOM simulation. No V8, no C++.' }],
    ['meta', { property: 'og:url', content: 'https://mica.larvance.com' }]
  ],
  themeConfig: {
    logo: '/logo.svg',
    siteTitle: 'Mica',
    nav: [
      { text: 'Guide', link: '/guide/runtime' }, { text: 'Codegen', link: '/guide/codegen' },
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
        { text: 'Guide', items: [{ text: 'Runtime', link: '/guide/runtime' }, { text: 'DOM Simulation', link: '/guide/dom' }, { text: 'ESM Codegen', link: '/guide/codegen' }, { text: 'Embedding', link: '/guide/embedding' }] }
    ],
    socialLinks: [{ icon: 'github', link: 'https://github.com/strataui/mica' }],
    search: { provider: 'local' },
    footer: { message: 'Part of the Strata ecosystem. MIT licensed.', copyright: 'Copyright (c) 2026 larvance' },
    outline: { level: [2, 3], label: 'On this page' }
  }
});
