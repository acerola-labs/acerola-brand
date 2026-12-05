import { m } from '#lib/paraglide/messages.js';

/** The site's pages for llms.txt: each one's name and what it holds, from the messages. */
export const PAGES = [
	{ path: '/', title: m['nav.brand'], text: m['hero.lead'] },
	{ path: '/examples/', title: m['examples.title'], text: m['examples.lead'] },
	{ path: '/examples/app/', title: m['screens.title'], text: m['screens.lead'] },
	{ path: '/examples/site/', title: m['nav.site'], text: m['landing.tag'] },
	{ path: '/standard/', title: m['nav.standard'], text: m['standard.lead'] }
];

/** The brand files worth pointing at in llms.txt, from the messages that name them. */
export const FILES = [
	{ path: '/brand/css/acerola.css', title: m['home.usage.css'] },
	{ path: '/brand/tokens.json', title: m['home.usage.tokens'] },
	{ path: '/brand/logo/acerola-logo-foreground.svg', title: m['pieces.icon.title'] },
	{ path: '/brand/mascot/acerola-mascot.svg', title: m['pieces.mascot.title'] },
	{ path: '/brand/icons/logo/web/icon-512.png', title: m['home.icons.eyebrow'] },
	{
		path: '/brand/apps/crew/logo/acerola-crew-logo-foreground.svg',
		title: m['variants.crew.icon.title']
	},
	{ path: '/brand/banners/github-2560x1280.png', title: m['home.banners.eyebrow'] },
	{ path: '/downloads/acerola-brand.zip', title: m['downloads.brand.title'] },
	{ path: '/downloads/acerola-template.zip', title: m['downloads.template.title'] }
];
