// ACH-11 / ACH-13 (design system §24, §37.4): draws each rank's profile-header
// decoration and writes one JSON module per rank to
// features/profile/rank-decoration/generated/. Run with
// `npm run rank-decoration:generate`; never hand-edit the output.
//
// Each rank borrows one gym craft (§37.4): chalk, knurling, cast iron, the
// rack, iron and wings, the temple. The piece names and sizes the component
// places are kept from §24, so the header layout (§24.8) holds.
//
// Two kinds of asset come out of it:
// - pieces: inline SVG markup in placeholder colours (#010101 the rank
//   pigment, #020202 the ground the ornament is cut into, #030303 shading),
//   which app/styles/shared.css maps to tokens, so a token change needs no regeneration;
// - tiles: repeating bands and grounds as luminance masks (white = pigment,
//   black = nothing), painted in the pigment by CSS.
import { mkdirSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

import * as G from './rank-decoration/geom.mjs'
import * as X from './rank-decoration/gym.mjs'
import * as N from './rank-decoration/ornament.mjs'

const { P, deg, r2 } = G
const OUT = join(
	dirname(fileURLToPath(import.meta.url)),
	'..',
	'features',
	'profile',
	'rank-decoration',
	'generated',
)

const col = '#010101'
const cut = '#020202'
const shade = '#030303'
const o = { col, cut, shade, field: 0.12 }

/** The avatar the portrait pieces are drawn around: 96px, as on desktop. */
const AR = 48

// ---- shared helpers

const spin = inner => `<g class="spin">${inner}</g>`

function piece(w, h, svg, extra = {}) {
	return { w: r2(w), h: r2(h), svg, ...extra }
}

const at = (c, R, a) =>
	P(c.x + Math.cos(deg(a)) * R, c.y + Math.sin(deg(a)) * R)

/** A pill-shaped notch on a ring, laid along it. */
function notch(p, a, L, W, fill, stroke = null) {
	return `<rect x="${r2(p.x - L / 2)}" y="${r2(p.y - W / 2)}" width="${r2(L)}" height="${r2(W)}" rx="${r2(W / 2)}" fill="${fill}"${stroke ? ` stroke="${stroke}" stroke-width="1"` : ''} transform="rotate(${r2(a + 90)} ${r2(p.x)} ${r2(p.y)})"/>`
}

/** A thick ring with `n` notches cut through it. */
function notchedRing(c, R, width, n, offset = 0) {
	let s = G.circle(c, R, { fill: 'none', stroke: col, 'stroke-width': width })
	for (let i = 0; i < n; i++) {
		const a = offset + (i * 360) / n
		s += notch(at(c, R, a), a, width * 2.2, width * 0.55, cut)
	}
	return s
}

// ---- the six ranks

/** Day One -- chalk: a tally on the rule, and a ring with four plate notches. */
function initiate() {
	let tally = ''
	for (let i = 0; i < 4; i++) {
		const x = 61 + i * 5
		tally += G.path(
			G.taper(
				[P(x, 4.2), P(x + 0.6, 11.8)],
				u => 0.75 * (1 - 0.35 * u) + 0.2,
				12,
			),
			{ fill: col },
		)
	}
	tally += G.path(
		G.taper([P(57, 10.6), P(83, 5.2)], u => 0.7 * (1 - 0.3 * u) + 0.2, 20),
		{ fill: col },
	)
	const rand = N.rng(5)
	for (let i = 0; i < 14; i++)
		tally += G.circle(
			P(50 + rand() * 40, 4.5 + rand() * 7),
			0.25 + rand() * 0.35,
			{
				fill: col,
				'fill-opacity': 0.7,
			},
		)
	const mark = `<rect x="6" y="3" width="128" height="10" fill="${cut}"/><g class="breathe">${tally}</g>`
	const c = P(57, 57)
	let r = G.circle(c, AR + 5, { fill: 'none', stroke: col, 'stroke-width': 1 })
	for (let i = 0; i < 4; i++) {
		const a = i * 90
		r += notch(at(c, AR + 5, a), a, 8, 3.6, col, cut)
	}
	return {
		pieces: {
			fleuron: piece(140, 16, mark),
			ring: piece(114, 114, spin(r)),
		},
		tiles: {},
	}
}

/** Gym Regular -- knurling: a knurl band with bar collars, a collar ring. */
function apprentice() {
	const c = P(61, 61)
	let collar = G.circle(c, AR + 6, {
		fill: 'none',
		stroke: col,
		'stroke-width': 4,
	})
	collar += G.circle(c, AR + 6, {
		fill: 'none',
		stroke: cut,
		'stroke-width': 0.6,
	})
	for (const a of [-90, 90]) {
		const p = at(c, AR + 6, a)
		collar += `<rect x="${r2(p.x - 6)}" y="${r2(p.y - 4)}" width="12" height="8" rx="2" fill="${col}" stroke="${cut}" stroke-width="1"/>`
		collar += X.bolt(p, 2.4, o)
	}
	const ring =
		spin(collar) +
		G.circle(c, AR + 11.5, { fill: 'none', stroke: col, 'stroke-width': 0.8 })
	return {
		pieces: {
			boss: piece(10, 10, X.collarSide(P(5, 5), 6, 9.4, o)),
			ring: piece(122, 122, ring),
		},
		tiles: { band: X.knurlTile(16) },
	}
}

/** A cast-iron corner: a plate on two straps ending in bolts. */
function castCorner(k) {
	const c = P(24 * k, 24 * k)
	let s = X.bar(24 * k, 58 * k, 7.5 * k, 3.2 * k, o)
	s += X.barV(7.5 * k, 24 * k, 58 * k, 3.2 * k, o)
	s += G.circle(c, 18.5 * k, { fill: cut })
	s += spin(X.plate(c, 16.5 * k, o, { slots: 2, slotAng: -45 }))
	for (const p of [P(60 * k, 7.5 * k), P(7.5 * k, 60 * k)])
		s += G.circle(p, 5.4 * k, { fill: cut }) + X.bolt(p, 4.4 * k, o)
	return piece(66 * k, 66 * k, s)
}

/** Pump Chaser -- cast iron: plate corners, a bolt band, rubber-floor speckle. */
function artisan() {
	const c = P(64, 64)
	const ring =
		G.circle(c, AR + 4, { fill: 'none', stroke: col, 'stroke-width': 0.8 }) +
		G.circle(c, AR + 14, { fill: 'none', stroke: col, 'stroke-width': 0.8 }) +
		spin(notchedRing(c, AR + 9, 6, 4, 45))
	return {
		pieces: {
			corner: castCorner(1.35),
			cornerCompact: castCorner(1.05),
			ring: piece(128, 128, ring),
		},
		tiles: {
			ground: X.speckleTile(30, 30, 7, 9),
			band: X.boltBandTile(8),
		},
	}
}

/** A corner of the rack: a bar along each edge, sleeved and collared, and a collar end-on where they meet. */
function rackCorner(long, short) {
	const c = P(18, 18)
	let s = X.bar(30, long - 28, 18, 5, o)
	s += X.bar(long - 28, long - 2, 18, 9, o)
	s += X.collarSide(P(long - 28, 18), 6, 15, o)
	s += X.barV(18, 30, short - 22, 5, o)
	s += X.barV(18, short - 22, short - 2, 9, o)
	s += X.collarSide(P(18, short - 22), 15, 6, o)
	s += G.circle(c, 17, { fill: cut })
	s += spin(X.collarEnd(c, 12, o))
	return piece(long + 6, short + 6, s)
}

/** Gym Rat -- the rack: bar ends at the corners, the mascot in the head cartouche, the floor-tile grid. */
function maestro() {
	const cc = P(100, 22)
	let head = X.bar(30, 170, cc.y, 4.5, o)
	for (const sd of [-1, 1]) {
		head += sd < 0 ? X.bar(4, 30, cc.y, 8.5, o) : X.bar(170, 196, cc.y, 8.5, o)
		head += X.collarSide(P(cc.x + sd * 70, cc.y), 6, 15, o)
	}
	head += `<ellipse cx="${cc.x}" cy="${cc.y}" rx="44" ry="25" fill="${cut}"/>`
	head += `<ellipse cx="${cc.x}" cy="${cc.y}" rx="40" ry="21" fill="${col}" class="field2" stroke="${col}" stroke-width="1.5"/>`
	head += `<ellipse cx="${cc.x}" cy="${cc.y}" rx="36" ry="17.5" fill="none" stroke="${col}" stroke-width="0.6"/>`
	const pc = P(cc.x - 7, cc.y + 3)
	head += X.plate(pc, 11, o)
	head += X.rat(pc, 11, o)
	const c = P(86, 86)
	let ring = ''
	for (const sd of [-1, 1]) {
		const near = c.x + sd * (AR + 13)
		const mid = c.x + sd * (AR + 22)
		const far = c.x + sd * (AR + 34)
		ring += sd < 0 ? X.bar(mid, near, c.y, 5, o) : X.bar(near, mid, c.y, 5, o)
		ring += sd < 0 ? X.bar(far, mid, c.y, 9, o) : X.bar(mid, far, c.y, 9, o)
		ring += X.collarSide(P(mid, c.y), 6, 15, o)
	}
	ring += G.circle(c, AR + 4, {
		fill: 'none',
		stroke: col,
		'stroke-width': 1.3,
	})
	ring += spin(notchedRing(c, AR + 9, 4, 6))
	return {
		pieces: {
			corner: rackCorner(190, 96),
			cornerBottom: rackCorner(130, 80),
			cornerCompact: rackCorner(120, 70),
			cornerBottomCompact: rackCorner(90, 60),
			head: piece(200, 50, head),
			ring: piece(172, 172, ring),
		},
		tiles: { ground: X.floorGridTile(40) },
	}
}

/** Gym Freak / Iron Queen / Iron Veteran -- iron and wings: chain bands, winged plates, knurl diamonds. */
function virtuoso() {
	const block = b => {
		const m = P(b / 2, b / 2 + b * 0.06)
		let s = `<rect width="${b}" height="${b}" fill="${cut}"/><rect width="${b}" height="${b}" fill="${col}" class="field2" stroke="${col}" stroke-width="1.5"/>`
		for (const sd of [-1, 1])
			s += X.wing(P(m.x + sd * b * 0.16, m.y), b * 0.32, sd, o)
		s += X.plate(m, b * 0.2, o, { slots: 0 })
		return piece(b, b, s)
	}
	const cc = P(90, 36)
	let head = ''
	for (const sd of [-1, 1])
		head += X.wing(P(cc.x + sd * 20, cc.y + 2), 62, sd, o)
	head += G.circle(cc, 24, { fill: cut })
	head += X.plate(cc, 21, o, { slots: 4, slotAng: -45 })
	const c = P(85, 85)
	let ring = G.circle(c, AR + 4, {
		fill: 'none',
		stroke: col,
		'stroke-width': 1.3,
	})
	ring += spin(notchedRing(c, AR + 9, 3.5, 4))
	for (const sd of [-1, 1])
		ring += X.wing(P(c.x + sd * (AR + 8), c.y - 18), 26, sd, o)
	const top = P(c.x, c.y - AR - 21)
	ring += G.circle(top, 11, { fill: cut }) + X.plate(top, 9.5, o)
	return {
		pieces: {
			block: block(32),
			blockCompact: block(26),
			head: piece(180, 70, head),
			ring: piece(170, 170, ring),
		},
		tiles: {
			ground: X.knurlDiamondsTile(92, 76),
			band: X.chainTile(32),
			bandCompact: X.chainTile(26),
		},
	}
}

/** Greek God / Greek Goddess / Gym Legend -- the temple: a Greek-key border, Doric capitals, the coin profile under an olive crown, fluting. */
function laureate() {
	const cc = P(120, 25)
	let head = ''
	for (const sd of [-1, 1])
		head += X.olive(
			G.cubicsToPoly([
				[
					P(cc.x + sd * 52, cc.y + 4),
					P(cc.x + sd * 75, cc.y + 10),
					P(cc.x + sd * 100, cc.y + 4),
					P(cc.x + sd * 112, cc.y - 6),
				],
			]),
			o,
			{ count: 9, size: 13 },
		)
	head += `<ellipse cx="${cc.x}" cy="${cc.y}" rx="54" ry="30" fill="${cut}"/>`
	head += `<ellipse cx="${cc.x}" cy="${cc.y}" rx="50" ry="26.5" fill="${col}" class="field2" stroke="${col}" stroke-width="1.6"/>`
	head += `<ellipse cx="${cc.x}" cy="${cc.y}" rx="45" ry="21.5" fill="none" stroke="${col}" stroke-width="0.6"/>`
	head += X.profileCoin(P(cc.x, cc.y + 4), 15, o)
	head += X.olive(
		G.cubicsToPoly([
			[
				P(cc.x - 16, cc.y - 9),
				P(cc.x - 10, cc.y - 18),
				P(cc.x + 10, cc.y - 18),
				P(cc.x + 16, cc.y - 9),
			],
		]),
		o,
		{ count: 6, size: 6.5, both: false },
	)
	const c = P(104, 104)
	let wreath = ''
	for (const sd of [-1, 1]) {
		const pts = []
		for (let i = 0; i <= 60; i++) {
			const a = deg(90 - 14) + (deg(-90 + 22) - deg(90 - 14)) * (i / 60)
			const R = AR + 24
			pts.push(
				P(
					c.x + R * Math.cos(sd > 0 ? a : Math.PI - a),
					c.y + R * Math.sin(sd > 0 ? a : Math.PI - a),
				),
			)
		}
		wreath += X.olive(pts, o, { count: 12, size: 15 })
	}
	const fillet = []
	for (let i = 0; i <= 40; i++) {
		const a = deg(-125 + (70 * i) / 40)
		fillet.push(P(c.x + (AR + 24) * Math.cos(a), c.y + (AR + 24) * Math.sin(a)))
	}
	let ring = G.circle(c, AR + 3.5, {
		fill: 'none',
		stroke: col,
		'stroke-width': 1.6,
	})
	ring += G.pearlRing(c, AR + 9, 56, 1.6, col, cut)
	ring += spin(wreath)
	ring += G.ribbon(fillet, 5.5, { ...o, notch: false })
	ring += N.banderoleTails(P(c.x, c.y + AR + 24), o, 1)
	const capital = (w, h) => piece(w, h, X.capital(w, h, o))
	return {
		pieces: {
			medallion: capital(56, 96),
			medallionCompact: capital(44, 76),
			head: piece(240, 64, head),
			ring: piece(208, 208, ring),
		},
		tiles: {
			ground: X.flutingTile(16, 48),
			band: X.meanderTile(38),
			bandVertical: X.meanderTile(38, true),
			bandCompact: X.meanderTile(28),
			bandVerticalCompact: X.meanderTile(28, true),
		},
	}
}

const RANKS = { initiate, apprentice, artisan, maestro, virtuoso, laureate }

mkdirSync(OUT, { recursive: true })
for (const [slug, build] of Object.entries(RANKS)) {
	const data = build()
	const file = join(OUT, `${slug}.json`)
	writeFileSync(file, JSON.stringify(data) + '\n')
	console.log(
		`${slug}.json  ${(JSON.stringify(data).length / 1024).toFixed(0)} KB`,
	)
}
