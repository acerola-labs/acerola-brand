<script module lang="ts">
	import { defineMeta } from '@storybook/sveltekit';
	import { fn } from 'storybook/test';
	import { errorKind } from '#lib/utils/error.util.ts';
	import { fileUrl } from '#lib/utils/url.util.ts';
	import AcerolaErrorScreen from './acerola-error-screen.svelte';

	const { Story } = defineMeta({
		title: 'Screens/AcerolaErrorScreen',
		component: AcerolaErrorScreen,
		tags: ['autodocs'],
		args: { events: { onRetry: fn(), onBack: fn() } },
		parameters: {
			docs: {
				description: {
					component:
						'The one screen for any error. The primary action follows the kind: 4xx goes home, 5xx, timeout, rate limit and offline try again. It never shows the raw error message.'
				}
			}
		}
	});

	const data = (status: number, online = true) => ({
		status,
		kind: errorKind(status, online),
		mascot: fileUrl('/logos/mascot/default/svg/foreground.svg'),
		homeHref: '/'
	});
</script>

<Story name="Not found" args={{ data: data(404) }} />

<Story name="Forbidden" args={{ data: data(403) }} />

<Story name="Server error" args={{ data: data(500) }} />

<Story
	name="Offline"
	args={{ data: data(0, false) }}
	parameters={{ docs: { description: { story: 'No connection has no code to show.' } } }}
/>

<Story
	name="Full page"
	args={{ data: data(404), ui: { page: true } }}
	parameters={{
		layout: 'fullscreen',
		docs: {
			description: { story: '`ui.page` fills the window, as `+error.svelte` uses it.' }
		}
	}}
/>
