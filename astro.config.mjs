// @ts-check
import cloudflare from '@astrojs/cloudflare';

import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import { defineConfig } from 'astro/config';

// https://astro.build/config
export default defineConfig({
	site: 'https://alek.se',
	adapter: cloudflare(),
	integrations: [mdx(), sitemap()],
	redirects: {
		'/blog': '/posts',
		'/blog/[...slug]': '/posts/[...slug]',
	},
});
