// ui-pass lote 8 (design system §5.1): the faces each font is drawn in until
// its file arrives. scripts/generate-font-fallbacks.mjs writes them to
// app/styles/font-fallbacks.css, and components/layout/root-document-fonts
// .test.ts holds that file, and every font and weight RootDocument loads, to
// what this module says.
//
// next/font makes one fallback face per font, on Arial (Times New Roman for a
// serif), sized by the font's average glyph width at its regular weight, and
// every weight borrowed it: Archivo 800 sets 15 % wider than that face and
// Oswald 600 8 %, so a heading that fits one line took two until the font
// came, and moved everything under it. Here each loaded weight has a face of
// its own, on the local face of that weight (bold from 600: a synthesised
// bold is no wider than the regular) and sized by that weight's own average.
// No single size fits every text -- Source Sans 3 and Arial differ by about
// 3 % from one text to another -- so a long paragraph can still re-wrap.
//
// The measures are Capsize's, the ones next/font itself uses
// (next/dist/server/capsize-font-metrics.json). The few that Capsize lacks
// are written below with where they come from.
import { createRequire } from 'node:module'

const METRICS = createRequire(import.meta.url)(
	'next/dist/server/capsize-font-metrics.json',
)

/** A font's first bold weight: its fallback is drawn in the local bold. */
const BOLD = 600

/** The em width of a weight's average glyph (Capsize's `xWidthAvg`). */
function averageWidth(key, weight) {
	const variants = METRICS[key]?.variants ?? {}
	const variant = variants[weight === 400 ? 'regular' : String(weight)]
	if (!variant) throw new Error(`Capsize has no ${key} at ${weight}`)
	return variant.xWidthAvg / variant.unitsPerEm
}

/**
 * A size-adjust that gives the local face the font's average width at each
 * weight: the regular local face up to 500, its bold from 600.
 */
const byAverage = (font, local) => weight =>
	averageWidth(font, weight) / averageWidth(local, weight >= BOLD ? 700 : 400)

/**
 * The local faces, by the name each fallback family carries: the regular and
 * the bold, each followed by the faces Linux draws to the same measures
 * (Liberation, and Arimo, Tinos and Cousine on Chrome OS). Names are the
 * full font names `local()` matches, and the PostScript name where Menlo's
 * and Roboto's differ.
 */
const LOCAL = {
	Arial: {
		regular: ['Arial', 'Liberation Sans', 'Arimo'],
		bold: ['Arial Bold', 'Liberation Sans Bold', 'Arimo Bold'],
	},
	// Android has no Arial: its fonts fell to the browser's sans-serif at its
	// own size. Roboto is Android's sans-serif (lote 8, OK 2).
	Roboto: {
		regular: ['Roboto', 'Roboto-Regular'],
		bold: ['Roboto Bold', 'Roboto-Bold'],
	},
	// Space Mono's, in the order a device is likely to have one: Windows, Mac,
	// then everyone else (lote 8, OK 1).
	Consolas: { regular: ['Consolas'], bold: ['Consolas Bold'] },
	Menlo: {
		regular: ['Menlo Regular', 'Menlo-Regular'],
		bold: ['Menlo Bold', 'Menlo-Bold'],
	},
	// Android's monospace, Droid Sans Mono, has Courier New's advance and no
	// bold of its own.
	Courier: {
		regular: ['Courier New', 'Liberation Mono', 'Cousine', 'Droid Sans Mono'],
		bold: ['Courier New Bold', 'Liberation Mono Bold', 'Cousine Bold'],
	},
	Times: {
		regular: ['Times New Roman', 'Liberation Serif', 'Tinos'],
		bold: ['Times New Roman Bold', 'Liberation Serif Bold', 'Tinos Bold'],
	},
}

/**
 * A monospace face sets every glyph at one advance, so a monospace fallback
 * scaled to Space Mono's ends every text where Space Mono does. Space Mono's
 * is Capsize's average (one advance, 612/1000, at both weights); Consolas's
 * (1126/2048) and Menlo's (1233/2048) are from their font files, which
 * Capsize does not cover.
 */
const SPACE_MONO = averageWidth('spaceMono', 400)
const MONO_ADVANCE = {
	Consolas: 1126 / 2048,
	Menlo: 1233 / 2048,
	Courier: averageWidth('courierNew', 400),
}
const byAdvance = local => () => SPACE_MONO / MONO_ADVANCE[local]

/**
 * Bebas Neue sets only figures (§5.1), so it is sized to them: every figure
 * is 400/1000 in its file and 1139/2048 in Arial's. Its file also sets a line
 * 0.1em taller than Capsize's ascent and descent at `line-height: normal`
 * (1.3em, measured in Chrome), which Capsize records as no line gap.
 */
const BEBAS_FIGURE = 400 / 1000
const ARIAL_FIGURE = 1139 / 2048
const BEBAS_LINE_GAP = 0.1

/**
 * Cinzel sets only the wordmark (§18, §35), so it is sized to SUNNSTEEL:
 * 6037/1000 in Cinzel SemiBold and 12179/2048 in Times New Roman Bold,
 * kerning included (measured in Chrome).
 */
const SUNNSTEEL = { cinzel: 6037 / 1000, times: 12179 / 2048 }

/**
 * Oswald 500 sets only `type-label`, which is upper case (§5.3), and
 * Capsize's average is a lower-case one. Sized by it (87.03 % of Arial)
 * the app's labels set a median 12 % wider than in Oswald, and on Inicio
 * at 390 the one beside the routine's name dropped to a line of its own
 * until the font came (CLS 0.023 -> 0.055 with the font 3 s late; ui-pass
 * lote 8). So that weight is sized to the upper-case alphabet instead,
 * weighted as English text with its spaces: there Oswald Medium is 75.83 %
 * of Arial's width (measured in Chrome on both files), and the labels set
 * a median 1 % narrower than in Oswald. Over the labels themselves the
 * ratio is 77.22 %, which re-wrapped more texts in the probe (36, not 33).
 * Roboto is not on the machine that measured it, so its face takes the
 * same ratio to its average as Arial's.
 */
const OSWALD_LABEL = 500
const OSWALD_LABEL_TO_ARIAL = 0.7583
const oswald = local => weight => {
	const size = byAverage('oswald', local)(weight)
	if (weight !== OSWALD_LABEL) return size
	return size * (OSWALD_LABEL_TO_ARIAL / byAverage('oswald', 'arial')(weight))
}

/**
 * `type-button` sets Oswald 600 in capitals, and that weight's face is sized
 * to Capsize's lower-case average, because `type-panel` and `type-action`
 * set it in lower case too. Drawn in it, buttons and tabs set 6 to 11 %
 * wider than in Oswald until the font came, and the tabs' underline moved
 * (lote 8). So the rank has faces of its own, the caps faces below, which
 * it names after Oswald (`--font-oswald-caps`, RootDocument). Over the 46
 * texts it sets in the app, in both languages, Oswald SemiBold is a median
 * 76.01 % of Arial Bold's width (73.48 to 80.58 %; the upper-case alphabet
 * weighted as English text with its spaces gives 76.87 %, measured in
 * Chrome on both files; ui-pass lote 11), and they set a median 1 % wider
 * than in Oswald. Roboto takes the same ratio to its average as Arial.
 */
const OSWALD_BUTTON = 600
const OSWALD_BUTTON_TO_ARIAL = 0.7601
const oswaldCaps = local => weight =>
	byAverage('oswald', local)(weight) *
	(OSWALD_BUTTON_TO_ARIAL / byAverage('oswald', 'arial')(weight))

/**
 * Every font RootDocument loads: the weights that get a face (the loaded
 * ones; for Source Sans 3, one variable file, the ones the type ranks set),
 * Capsize's key for its vertical measures, and its fallbacks in the order
 * the browser tries them, each with its size-adjust by weight.
 */
export const FONT_FALLBACKS = [
	{
		family: 'Source Sans 3',
		metrics: 'sourceSans3',
		weights: [400, 500, 600, 700],
		faces: {
			Arial: byAverage('sourceSans3', 'arial'),
			Roboto: byAverage('sourceSans3', 'roboto'),
		},
	},
	{
		family: 'Oswald',
		metrics: 'oswald',
		weights: [400, 500, 600, 700],
		faces: { Arial: oswald('arial'), Roboto: oswald('roboto') },
		caps: {
			weights: [OSWALD_BUTTON],
			faces: { Arial: oswaldCaps('arial'), Roboto: oswaldCaps('roboto') },
		},
	},
	{
		family: 'Archivo',
		metrics: 'archivo',
		weights: [700, 800],
		faces: {
			Arial: byAverage('archivo', 'arial'),
			Roboto: byAverage('archivo', 'roboto'),
		},
	},
	{
		family: 'Space Mono',
		metrics: 'spaceMono',
		weights: [400, 700],
		faces: {
			Consolas: byAdvance('Consolas'),
			Menlo: byAdvance('Menlo'),
			Courier: byAdvance('Courier'),
		},
	},
	{
		family: 'Bebas Neue',
		metrics: 'bebasNeue',
		weights: [400],
		lineGap: BEBAS_LINE_GAP,
		faces: { Arial: () => BEBAS_FIGURE / ARIAL_FIGURE },
	},
	{
		family: 'Cinzel',
		metrics: 'cinzel',
		weights: [600],
		faces: { Times: () => SUNNSTEEL.cinzel / SUNNSTEEL.times },
	},
]

/** The family names a font's `fallback` lists, in order. */
export function fallbackFamilies(font) {
	return Object.keys(font.faces).map(
		local => `${font.family} Fallback ${local}`,
	)
}

/**
 * The family names of a font's caps faces, in order, for a rank that sets it
 * in capitals (Oswald's, for `type-button`); none for the others.
 */
export function capsFamilies(font) {
	return Object.keys(font.caps?.faces ?? {}).map(
		local => `${font.family} Fallback ${local} Caps`,
	)
}

const percent = value => `${(value * 100).toFixed(2)}%`

function face(font, local, weight, caps = false) {
	const size = (caps ? font.caps : font).faces[local](weight)
	const { ascent, descent, lineGap, unitsPerEm } = METRICS[font.metrics]
	const names = LOCAL[local][weight >= BOLD ? 'bold' : 'regular']
	// size-adjust scales the overrides too, so each is divided by it.
	return [
		'@font-face {',
		`  font-family: '${font.family} Fallback ${local}${caps ? ' Caps' : ''}';`,
		`  src: ${names.map(name => `local('${name}')`).join(', ')};`,
		`  font-weight: ${weight};`,
		`  size-adjust: ${percent(size)};`,
		`  ascent-override: ${percent(ascent / unitsPerEm / size)};`,
		`  descent-override: ${percent(Math.abs(descent) / unitsPerEm / size)};`,
		`  line-gap-override: ${percent((lineGap / unitsPerEm + (font.lineGap ?? 0)) / size)};`,
		'}',
	].join('\n')
}

/** app/styles/font-fallbacks.css, as it must read. */
export function fontFallbackCss() {
	const faces = FONT_FALLBACKS.flatMap(font => [
		...Object.keys(font.faces).flatMap(local =>
			font.weights.map(weight => face(font, local, weight)),
		),
		...Object.keys(font.caps?.faces ?? {}).flatMap(local =>
			font.caps.weights.map(weight => face(font, local, weight, true)),
		),
	])
	return [
		'/* Generated by scripts/generate-font-fallbacks.mjs from',
		'   scripts/font-fallbacks.mjs: never edit it by hand. Each font is drawn',
		'   in these faces until its file arrives, one per loaded weight (design',
		"   system §5.1); RootDocument names them in each font's `fallback`. */",
		'',
		faces.join('\n\n'),
		'',
	].join('\n')
}
