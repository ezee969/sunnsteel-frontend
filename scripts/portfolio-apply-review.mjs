#!/usr/bin/env node
/**
 * Applies the frame review of an automatic portfolio capture
 * (.github/workflows/portfolio-capture.yml, docs/portfolio/README.md).
 *
 *   node scripts/portfolio-apply-review.mjs <decisions.json> [summary.md]
 *
 * A capture rewrites every frame it reaches, and most of them differ only in
 * what the day changes: dates, times, relative counts. Publishing those would
 * churn every image in the portfolio each run. So a reviewer (Claude Code,
 * looking at the old and the new frame side by side) writes one decision per
 * changed frame:
 *
 *   { "<slug>": { "decision": "update" | "keep" | "reject", "reason": "..." } }
 *
 * `update` keeps the new frame. `keep` (only incidental differences) and
 * `reject` (a broken frame: skeleton, empty state, banner, real email) put
 * the committed bytes back, as does a changed frame with no decision. The
 * manifest is rebuilt to match: an updated slug takes the new entry, any
 * other slug keeps its committed one, and a slug whose target failed (no new
 * frame) keeps its committed entry too. With nothing updated, docs/portfolio
 * is restored exactly, so the run commits nothing.
 *
 * Prints the updated slugs, one per line, and writes a Markdown summary.
 */
import { execFileSync } from 'node:child_process'
import { existsSync, readFileSync, rmSync, writeFileSync } from 'node:fs'

const SHOTS = 'docs/portfolio/screenshots'
const MANIFEST = 'docs/portfolio/manifest.json'

const [decisionsPath, summaryPath] = process.argv.slice(2)
if (!decisionsPath) {
	console.error(
		'Usage: portfolio-apply-review.mjs <decisions.json> [summary.md]',
	)
	process.exit(2)
}

const git = (...args) => execFileSync('git', args, { encoding: 'utf8' })

/** Every frame the capture changed or added, by slug. */
function changedFrames() {
	const out = git('status', '--porcelain', '--untracked-files=all', '--', SHOTS)
	return out
		.split('\n')
		.filter(Boolean)
		.map(line => ({ status: line.slice(0, 2).trim(), path: line.slice(3) }))
		.filter(({ path }) => path.endsWith('.png'))
		.map(({ status, path }) => ({
			slug: path.slice(SHOTS.length + 1, -'.png'.length),
			path,
			isNew: status === '??' || status === 'A',
		}))
}

const decisions = existsSync(decisionsPath)
	? JSON.parse(readFileSync(decisionsPath, 'utf8'))
	: {}
const changed = changedFrames()
const updated = []
const rows = []

for (const frame of changed) {
	const entry = decisions[frame.slug]
	const decision = entry?.decision ?? 'missing'
	const reason =
		entry?.reason ??
		'The review gave no decision, so the committed frame stays.'
	if (decision === 'update') {
		updated.push(frame.slug)
	} else if (frame.isNew) {
		rmSync(frame.path)
	} else {
		git('checkout', 'HEAD', '--', frame.path)
	}
	rows.push(
		`| \`${frame.slug}\` | ${decision}${frame.isNew ? ' (new)' : ''} | ${reason.replace(/\|/g, '\\|').replace(/\n/g, ' ')} |`,
	)
}

if (updated.length === 0) {
	// Nothing to publish: put the manifest back too, so nothing is committed.
	git('checkout', 'HEAD', '--', 'docs/portfolio')
} else {
	const committed = JSON.parse(git('show', `HEAD:${MANIFEST}`))
	const captured = JSON.parse(readFileSync(MANIFEST, 'utf8'))
	const old = new Map(committed.screenshots.map(s => [s.slug, s]))
	const keep = new Set(updated)
	const merged = []
	const seen = new Set()
	for (const shot of captured.screenshots) {
		seen.add(shot.slug)
		if (keep.has(shot.slug)) merged.push(shot)
		else if (old.has(shot.slug)) merged.push(old.get(shot.slug))
	}
	for (const shot of committed.screenshots) {
		if (!seen.has(shot.slug)) merged.push(shot)
	}
	writeFileSync(
		MANIFEST,
		`${JSON.stringify({ ...captured, screenshots: merged }, null, '\t')}\n`,
	)
}

const summary = [
	changed.length
		? `${changed.length} frame${changed.length === 1 ? '' : 's'} came out different from the committed ones; ${updated.length} published.`
		: 'Every frame came out byte-identical to the committed one.',
	'',
	...(rows.length
		? ['| Frame | Decision | Why |', '|---|---|---|', ...rows]
		: []),
].join('\n')

if (summaryPath) writeFileSync(summaryPath, `${summary}\n`)
console.error(summary)
for (const slug of updated) console.log(slug)
