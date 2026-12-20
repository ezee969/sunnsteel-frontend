/// <reference types="react-dom/canary" />
import { preload } from 'react-dom'

/**
 * The latin file of each family in app/styles/fonts.css (Space Mono has one
 * per weight): English and Spanish text needs only these. A page preloads
 * the files it draws, so they are there for the first paint, which
 * `font-display: optional` asks of them (ui-pass lote 16), and no file it
 * does not draw competes with what it shows first (ui-pass, Para después:
 * Login, sign-up, the password and legal pages drew four of the seven every
 * page used to preload). root-document-fonts.test.ts holds the files to the
 * stylesheet.
 */
export const FONT_FILES = {
	archivo: '/fonts/archivo-latin.7150c0ec.woff2',
	cinzel: '/fonts/cinzel-latin.37543dc7.woff2',
	oswald: '/fonts/oswald-latin.9dde3797.woff2',
	sourceSans: '/fonts/source-sans-3-latin.587435ca.woff2',
	spaceMono: '/fonts/space-mono-400-latin.e0c8e616.woff2',
	spaceMonoBold: '/fonts/space-mono-700-latin.af7cf6d2.woff2',
	bebas: '/fonts/bebas-neue-latin.441b026d.woff2',
} as const

export type FontFile = keyof typeof FONT_FILES

/**
 * What every page draws: titles, labels and buttons, the body and the
 * wordmark. RootDocument preloads them.
 */
export const BASE_FONTS = [
	'archivo',
	'cinzel',
	'oswald',
	'sourceSans',
] as const satisfies readonly FontFile[]

/**
 * What a page of data adds: numbers in Space Mono, both weights, and the
 * headline numbers in Bebas. The protected shell, a member's profile and the
 * shared pages preload them; the public site, all but Space Mono bold.
 * Every page of a root, or of one of its groups, preloads the same set:
 * a link's prefetch brings the preloads of the page it points to, so pages
 * that differed downloaded each other's faces after loading.
 */
export const DATA_FONTS = [
	'spaceMono',
	'spaceMonoBold',
	'bebas',
] as const satisfies readonly FontFile[]

/**
 * Preloads the files a page draws on its first paint. Call it from a server
 * component: React puts each link in the document's head, once.
 */
export function preloadFonts(files: readonly FontFile[]) {
	for (const file of files)
		preload(FONT_FILES[file], {
			as: 'font',
			type: 'font/woff2',
			crossOrigin: '',
		})
}
