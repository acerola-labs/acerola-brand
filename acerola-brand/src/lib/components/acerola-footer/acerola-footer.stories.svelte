<script module lang="ts">
	import { defineMeta } from '@storybook/sveltekit';
	import AcerolaFooter from './acerola-footer.svelte';

	const { Story } = defineMeta({
		title: 'Layout/AcerolaFooter',
		component: AcerolaFooter,
		tags: ['autodocs'],
		parameters: {
			layout: 'fullscreen',
			docs: {
				description: {
					component:
						'Site footer with the support address and the author, the same on every Acerola site. The links come from `links.config.ts`.'
				}
			}
		}
	});
</script>

<Story name="Default" />
