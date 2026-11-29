<script lang="ts">
	import 'lenis/dist/lenis.css';
	import './layout.css';
	import AcerolaSplash from '#lib/components/acerola-splash/acerola-splash.svelte';
	import AcerolaTopbar from '#lib/components/acerola-topbar/acerola-topbar.svelte';
	import { page } from '$app/state';
	import { usePageTransition } from '#lib/hooks/use-page-transition/use-page-transition.svelte.ts';
	import { useSmoothScroll } from '#lib/hooks/use-smooth-scroll/use-smooth-scroll.svelte.ts';
	import { m } from '#lib/paraglide/messages.js';
	import { deLocalizeHref, getLocale, localizeHref, locales } from '#lib/paraglide/runtime.js';
	import { fileUrl } from '#lib/utils/url.util.ts';
	import tokens from '../../static/brand/tokens.json';
	import type { LayoutProps } from './$types';

	let { children }: LayoutProps = $props();

	useSmoothScroll();

	/** The same page in every locale, for hreflang; the path with no prefix follows the cookie. */
	const path = $derived(deLocalizeHref(page.url.pathname));

	/** Print of the brand book for link previews (brand/apps/brand/ on the CDN). */
	const SHARE_IMAGE = `${__ASSETS_URL__ || __SITE_URL__}/brand/apps/brand/share-2400x1260.png`;

	let main = $state<HTMLElement>();
	usePageTransition(() => main);
</script>

<svelte:head>
	<link rel="stylesheet" href={fileUrl('/brand/css/fonts.css')} />
	<!-- Favicon: the foreground SVG only. acerola-logo.svg (with a plate) is an image, never an icon. -->
	<link
		rel="icon"
		href={fileUrl('/brand/logo/acerola-logo-foreground.svg')}
		type="image/svg+xml"
	/>
	<meta name="description" content={m['site.description']()} />
	<!-- The browser needs a literal color: it comes from the background token, no hex in code. -->
	<meta name="theme-color" content={tokens.dark.background} />
	{#each locales as locale (locale)}
		<link
			rel="alternate"
			hreflang={locale}
			href="{__SITE_URL__}{localizeHref(path, { locale })}"
		/>
	{/each}
	<link rel="alternate" hreflang="x-default" href="{__SITE_URL__}{path}" />
	<meta property="og:locale" content={getLocale() === 'en' ? 'en_US' : 'pt_BR'} />
	<meta property="og:type" content="website" />
	<meta property="og:site_name" content="Acerola" />
	<meta property="og:title" content={m['site.title']()} />
	<meta property="og:description" content={m['site.description']()} />
	<!-- Link previews need an absolute address: the CDN when there is one, the site otherwise. -->
	<meta property="og:image" content={SHARE_IMAGE} />
	<meta property="og:image:width" content="2400" />
	<meta property="og:image:height" content="1260" />
	<meta name="twitter:card" content="summary_large_image" />
	<meta name="twitter:image" content={SHARE_IMAGE} />
</svelte:head>

<!-- Opening of the app: the acerola is drawn in the middle, then the content comes in. -->
<AcerolaSplash ui={{ label: m['splash.label']() }} />

<!-- The error screen stands alone: no topbar or footer, only the error and its actions. -->
{#if !page.error}
	<AcerolaTopbar />
{/if}

<main bind:this={main}>{@render children()}</main>

{#if !page.error}
	<footer class="mt-10 bg-mantle">
		<div
			class="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-4 py-8 text-sm text-muted-foreground sm:px-6"
		>
			<span class="flex items-center gap-2">
				<img
					src={fileUrl('/brand/logo/acerola-logo-foreground.svg')}
					alt=""
					class="size-6"
				/>
				<span class="font-black tracking-tight text-foreground">Acerola</span>
			</span>
			<span>{m['site.footer']()}</span>
		</div>
	</footer>
{/if}
