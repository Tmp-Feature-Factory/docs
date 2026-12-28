import { defineConfig } from 'vitepress'

export default defineConfig({
  title: 'Helix Docs',
  description: 'Native desktop focus timer — product docs for Helix',
  base: '/docs/',
  cleanUrls: true,
  lastUpdated: true,
  themeConfig: {
    logo: '/helix-mark.svg',
    siteTitle: 'Helix',
    nav: [
      { text: 'Guide', link: '/guide/introduction' },
      { text: 'Screens', link: '/guide/screens' },
      { text: 'API', link: '/api/control-plane' },
      {
        text: 'Repos',
        items: [
          { text: 'Core', link: 'https://github.com/Tmp-Feature-Factory/core' },
          { text: 'Tests', link: 'https://github.com/Tmp-Feature-Factory/tests' },
          { text: 'Docs', link: 'https://github.com/Tmp-Feature-Factory/docs' },
        ],
      },
    ],
    sidebar: {
      '/guide/': [
        {
          text: 'Guide',
          items: [
            { text: 'Introduction', link: '/guide/introduction' },
            { text: 'Install', link: '/guide/install' },
            { text: 'Screens', link: '/guide/screens' },
            { text: 'Saved data', link: '/guide/saved-data' },
            { text: 'Themes', link: '/guide/themes' },
            { text: 'Workflow', link: '/guide/workflow' },
          ],
        },
      ],
      '/api/': [
        {
          text: 'API',
          items: [
            { text: 'Control plane', link: '/api/control-plane' },
            { text: 'Screen actions', link: '/api/screen-actions' },
          ],
        },
      ],
    },
    socialLinks: [
      { icon: 'github', link: 'https://github.com/Tmp-Feature-Factory/core' },
    ],
    footer: {
      message: 'Helix playground docs for Feature Factory',
      copyright: 'Tmp-Feature-Factory',
    },
    search: { provider: 'local' },
  },
})
