<script module lang="ts">
	import { defineMeta } from '@storybook/sveltekit';
	import { m } from '#lib/paraglide/messages.js';
	import { fileUrl } from '#lib/utils/url.util.ts';
	import AcerolaHero from './acerola-hero.svelte';

	const { Story } = defineMeta({
		title: 'Brand/AcerolaHero',
		component: AcerolaHero,
		tags: ['autodocs'],
		parameters: {
			layout: 'fullscreen',
			docs: {
				description: {
					component:
						'Brand poster: Titan One lettering, mascot, running tapes and stickers. Brand moments only, once per site. With reduced motion it stands still.'
				}
			}
		}
	});

	const stickers = [
		{ text: m['hero.stickers.nerd'](), tone: 'warning' as const },
		{ text: m['hero.stickers.p2p'](), tone: 'info' as const },
		{ text: m['hero.stickers.open'](), tone: 'success' as const }
	];
	const phrases = stickers.map((sticker) => sticker.text);
	const data = {
		word: 'Acerola',
		mascot: fileUrl('/logos/mascot/default/svg/foreground.svg'),
		tape: [phrases, phrases]
	};
</script>

<Story name="Default" args={{ data, ui: { stickers } }} />

<Story
	name="With copy"
	args={{ data, ui: { stickers } }}
	parameters={{
		docs: { description: { story: '`children` holds the text and actions below the stage.' } }
	}}
>
	{#snippet template(args)}
		<AcerolaHero {...args}>
			<p class="max-w-xl text-lg text-pretty">{m['hero.lead']()}</p>
		</AcerolaHero>
	{/snippet}
</Story>
