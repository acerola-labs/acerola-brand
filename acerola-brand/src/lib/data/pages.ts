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
	{ path: '/css/acerola.css', title: m['home.usage.css'] },
	{ path: '/tokens.json', title: m['home.usage.tokens'] },
	{ path: '/logos/acerola/default/svg/foreground.svg', title: m['pieces.icon.title'] },
	{ path: '/logos/mascot/default/svg/foreground.svg', title: m['pieces.mascot.title'] },
	{ path: '/icons/acerola/default/web/icon-512.png', title: m['home.icons.eyebrow'] },
	{
		path: '/logos/acerola/pixel/svg/foreground.svg',
		title: m['variants.crew.icon.title']
	},
	{ path: '/banners/acerola/github/2560x1280.png', title: m['home.banners.eyebrow'] },
	{ path: '/downloads/acerola-brand.zip', title: m['downloads.brand.title'] },
	{ path: '/downloads/acerola-template.zip', title: m['downloads.template.title'] }
];
