<script module lang="ts">
	import { defineMeta } from '@storybook/sveltekit';
	import { fn } from 'storybook/test';
	import { m } from '#lib/paraglide/messages.js';
	import tokens from '../../../../static/tokens.json';
	import AcerolaSwatch from './acerola-swatch.svelte';

	const { Story } = defineMeta({
		title: 'Components/AcerolaSwatch',
		component: AcerolaSwatch,
		tags: ['autodocs'],
		args: { events: { copy: fn() } },
		parameters: {
			docs: {
				description: {
					component:
						'A color token: the color, its name and what it is for. Clicking it calls `events.copy` with the value; the page shows the confirmation through `ui.copied`.'
				}
			}
		}
	});

	type Args = {
		data: { name: string; role: string; value: string };
		events: { copy: (text: string) => void };
		ui?: { copied?: boolean };
	};

	const data = { name: 'primary', role: m['tokens.roles.primary'](), value: tokens.dark.primary };
</script>

{#snippet template(args: Args, context: { globals: Record<string, unknown> })}
	{const palette = $derived(context.globals.theme === 'light' ? tokens.light : tokens.dark)}
	<div class="max-w-56">
		<AcerolaSwatch {...args} data={{ ...args.data, value: palette.primary }} />
	</div>
{/snippet}

<Story name="Default" args={{ data }} {template} />

<Story name="Copied" args={{ data, ui: { copied: true } }} {template} />
