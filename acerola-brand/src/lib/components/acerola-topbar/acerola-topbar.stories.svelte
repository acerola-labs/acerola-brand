<script module lang="ts">
	import { defineMeta } from '@storybook/sveltekit';
	import AcerolaTopbar from './acerola-topbar.svelte';

	const { Story } = defineMeta({
		title: 'Layout/AcerolaTopbar',
		component: AcerolaTopbar,
		tags: ['autodocs'],
		parameters: {
			layout: 'fullscreen',
			docs: {
				description: {
					component:
						'Top bar with the sections, the language and the theme. Below 768px the sections move to a scrollable row. Both choices are saved in the cookies every Acerola site shares.'
				}
			}
		}
	});
</script>

<Story name="Default" />
