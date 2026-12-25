<script module lang="ts">
	import { defineMeta } from '@storybook/sveltekit';
	import { m } from '#lib/paraglide/messages.js';
	import AcerolaDownloadCard from './acerola-download-card.svelte';

	const { Story } = defineMeta({
		title: 'Components/AcerolaDownloadCard',
		component: AcerolaDownloadCard,
		tags: ['autodocs'],
		parameters: {
			docs: {
				description: {
					component:
						'The whole card is the download link. `ui.primary` marks the main file of the list: at most one per screen.'
				}
			}
		}
	});

	const data = {
		title: m['downloads.brand.title'](),
		text: m['downloads.brand.text'](),
		href: 'https://cdn.acerola.app/downloads/acerola-brand.zip',
		file: 'acerola-brand.zip'
	};
</script>

<Story name="Default" args={{ data: { ...data, bytes: 1_843_200, files: 128 } }} />

<Story
	name="Primary"
	args={{ data: { ...data, bytes: 1_843_200, files: 128 }, ui: { primary: true } }}
/>

<Story
	name="Without size"
	args={{ data }}
	parameters={{
		docs: {
			description: { story: 'Without `bytes`, the last line shows only the file name.' }
		}
	}}
/>
