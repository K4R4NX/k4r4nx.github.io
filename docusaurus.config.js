// @ts-check
// Docusaurus config for k4r4nx.github.io (neon dark theme).
// Docs: https://docusaurus.io/docs/api/docusaurus-config

/* Neon syntax-highlighting theme for code blocks (same palette as src/css/custom.css). */
const neonCode = {
  plain: {color: '#d4dbe8', backgroundColor: '#0e1119'},
  styles: [
    {types: ['comment', 'prolog', 'doctype', 'cdata'], style: {color: '#7d869c', fontStyle: 'italic'}},
    {types: ['keyword', 'selector', 'important', 'atrule'], style: {color: '#ff2bd6'}},
    {types: ['boolean', 'constant'], style: {color: '#4d9dff'}},
    {types: ['class-name', 'builtin', 'namespace', 'tag'], style: {color: '#00f0ff'}},
    {types: ['function', 'function-variable', 'method'], style: {color: '#ffd60a'}},
    {types: ['string', 'char', 'attr-value', 'template-string', 'regex'], style: {color: '#39ff88'}},
    {types: ['number', 'unit', 'hexcode'], style: {color: '#ff8a3d'}},
    {types: ['variable', 'parameter', 'property', 'attr-name', 'symbol'], style: {color: '#8fd3ff'}},
    {types: ['macro', 'directive', 'preprocessor', 'property-access'], style: {color: '#b26bff'}},
    {types: ['operator', 'punctuation'], style: {color: '#d4dbe8'}},
    {types: ['deleted'], style: {color: '#ff3860'}},
    {types: ['inserted'], style: {color: '#39ff88'}},
  ],
};

import fs from 'node:fs';

/* The Topics page exists only once blog/ holds a post (a <date>-<slug>/ folder or a .md/.mdx file). */
const hasPosts = fs.existsSync('blog') && fs.readdirSync('blog', {withFileTypes: true})
  .some((e) => e.isDirectory() || /\.mdx?$/.test(e.name));

/** @type {import('@docusaurus/types').Config} */
const config = {
  title: 'k4r4nx',
  tagline: 'Windows internals, ETW and offensive security research',
  favicon: 'https://github.com/k4r4nx.png', // GitHub profile picture

  future: {v4: true},

  // GitHub Pages user site: https://k4r4nx.github.io/
  url: 'https://k4r4nx.github.io',
  baseUrl: '/',
  organizationName: 'k4r4nx',
  projectName: 'k4r4nx.github.io',
  trailingSlash: true,

  onBrokenLinks: 'throw',
  customFields: {hasPosts},

  i18n: {defaultLocale: 'en', locales: ['en']},

  // JetBrains Mono (400, 700, italic 400). A <link> with preconnect loads faster than a CSS @import.
  headTags: [
    {tagName: 'link', attributes: {rel: 'preconnect', href: 'https://fonts.googleapis.com'}},
    {tagName: 'link', attributes: {rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: 'anonymous'}},
    {
      tagName: 'link',
      attributes: {
        rel: 'stylesheet',
        href: 'https://fonts.googleapis.com/css2?family=JetBrains+Mono:ital,wght@0,400;0,700;1,400&display=swap',
      },
    },
  ],

  presets: [
    [
      'classic',
      /** @type {import('@docusaurus/preset-classic').Options} */
      ({
        // One section only: everything is a blog post, sorted by date and tagged by topic.
        // The docs plugin stays loaded only because the local search needs it;
        // it holds one unlisted page (internal/search-support.mdx), no menu, no sidebar.
        docs: {path: 'internal', routeBasePath: 'internal', sidebarPath: false},
        blog: {
          showReadingTime: true,
          // Reading time at 230 words per minute (code included).
          readingTime: ({content, locale, defaultReadingTime}) =>
            defaultReadingTime({content, locale, options: {wordsPerMinute: 230}}),
          // No "Recent posts" column: posts get the full width (figures, code, tables).
          blogSidebarCount: 0,
          feedOptions: {type: ['rss', 'atom'], xslt: true},
          onInlineTags: 'ignore',
          onInlineAuthors: 'warn',
          onUntruncatedBlogPosts: 'ignore',
        },
        theme: {customCss: './src/css/custom.css'},
      }),
    ],
  ],

  // Click-to-zoom for images (src/clientModules/imageZoom.js)
  clientModules: ['./src/clientModules/imageZoom.js'],

  themes: [
    [
      '@easyops-cn/docusaurus-search-local',
      /** Ctrl+K full-text search, built at compile time (no external service). */
      ({
        hashed: true,
        indexDocs: false,
        indexBlog: true,
        highlightSearchTermsOnTargetPage: true,
        searchBarShortcutHint: true,
      }),
    ],
  ],

  themeConfig:
    /** @type {import('@docusaurus/preset-classic').ThemeConfig} */
    ({
      colorMode: {defaultMode: 'dark', disableSwitch: true, respectPrefersColorScheme: false},
      tableOfContents: {minHeadingLevel: 2, maxHeadingLevel: 4},
      navbar: {
        title: 'k4r4nx',
        hideOnScroll: false,
        items: [
          {to: '/blog/', label: 'Blog', position: 'left', activeBaseRegex: '^/blog/(?!tags)'},
          ...(hasPosts ? [{to: '/blog/tags/', label: 'Topics', position: 'left'}] : []),
          {href: 'https://github.com/k4r4nx', label: 'GitHub', position: 'right'},
        ],
      },
      footer: {
        style: 'dark',
        copyright: `© ${new Date().getFullYear()} k4r4nx :: built with Docusaurus`,
      },
      prism: {
        theme: neonCode,
        darkTheme: neonCode,
        additionalLanguages: ['powershell', 'nasm', 'rust', 'bash', 'json'],
      },
    }),
};

export default config;
