// ui-pass: prints a phone-sized PDF from an HTML report (docs/ui-pass/registro.md).
//
//   node e2e/ui-pass/build-pdf.mjs <report.html> <out.pdf> [--jpeg-quality=62] [--max-width=680]
//
// Every <img data-src="capturas/..."> in the report is converted to a JPEG
// (resized to the page width at 2x, capped in height) before printing, so the
// PDF stays light. The report's own CSS sets the page size.
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import path from 'node:path'
import { pathToFileURL } from 'node:url'

import { chromium } from '@playwright/test'
import sharp from 'sharp'

const [input, output, ...flags] = process.argv.slice(2)
if (!input || !output) {
	console.error('usage: node e2e/ui-pass/build-pdf.mjs <report.html> <out.pdf>')
	process.exit(1)
}
const quality = Number(
	flags.find(f => f.startsWith('--jpeg-quality='))?.split('=')[1] ?? 62,
)
const maxWidth = Number(
	flags.find(f => f.startsWith('--max-width='))?.split('=')[1] ?? 680,
)

const root = path.resolve('docs/ui-pass')
const jpegDir = path.join(root, 'pdf-build', 'jpeg')
mkdirSync(jpegDir, { recursive: true })

let html = readFileSync(input, 'utf8')
const sources = [
	...html.matchAll(/data-src="([^"]+)"(?:\s+data-crop="(\d+)")?/g),
]
for (const [whole, src, crop] of sources) {
	const from = path.join(root, src)
	const name = src.replace(/[\\/]/g, '__').replace(/\.png$/, '.jpg')
	const to = path.join(jpegDir, name)
	let image = sharp(from)
	const meta = await image.metadata()
	if (crop && meta.height > Number(crop)) {
		image = image.extract({
			left: 0,
			top: 0,
			width: meta.width,
			height: Number(crop),
		})
	}
	await image
		.resize({ width: Math.min(maxWidth, meta.width), withoutEnlargement: true })
		.jpeg({ quality, mozjpeg: true })
		.toFile(to)
	html = html.replace(whole, `src="${pathToFileURL(to).href}"`)
}

const built = path.join(root, 'pdf-build', path.basename(input))
writeFileSync(built, html)

const browser = await chromium.launch()
const page = await browser.newPage()
await page.goto(pathToFileURL(built).href, { waitUntil: 'load' })
await page.pdf({ path: output, preferCSSPageSize: true, printBackground: true })
await browser.close()
console.log(`wrote ${output}`)
