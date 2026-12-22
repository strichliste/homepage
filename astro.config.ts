import { satteri } from '@astrojs/markdown-satteri';
import sitemap from '@astrojs/sitemap';
import { defineConfig, fontProviders } from 'astro/config';
import { scrollableTables } from './src/lib/satteri-tables';

export default defineConfig({
  site: 'https://www.strichliste.org',
  integrations: [sitemap()],
  // Downloaded at build time and served from this site, no third-party requests.
  fonts: [
    {
      provider: fontProviders.fontsource(),
      name: 'Atkinson Hyperlegible Next',
      cssVariable: '--font-sans',
      weights: [400, 700, 800],
      styles: ['normal'],
      subsets: ['latin'],
      fallbacks: ['system-ui', 'sans-serif'],
    },
    {
      provider: fontProviders.fontsource(),
      name: 'Atkinson Hyperlegible Mono',
      cssVariable: '--font-mono',
      weights: [400],
      styles: ['normal'],
      subsets: ['latin'],
      fallbacks: ['ui-monospace', 'monospace'],
    },
    {
      provider: fontProviders.fontsource(),
      name: 'Reenie Beanie',
      cssVariable: '--font-pen',
      weights: [400],
      styles: ['normal'],
      subsets: ['latin'],
      fallbacks: ['cursive'],
    },
  ],
  markdown: {
    processor: satteri({ hastPlugins: [scrollableTables] }),
    shikiConfig: { theme: 'github-light-high-contrast' },
  },
});
