<script module lang="ts">
	import { defineMeta } from '@storybook/sveltekit';
	import AcerolaCode from './acerola-code.svelte';

	const { Story } = defineMeta({
		title: 'Components/AcerolaCode',
		component: AcerolaCode,
		tags: ['autodocs'],
		parameters: {
			docs: {
				description: {
					component:
						'Code panel with a copy button that confirms the copy. Takes a single snippet (`code` + `label`) or several `tabs`.'
				}
			}
		}
	});

	const LINK = '<link rel="stylesheet" href="https://cdn.acerola.app/css/acerola.css" />';
	const IMPORTS = [
		"@import 'tailwindcss';",
		"@import 'https://cdn.acerola.app/css/tailwind.css';",
		"@import 'https://cdn.acerola.app/css/components.css';"
	].join('\n');
	const LONG = Array.from({ length: 30 }, (_, i) => `echo "line ${i + 1}"`).join('\n');
</script>

<Story name="Single snippet" args={{ data: { label: 'html', code: LINK } }} />

<Story
	name="Tabs"
	args={{
		data: {
			tabs: [
				{ id: 'html', label: 'html', code: LINK },
				{ id: 'css', label: 'css', code: IMPORTS }
			]
		}
	}}
/>

<Story
	name="Scrollable"
	args={{ data: { label: 'shell', code: LONG }, ui: { maxHeight: 'sm' } }}
	parameters={{
		docs: { description: { story: '`ui.maxHeight` limits the body, which then scrolls.' } }
	}}
/>
