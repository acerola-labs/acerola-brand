import type { StorybookConfig } from '@storybook/sveltekit';

/** The public Storybook of the design system (https://storybook.acerola.app): built from src/. */
const config: StorybookConfig = {
	stories: ['../src/**/*.stories.svelte'],
	addons: ['@storybook/addon-a11y', '@storybook/addon-docs'],
	framework: '@storybook/sveltekit',
	// Only what the components use: banners/, prints/, icons/ and downloads/ belong to the CDN.
	// SvelteKit copies the rest of static/ anyway: public/.assetsignore keeps it out of the deploy.
	staticDirs: [
		{ from: './public', to: '/' },
		{ from: '../static/css', to: '/css' },
		{ from: '../static/fonts', to: '/fonts' },
		{ from: '../static/logos', to: '/logos' }
	],
	core: { disableTelemetry: true }
};

export default config;
