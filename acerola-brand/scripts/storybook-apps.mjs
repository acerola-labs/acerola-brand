/**
 * Adds the Storybook of every Acerola app to storybook-static/, one folder per app, so
 * https://storybook.acerola.app shows them all (the list is .storybook/apps.json, and main.ts
 * links them in the sidebar). Run it after `npm run build-storybook`, with STORYBOOK_URL set.
 *
 * Each app is built from the main branch of its own repository: no component is copied here.
 */
import { execFileSync } from 'node:child_process';
import { cpSync, existsSync, mkdtempSync, readFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';

const root = path.resolve(import.meta.dirname, '..');
const output = path.join(root, 'storybook-static');
const apps = JSON.parse(readFileSync(path.join(root, '.storybook/apps.json'), 'utf8'));

if (!existsSync(path.join(output, 'index.json'))) {
	throw new Error('storybook-static/ is missing: run "npm run build-storybook" first.');
}

const env = { ...process.env, STORYBOOK_DISABLE_TELEMETRY: '1' };
const run = (command, args, cwd) =>
	execFileSync(command, args, {
		cwd,
		env,
		stdio: 'inherit',
		shell: process.platform === 'win32'
	});

const sources = mkdtempSync(path.join(tmpdir(), 'acerola-storybook-'));
try {
	for (const app of apps) {
		const checkout = path.join(sources, path.basename(app.repository));
		if (!existsSync(checkout)) {
			const url = `https://github.com/${app.repository}.git`;
			run('git', ['clone', '--quiet', '--depth', '1', '--branch', 'main', url, checkout]);
		}

		const project = path.join(checkout, app.directory);
		run('npm', ['ci', '--no-audit', '--no-fund'], project);
		run('npm', ['run', 'build-storybook'], project);

		const built = path.join(project, 'storybook-static');
		const { entries } = JSON.parse(readFileSync(path.join(built, 'index.json'), 'utf8'));
		const stories = Object.values(entries).filter((entry) => entry.type === 'story').length;
		if (stories === 0) throw new Error(`${app.id}: the Storybook has no stories.`);

		cpSync(built, path.join(output, app.id), { recursive: true });
		// The apps read the mascot and the logo from /brand/, which here is the root of the site.
		const brand = path.join(built, 'brand');
		if (existsSync(brand)) cpSync(brand, path.join(output, 'brand'), { recursive: true });
		console.log(`${app.title}: ${stories} stories`);
	}
} finally {
	rmSync(sources, { recursive: true, force: true });
}
