// ui-pass: one line per route from the audit's measurement JSON files.
import { existsSync, readdirSync, readFileSync } from 'node:fs'
import path from 'node:path'
const run = process.argv[2] ?? 'audit'
const root = path.join('docs/ui-pass/capturas', run)
const rows = []
for (const slug of readdirSync(root)) {
	const dir = path.join(root, slug)
	if (slug.startsWith('_') || !existsSync(dir) || !readdirSync(dir).length)
		continue
	if (!readdirSync(dir).some(f => f.endsWith('.json'))) continue
	const files = readdirSync(dir).filter(f => f.endsWith('.json'))
	const r = {
		slug,
		overflow: [],
		small390: '',
		contrast: new Set(),
		tiny: new Set(),
		console: new Set(),
		h1: new Set(),
		height390: '',
	}
	for (const f of files) {
		const m = JSON.parse(readFileSync(path.join(dir, f), 'utf8'))
		const tag = f.replace('.json', '')
		if (m.overflowX.document > 0 || m.overflowX.main > 0)
			r.overflow.push(
				`${tag}(${m.overflowX.document}/${m.overflowX.main}) ${m.offenders.slice(0, 2).join(' | ')}`,
			)
		if (tag === 'full-390-dark') {
			r.small390 = `${m.smallTargets.count}: ${m.smallTargets.examples.slice(0, 6).join(', ')}`
			r.height390 = m.mainScrollHeight
		}
		if (tag.startsWith('full') || tag.startsWith('long'))
			m.lowContrast.examples.forEach(e =>
				r.contrast.add(`${tag.split('-')[2]}:${e}`),
			)
		m.tinyText.examples.forEach(e => r.tiny.add(e))
		m.consoleErrors.forEach(e => r.console.add(`${tag}: ${e.slice(0, 120)}`))
		r.h1.add(`${m.h1.length}:${m.h1.join('/')}`)
	}
	rows.push(r)
}
for (const r of rows) {
	console.log(
		`\n### ${r.slug}  (main 390 = ${r.height390}px)  h1=${[...r.h1].join(' ; ')}`,
	)
	if (r.overflow.length)
		console.log('  OVERFLOW:', r.overflow.slice(0, 4).join(' || '))
	console.log('  small@390:', r.small390)
	if (r.contrast.size)
		console.log('  contrast:', [...r.contrast].slice(0, 6).join(' ; '))
	if (r.tiny.size) console.log('  tiny:', [...r.tiny].slice(0, 4).join(' ; '))
	if (r.console.size)
		console.log('  console:', [...r.console].slice(0, 3).join(' || '))
}
