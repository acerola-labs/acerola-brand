<script module lang="ts">
	import { defineMeta } from '@storybook/sveltekit';
	import { m } from '#lib/paraglide/messages.js';
	import AcerolaSplash from './acerola-splash.svelte';

	const { Story } = defineMeta({
		title: 'Brand/AcerolaSplash',
		component: AcerolaSplash,
		tags: ['autodocs'],
		parameters: {
			layout: 'fullscreen',
			docs: {
				// It covers the window, so on the docs page it plays inside its own frame.
				story: { inline: false, height: '420px' },
				description: {
					component:
						'Opening of a site: the logo draws itself, takes its colors and leaves. It plays once per load; remount the story to see it again. With reduced motion it never shows.'
				}
			}
		}
	});
</script>

<Story name="Default" args={{ ui: { label: m['splash.label']() } }} />
