import { defineConfig } from 'vitepress';

export default defineConfig({
  title: 'Slate',
  description: 'A native code editor and IDE built on Strata. Built-in syntax for 47 languages, live syntax errors, language servers as extensions, and an online signed Marketplace.',
  lang: 'en-US',
  cleanUrls: true,
  lastUpdated: true,
  head: [
    ['link', { rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' }],
    ['meta', { name: 'theme-color', content: '#08090a' }],
    ['meta', { property: 'og:title', content: 'Slate | Strata ecosystem' }],
    ['meta', { property: 'og:description', content: 'A native code editor and IDE built on Strata. Built-in syntax for 47 languages, live syntax errors, language servers as extensions, and an online signed Marketplace.' }],
    ['meta', { property: 'og:url', content: 'https://slate.larvance.com' }]
  ],
  themeConfig: {
    logo: '/logo.svg',
    siteTitle: 'Slate',
    nav: [
      { text: 'Guide', link: '/guide/getting-started' }, { text: 'Languages', link: '/guide/languages' }, { text: 'Marketplace', link: '/guide/marketplace' },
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
        { text: 'Getting Started', items: [{ text: 'Introduction', link: '/guide/getting-started' }, { text: 'Built-in Languages', link: '/guide/languages' }, { text: 'Syntax Errors', link: '/guide/syntax-errors' }, { text: 'Color Rulebook', link: '/guide/color-rulebook' }] },
        { text: 'Extensions', items: [{ text: 'Language Servers', link: '/guide/language-servers' }, { text: 'Marketplace', link: '/guide/marketplace' }, { text: 'Authoring Extensions', link: '/guide/authoring' }] },
        { text: 'Internals', items: [{ text: 'Architecture', link: '/guide/architecture' }] }
    ],
    socialLinks: [{ icon: 'github', link: 'https://github.com/strataui/slate' }],
    search: { provider: 'local' },
    footer: { message: 'Part of the Strata ecosystem. MIT licensed.', copyright: 'Copyright (c) 2026 larvance' },
    outline: { level: [2, 3], label: 'On this page' }
  }
});
