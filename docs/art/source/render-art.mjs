// Gera os banners e a imagem de compartilhamento de cada app a partir do app-art.html, em
// acerola-brand/static/brand/apps/<app>/ (banners/<rede>-<largura>x<altura>.png e share-1200x630.png).
//
//   node docs/art/source/render-art.mjs [reader|sync]
//
// Sem dependência: abre o Chrome sem janela e fala com ele pelo protocolo de depuração (CDP).
// O Chrome é procurado nos lugares de sempre; CHROME=<caminho> escolhe outro.
import { spawn } from 'node:child_process';
import { existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { setTimeout as sleep } from 'node:timers/promises';
import { fileURLToPath, pathToFileURL } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const apps = join(here, '../../../acerola-brand/static/brand/apps');

const FORMATS = {
	github: [2560, 1280],
	x: [3000, 1000],
	linkedin: [3168, 792],
	facebook: [1702, 630],
	youtube: [5120, 2880],
	instagram: [2160, 2160],
	share: [1200, 630]
};
const APPS = process.argv[2] ? [process.argv[2]] : ['reader', 'sync'];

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
		mkdirSync(join(apps, app, 'banners'), { recursive: true });
		for (const [format, [width, height]] of Object.entries(FORMATS)) {
			await send('Emulation.setDeviceMetricsOverride', { width, height, deviceScaleFactor: 1, mobile: false });
			const url = new URL(pathToFileURL(join(here, 'app-art.html')).href);
			url.search = new URLSearchParams({ app, format }).toString();
			await send('Page.navigate', { url: url.href });
			// Waits for the layout (data-ready), the images and the fonts, then one more frame.
			await send('Runtime.evaluate', {
				expression: `new Promise((done) => { const tick = () => document.body?.dataset.ready ? Promise.all([document.fonts.ready, ...[...document.images].map((i) => i.decode())]).then(() => requestAnimationFrame(() => done(true))) : setTimeout(tick, 50); tick(); })`,
				awaitPromise: true
			});
			const { data } = await send('Page.captureScreenshot', { format: 'png' });
			const out =
				format === 'share'
					? join(apps, app, `share-${width}x${height}.png`)
					: join(apps, app, 'banners', `${format}-${width}x${height}.png`);
			writeFileSync(out, Buffer.from(data, 'base64'));
			console.log(out.slice(out.indexOf('brand')));
		}
	}
	ws.close();
} finally {
	browser.kill();
	await sleep(300);
	rmSync(profile, { recursive: true, force: true, maxRetries: 5 });
}
