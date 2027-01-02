// Gera os banners, a imagem de compartilhamento e a prévia 16:9 de cada app a partir do
// app-art.html, em acerola-brand/static/banners/<app>/ (<rede>/<largura>x<altura>.png,
// share/1200x630.png e preview/<grupo>/1920x1080.png; o Reader tem a prévia do android e do desktop).
//
//   node docs/github/source/render-art.mjs [acerola|reader|sync|reader-android|reader-desktop]
//
// Sem dependência: abre o Chrome sem janela e fala com ele pelo protocolo de depuração (CDP).
// O Chrome é procurado nos lugares de sempre; CHROME=<caminho> escolhe outro.
import { spawn } from 'node:child_process';
import { existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { setTimeout as sleep } from 'node:timers/promises';
import { createRequire } from 'node:module';
import { fileURLToPath, pathToFileURL } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const banners = join(here, '../../../acerola-brand/static/banners');
// sharp is a dev dependency of the site (acerola-brand/package.json).
const sharp = createRequire(join(here, '../../../acerola-brand/package.json'))('sharp');

const FORMATS = {
	github: [2560, 1280],
	x: [3000, 1000],
	linkedin: [3168, 792],
	facebook: [1702, 630],
	youtube: [5120, 2880],
	instagram: [2160, 2160],
	share: [1200, 630],
	preview: [1920, 1080]
};

/**
 * What each app renders and where it goes. A preview goes in a folder of the platform it shows
 * (`group`): the Sync's extension, the Reader's android and desktop.
 */
const TARGETS = {
	// The organization: only the GitHub cover, from its own page.
	acerola: { dir: 'acerola', formats: ['github'], page: 'org-art.html' },
	reader: { dir: 'reader', formats: Object.keys(FORMATS).filter((format) => format !== 'preview') },
	sync: { dir: 'sync', formats: Object.keys(FORMATS), group: 'extension' },
	'reader-android': { dir: 'reader', formats: ['preview'], group: 'android' },
	'reader-desktop': { dir: 'reader', formats: ['preview'], group: 'desktop' }
};
const APPS = process.argv[2] ? [process.argv[2]] : Object.keys(TARGETS);

/** Where a format of an app is saved, inside acerola-brand/static/banners/<app>/. */
function outPath(app, format, [width, height]) {
	const { dir, group } = TARGETS[app];
	const size = `${width}x${height}`;
	if (format === 'preview') return join(banners, dir, 'preview', group, `${size}.png`);
	return join(banners, dir, format, `${size}.png`);
}

const chrome = [
	process.env.CHROME,
	'C:/Program Files/Google/Chrome/Application/chrome.exe',
	'/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
	'/usr/bin/google-chrome',
	'/usr/bin/chromium'
].find((path) => path && existsSync(path));
if (!chrome) throw new Error('Chrome not found: set CHROME=<path>');

const profile = mkdtempSync(join(tmpdir(), 'art-'));
const browser = spawn(chrome, [
	'--headless=new',
	'--remote-debugging-port=0',
	`--user-data-dir=${profile}`,
	'--allow-file-access-from-files',
	'about:blank'
]);

try {
	let port;
	for (let i = 0; i < 100 && !port; i++) {
		await sleep(100);
		const file = join(profile, 'DevToolsActivePort');
		if (existsSync(file)) port = readFileSync(file, 'utf8').split('\n')[0];
	}
	const targets = await (await fetch(`http://127.0.0.1:${port}/json`)).json();
	const ws = new WebSocket(targets.find((t) => t.type === 'page').webSocketDebuggerUrl);
	await new Promise((resolve) => ws.addEventListener('open', resolve, { once: true }));

	let id = 0;
	const send = (method, params = {}) =>
		new Promise((resolve, reject) => {
			const n = ++id;
			const onMessage = ({ data }) => {
				const msg = JSON.parse(data);
				if (msg.id !== n) return;
				ws.removeEventListener('message', onMessage);
				if (msg.error) reject(new Error(msg.error.message));
				else resolve(msg.result);
			};
			ws.addEventListener('message', onMessage);
			ws.send(JSON.stringify({ id: n, method, params }));
		});

	for (const app of APPS) {
		for (const format of TARGETS[app].formats) {
			const [width, height] = FORMATS[format];
			await send('Emulation.setDeviceMetricsOverride', { width, height, deviceScaleFactor: 1, mobile: false });
			const url = new URL(pathToFileURL(join(here, TARGETS[app].page ?? 'app-art.html')).href);
			url.search = new URLSearchParams({ app, format }).toString();
			await send('Page.navigate', { url: url.href });
			// Waits for the layout (data-ready), the images and the fonts, then one more frame.
			await send('Runtime.evaluate', {
				expression: `new Promise((done) => { const tick = () => document.body?.dataset.ready ? Promise.all([document.fonts.ready, ...[...document.images].map((i) => i.decode())]).then(() => requestAnimationFrame(() => done(true))) : setTimeout(tick, 50); tick(); })`,
				awaitPromise: true
			});
			const { data } = await send('Page.captureScreenshot', { format: 'png' });
			const out = outPath(app, format, [width, height]);
			mkdirSync(dirname(out), { recursive: true });
			const png = Buffer.from(data, 'base64');
			// Link previews: PNG with a palette, under 300 KB (WhatsApp shows no preview above that).
			if (format === 'share') {
				const small = await sharp(png).png({ palette: true, quality: 92, effort: 10 }).toBuffer();
				if (small.length > 300 * 1024) throw new Error(`${out}: ${small.length} bytes, over 300 KB`);
				writeFileSync(out, small);
			} else writeFileSync(out, png);
			console.log(out.slice(out.indexOf('brand')));
		}
	}
	ws.close();
} finally {
	browser.kill();
	await sleep(300);
	rmSync(profile, { recursive: true, force: true, maxRetries: 5 });
}
