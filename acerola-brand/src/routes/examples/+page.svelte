<script lang="ts">
	import { ArrowRight, BookOpen, Check, Code, createIcons, Download } from 'lucide';
	import { onMount } from 'svelte';
	import AcerolaCode from '#lib/components/acerola-code/acerola-code.svelte';
	import AcerolaSection from '#lib/components/acerola-section/acerola-section.svelte';
	import { EXAMPLES, MASCOT_URL } from '#lib/data/examples.ts';
	import { m } from '#lib/paraglide/messages.js';
	import { absoluteFileUrl, fileUrl } from '#lib/utils/url.util.ts';

	/** The rendered example uses the relative path; the code shows this server's full address. */
	const MASCOT = '/logos/mascot/default/svg/foreground.svg';
	const renderMascot = fileUrl(MASCOT);
	let codeMascot = $state(MASCOT);
	onMount(() => {
		codeMascot = absoluteFileUrl(MASCOT);
		// The examples are plain HTML: Lucide turns each <i data-lucide> into its icon, as it would
		// on any page that copies them.
		createIcons({ icons: { ArrowRight, BookOpen, Check, Code, Download } });
	});
</script>

<svelte:head>
	<title>{m['nav.components']()} · Acerola</title>
</svelte:head>

<AcerolaSection
	data={{
		id: 'components',
		eyebrow: m['examples.eyebrow'](),
		title: m['examples.title'](),
		lead: m['examples.lead']()
	}}
>
	<div class="grid gap-6">
		{#each EXAMPLES as example (example.id)}
			<article
				id={example.id}
				class="grid gap-4 rounded-sheet bg-card p-5 shadow-lift lg:grid-cols-2"
			>
				<div class="grid content-start gap-4">
					<header>
						<h3 class="m-0 text-xl font-extrabold">{example.title()}</h3>
						<p class="mt-1 mb-0 text-sm text-muted-foreground">{example.note()}</p>
					</header>
					<div class="rounded-card bg-background p-5">
						<!-- eslint-disable-next-line svelte/no-at-html-tags -- our own HTML (data/examples.ts), no user input. -->
						{@html example.html.replaceAll(MASCOT_URL, renderMascot)}
					</div>
				</div>
				<AcerolaCode data={{ code: example.html.replaceAll(MASCOT_URL, codeMascot) }} />
			</article>
		{/each}
	</div>
</AcerolaSection>
