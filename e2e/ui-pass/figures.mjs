// ui-pass: builds the report's composite figures from the captures.
//
//   node e2e/ui-pass/figures.mjs <figures.json>
//
// figures.json: { "<out name>": { "gap": 12, "tiles": [ { "src": "<path under
// docs/ui-pass/capturas>", "top": 0, "height": 844, "width": 390 } ] } }
// Tiles are cropped (top/height), resized to the same width and set side by
// side on a grey ground, written to docs/ui-pass/capturas/_pdf/<out name>.png.
import { mkdirSync, readFileSync } from 'node:fs'
import path from 'node:path'

import sharp from 'sharp'

const spec = JSON.parse(readFileSync(process.argv[2], 'utf8'))
const root = path.resolve('docs/ui-pass/capturas')
const out = path.join(root, '_pdf')
mkdirSync(out, { recursive: true })

for (const [name, figure] of Object.entries(spec)) {
	const gap = figure.gap ?? 12
	const tiles = []
	for (const tile of figure.tiles) {
		const file = path.join(root, tile.src)
		const meta = await sharp(file).metadata()
		const top = Math.min(tile.top ?? 0, meta.height - 1)
		const height = Math.min(tile.height ?? meta.height, meta.height - top)
		// "left" and "cropWidth" keep part of a row: the main column at 1440.
		const from = Math.min(tile.left ?? 0, meta.width - 1)
		const cropWidth = Math.min(tile.cropWidth ?? meta.width, meta.width - from)
		const buffer = await sharp(file)
			.extract({ left: from, top, width: cropWidth, height })
			.resize({ width: tile.width ?? 390 })
			.png()
			.toBuffer()
		const { width, height: h } = await sharp(buffer).metadata()
		tiles.push({ buffer, width, height: h })
	}
	const width =
		tiles.reduce((sum, t) => sum + t.width, 0) + gap * (tiles.length - 1)
	const height = Math.max(...tiles.map(t => t.height))
	let left = 0
	const composite = tiles.map(t => {
		const placed = { input: t.buffer, left, top: 0 }
		left += t.width + gap
		return placed
	})
	await sharp({
		create: { width, height, channels: 3, background: '#8a857c' },
	})
		.composite(composite)
		.png()
		.toFile(path.join(out, `${name}.png`))
	console.log(`${name}.png ${width}×${height}`)
}
