<script module lang="ts">
	import { defineMeta } from '@storybook/sveltekit';
	import { m } from '#lib/paraglide/messages.js';
	import AcerolaSection from './acerola-section.svelte';

	const { Story } = defineMeta({
		title: 'Layout/AcerolaSection',
		component: AcerolaSection,
		tags: ['autodocs'],
		parameters: {
			layout: 'fullscreen',
			docs: {
				description: {
					component:
						'Page section: eyebrow, title, optional lead and the content. `data.id` is the anchor and names the section for screen readers.'
				}
			}
		}
	});

	type Data = { id: string; eyebrow: string; title: string; lead?: string };

	const data: Data = {
		id: 'brand',
		eyebrow: m['home.brand.eyebrow'](),
		title: m['home.brand.title']()
	};
</script>

{#snippet template(args: { data: Data })}
	<AcerolaSection data={args.data}>
		<div class="h-32 rounded-card bg-card shadow-lift"></div>
	</AcerolaSection>
{/snippet}

<Story name="Default" args={{ data: { ...data, lead: m['home.brand.lead']() } }} {template} />

<Story name="Without lead" args={{ data }} {template} />
