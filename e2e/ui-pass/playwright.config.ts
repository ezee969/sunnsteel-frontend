import { defineConfig } from '@playwright/test'

/**
 * ui-pass captures (docs/ui-pass/registro.md): the audit's states and the
 * keyboard pass. Run from the repository root, signed in first:
 *
 *   node e2e/sign-in.mjs
 *   npx playwright test -c e2e/ui-pass/playwright.config.ts
 *
 * It reads the app; it never writes data. UI_BASE_URL points it at a
 * production build (`next start`) for the review captures.
 */
export default defineConfig({
	testDir: '.',
	testMatch: '*.spec.ts',
	outputDir: '../../test-results/ui-pass',
	workers: Number(process.env.UI_PASS_WORKERS ?? 2),
	fullyParallel: true,
	retries: 0,
	timeout: 150_000,
	reporter: [['list']],
	use: {
		baseURL: process.env.UI_BASE_URL ?? 'http://localhost:3000',
		deviceScaleFactor: 1,
		trace: 'off',
		video: 'off',
		navigationTimeout: 90_000,
	},
})
