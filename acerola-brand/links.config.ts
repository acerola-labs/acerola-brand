/**
 * Public links that can change without a code change: each one comes from an environment variable
 * at build time (repository variables on GitHub), with today's address as the default.
 */
const read = (name: string, fallback: string) => JSON.stringify(process.env[name] || fallback);

/** Vite `define` entries, typed in src/app.d.ts. */
export const links = {
	__SUPPORT_EMAIL__: read('SUPPORT_EMAIL', 'support@acerola.app'),
	__PORTFOLIO_URL__: read('PORTFOLIO_URL', 'https://vinicius-gpl.com')
};
