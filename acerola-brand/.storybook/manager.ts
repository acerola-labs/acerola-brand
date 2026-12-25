import {
	GLOBALS_UPDATED,
	SET_GLOBALS,
	STORY_RENDERED,
	UPDATE_GLOBALS
} from 'storybook/internal/core-events';
import { addons } from 'storybook/manager-api';
import { create } from 'storybook/theming';
import apps from './apps.json' with { type: 'json' };

type Theme = 'dark' | 'light';
type App = { id: string; themes?: Record<Theme, string> };

addons.setConfig({
	theme: create({
		base: 'dark',
		brandTitle: 'Acerola Design System',
		brandUrl: 'https://brand.acerola.app',
		brandImage: './logos/acerola/default/svg/foreground.svg',
		brandTarget: '_blank'
	})
});

const style = document.createElement('style');
style.textContent = `
  .sidebar-header a img {
    max-height: 34px;
    width: auto;
  }
`;
document.head.appendChild(style);

// Storybook sends the toolbar's theme only to its own stories: pass it on to the app on screen, with
// the name that app gives the theme (apps.json) when it is not dark/light.
addons.register('acerola/app-theme', (api) => {
	const sent = new Map<string, Theme>();

	const send = () => {
		const { refId } = api.getUrlState() as { refId?: string };
		const current = refId ?? api.getCurrentStoryData()?.refId;
		const app = (apps as App[]).find(({ id }) => id === current);
		const theme: Theme = api.getGlobals().theme === 'light' ? 'light' : 'dark';
		if (!app || sent.get(app.id) === theme) return;
		sent.set(app.id, theme);
		api.emit(UPDATE_GLOBALS, {
			globals: { theme: app.themes?.[theme] ?? theme },
			options: { target: `storybook-ref-${app.id}` }
		});
	};

	// A frame that just loaded starts at the app's own default.
	api.on(SET_GLOBALS, () => sent.clear());
	api.on(STORY_RENDERED, send);
	api.on(GLOBALS_UPDATED, send);
});
