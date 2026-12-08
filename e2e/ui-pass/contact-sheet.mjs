// ui-pass: one contact sheet per route: the five states at 390 (first screen),
// then the full state at 768 and 1440. Writes docs/ui-pass/capturas/<run>/_sheets/<slug>.png
import { existsSync, mkdirSync, readdirSync } from 'node:fs'
import path from 'node:path'

import sharp from 'sharp'
const run = process.argv[2] ?? 'audit'
const only = process.argv[3]?.split(',')
const root = path.join('docs/ui-pass/capturas', run)
const out = path.join(root, '_sheets')
mkdirSync(out, { recursive: true })
const states = ['full', 'long', 'empty', 'error', 'loading']
const W = 1200
for (const slug of readdirSync(root)) {
	if (slug.startsWith('_') || (only && !only.includes(slug))) continue
	const dir = path.join(root, slug)
	const pick = n => {
		const f = path.join(dir, n)
		return existsSync(f) ? f : null
	}
	const row1 = states.map(s => pick(`${s}-390-dark-fold.png`)).filter(Boolean)
	const tiles = []
	const tw = Math.floor(W / 5)
	let y = 0
	for (const [i, f] of row1.entries()) {
		const buf = await sharp(f)
			.resize({ width: tw - 6 })
			.toBuffer()
		tiles.push({ input: buf, left: i * tw, top: 0 })
	}
	y = Math.round((844 * (tw - 6)) / 390) + 10
	const wide = [
		pick('full-768-dark-fold.png'),
		pick('full-1440-dark-fold.png'),
	].filter(Boolean)
	let x = 0
	for (const f of wide) {
		const w = Math.floor(W / 2) - 6
		const buf = await sharp(f).resize({ width: w }).toBuffer()
		tiles.push({ input: buf, left: x, top: y })
		x += Math.floor(W / 2)
	}
	const h = y + Math.round((1024 * (Math.floor(W / 2) - 6)) / 768) + 4
	await sharp({
		create: { width: W, height: h, channels: 3, background: '#808080' },
	})
		.composite(tiles)
		.png()
		.toFile(path.join(out, `${slug}.png`))
}
console.log('done')
