/**
 * The latin files of the families in app/styles/fonts.css (Space Mono has one
 * per weight), which RootDocument preloads on every page: English and Spanish
 * text needs only these, and a face that is not there within about 0.1 s of the
 * first paint is not used for that visit (`font-display: optional`).
 * root-document-fonts.test.ts holds the list to the stylesheet.
 */
export const FONT_PRELOADS = [
	'/fonts/oswald-latin.9dde3797.woff2',
	'/fonts/source-sans-3-latin.587435ca.woff2',
	'/fonts/space-mono-400-latin.e0c8e616.woff2',
	'/fonts/space-mono-700-latin.af7cf6d2.woff2',
	'/fonts/bebas-neue-latin.441b026d.woff2',
	'/fonts/cinzel-latin.37543dc7.woff2',
	'/fonts/archivo-latin.7150c0ec.woff2',
] as const
