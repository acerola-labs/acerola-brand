/// <reference types="vite/client" />
import type { Preview } from '@storybook/sveltekit';
import { overwriteSetLocale } from '#lib/paraglide/runtime.js';
import {
	LOCALE_COOKIE,
	readCookie,
	THEME_COOKIE,
	writeCookie
} from '#lib/utils/preference.util.ts';
// The site's stylesheet and the shared locale cookie: stories look and speak like the brand book.
import '../src/hooks.client.ts';
import '../src/routes/layout.css';
import './storybook.css';

// The real setLocale() goes to /pt-br/… or /en/…, which do not exist here: save the choice in the
// shared cookie and reload the story instead. Paraglide's first getLocale() also calls this, with
// reload: false; reloading there would never end.
overwriteSetLocale((locale, options) => {
	if (options?.reload === false) return;
	writeCookie(LOCALE_COOKIE, locale);
	location.reload();
});

const preview: Preview = {
	globalTypes: {
		theme: {
			name: 'Theme',
			toolbar: {
				icon: 'paintbrush',
				items: [
					{ value: 'dark', title: 'Dark' },
					{ value: 'light', title: 'Light' }
				],
				dynamicTitle: true
			}
		}
	},
	initialGlobals: {
		// The theme every Acerola site shares (acerola-design, 11.1); dark without a cookie.
		theme: readCookie(THEME_COOKIE) === 'light' ? 'light' : 'dark'
	},
	decorators: [
		(Story, context) => {
			document.documentElement.dataset.theme =
				context.globals.theme === 'light' ? 'light' : 'dark';
			return Story();
		}
	],
	parameters: {
		docs: { source: { type: 'dynamic', language: 'svelte' } },
		a11y: { test: 'todo' }
	}
};

export default preview;
