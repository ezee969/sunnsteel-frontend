// Design system §37.4: the gym crafts the rank decoration is drawn from --
// chalk, knurling, cast iron, the rack, iron and wings, the temple. Every
// motif takes the placeholder colours of generate-rank-decoration.mjs
// (`o.col` the rank pigment, `o.cut` the ground it is cut into, `o.shade`)
// or, for a mask tile, white and black.
import * as G from './geom.mjs'
import { rng } from './ornament.mjs'

const { P, deg, r2 } = G
const sw = (n, min = 0.4) => r2(Math.max(min, n))

/** A weight plate face-on: rim, groove, grip slots, hub and centre hole. */
export function plate(c, R, o, { slots = 2, slotAng = -90, hub = true } = {}) {
	const { col, cut } = o
	let s = G.circle(c, R, {
		fill: col,
		stroke: cut,
		'stroke-width': sw(R * 0.04),
	})
	s += G.circle(c, R * 0.8, {
		fill: 'none',
		stroke: cut,
		'stroke-width': sw(R * 0.035),
	})
	for (let i = 0; i < slots; i++) {
		const a = deg(slotAng + (i * 360) / slots)
		const p = P(c.x + Math.cos(a) * R * 0.58, c.y + Math.sin(a) * R * 0.58)
		const L = R * 0.4
		const W = R * 0.14
		s += `<rect x="${r2(p.x - L / 2)}" y="${r2(p.y - W / 2)}" width="${r2(L)}" height="${r2(W)}" rx="${r2(W / 2)}" fill="${cut}" transform="rotate(${r2((a * 180) / Math.PI + 90)} ${r2(p.x)} ${r2(p.y)})"/>`
	}
	if (hub) {
		s += G.circle(c, R * 0.27, {
			fill: 'none',
			stroke: cut,
			'stroke-width': sw(R * 0.035),
		})
		s += G.circle(c, R * 0.13, { fill: cut })
	}
	return s
}

/** A hexagonal bolt head. */
export function bolt(c, r, o) {
	const pts = []
	for (let i = 0; i < 6; i++) {
		const a = deg(30 + 60 * i)
		pts.push(P(c.x + r * Math.cos(a), c.y + r * Math.sin(a)))
	}
	return (
		G.path(G.pathFromPoly(pts), {
			fill: o.col,
			stroke: o.cut,
			'stroke-width': sw(r * 0.14),
		}) +
		G.circle(c, r * 0.4, {
			fill: 'none',
			stroke: o.cut,
			'stroke-width': sw(r * 0.12),
		})
	)
}

/** A spring collar seen end-on: a ring round the sleeve and its lever. */
export function collarEnd(c, r, o) {
	const { col, cut } = o
	let s = `<rect x="${r2(c.x - r * 0.17)}" y="${r2(c.y - r * 1.55)}" width="${r2(r * 0.34)}" height="${r2(r * 0.75)}" rx="${r2(r * 0.14)}" fill="${col}" stroke="${cut}" stroke-width="${sw(r * 0.06)}"/>`
	s += G.circle(c, r, { fill: col, stroke: cut, 'stroke-width': sw(r * 0.06) })
	s += G.circle(c, r * 0.58, { fill: cut })
	s += G.circle(c, r * 0.42, {
		fill: 'none',
		stroke: col,
		'stroke-width': sw(r * 0.07),
	})
	return s
}

/** A horizontal length of bar, side-on. */
export function bar(x0, x1, y, h, o) {
	return `<rect x="${r2(x0)}" y="${r2(y - h / 2)}" width="${r2(x1 - x0)}" height="${r2(h)}" rx="${r2(h * 0.3)}" fill="${o.col}" stroke="${o.cut}" stroke-width="${sw(h * 0.14)}"/>`
}

/** A vertical length of bar, side-on. */
export function barV(x, y0, y1, w, o) {
	return `<rect x="${r2(x - w / 2)}" y="${r2(y0)}" width="${r2(w)}" height="${r2(y1 - y0)}" rx="${r2(w * 0.3)}" fill="${o.col}" stroke="${o.cut}" stroke-width="${sw(w * 0.14)}"/>`
}

/** A collar or sleeve on a bar, side-on: a block taller than the bar. */
export function collarSide(c, w, h, o) {
	return `<rect x="${r2(c.x - w / 2)}" y="${r2(c.y - h / 2)}" width="${r2(w)}" height="${r2(h)}" rx="${r2(Math.min(w, h) * 0.22)}" fill="${o.col}" stroke="${o.cut}" stroke-width="${sw(w * 0.14, 0.5)}"/>`
}

/**
 * A wing, its root at `root`, reaching `size` outwards (`dir` 1 to the right,
 * -1 to the left) and up, with five primaries cut apart. Never a swoosh:
 * the feathers are separate and the shape is feathered on its trailing edge.
 */
export function wing(root, size, dir, o) {
	const unit = [
		[0, 0.06],
		[0.1, -0.16],
		[0.3, -0.36],
		[0.55, -0.52],
		[0.8, -0.6],
		[1.0, -0.6],
		[0.8, -0.44],
		[0.87, -0.33],
		[0.65, -0.26],
		[0.69, -0.15],
		[0.47, -0.1],
		[0.49, -0.01],
		[0.28, 0.0],
		[0.27, 0.09],
		[0.08, 0.13],
	]
	const at = ([x, y]) => P(root.x + x * size * dir, root.y + y * size)
	let s = G.path(G.pathFromPoly(unit.map(at)), {
		fill: o.col,
		stroke: o.cut,
		'stroke-width': sw(size * 0.012),
	})
	for (const [nx, ny] of [
		[0.8, -0.44],
		[0.65, -0.26],
		[0.47, -0.1],
		[0.28, 0.0],
	]) {
		const a = at([nx, ny])
		const b = at([nx * 0.55 + 0.06, ny * 0.55 - 0.06])
		s += `<path d="M${r2(a.x)} ${r2(a.y)}L${r2(b.x)} ${r2(b.y)}" fill="none" stroke="${o.cut}" stroke-width="${sw(size * 0.02)}" stroke-linecap="round"/>`
	}
	// the coverts: one curved line across the root
	const c0 = at([0.1, -0.08])
	const c1 = at([0.45, -0.3])
	const cm = at([0.32, -0.12])
	s += `<path d="M${r2(c0.x)} ${r2(c0.y)}Q${r2(cm.x)} ${r2(cm.y)} ${r2(c1.x)} ${r2(c1.y)}" fill="none" stroke="${o.cut}" stroke-width="${sw(size * 0.018)}"/>`
	return s
}

/**
 * The gym rat, the rack's mascot: a plump body hugging a plate, its head
 * over the rim with one round ear (never a head with two round ears), its tail
 * wrapping the plate's foot.
 */
export function rat(pc, R, o) {
	const { col, cut } = o
	const edge = { stroke: cut, 'stroke-width': sw(R * 0.05) }
	// tail: from the haunch under the plate's foot and round its left side
	let s = G.path(
		G.taper(
			G.spiral(pc, R * 1.1, R * 1.02, deg(60), deg(150), 60),
			u => R * 0.1 * (1 - 0.7 * u) + 0.15,
		),
		{ fill: col },
	)
	// body: a plump oval hugging the plate's right side
	const b = P(pc.x + R * 0.95, pc.y + R * 0.05)
	s += `<ellipse cx="${r2(b.x)}" cy="${r2(b.y)}" rx="${r2(R * 0.62)}" ry="${r2(R * 0.88)}" transform="rotate(-18 ${r2(b.x)} ${r2(b.y)})" fill="${col}" stroke="${cut}" stroke-width="${sw(R * 0.05)}"/>`
	// head: a wedge from the shoulders over the plate, snout up and left
	const h = P(pc.x + R * 0.5, pc.y - R * 0.98)
	const head = [
		P(h.x + R * 0.62, h.y + R * 0.3),
		P(h.x + R * 0.42, h.y - R * 0.36),
		P(h.x - R * 0.2, h.y - R * 0.48),
		P(h.x - R * 0.92, h.y - R * 0.18),
		P(h.x - R * 0.25, h.y + R * 0.28),
	]
	s += G.path(G.pathFromPoly(head), {
		fill: col,
		...edge,
		'stroke-linejoin': 'round',
	})
	// one round ear at the back of the head (one ear, so never two round ears)
	s += G.circle(P(h.x + R * 0.36, h.y - R * 0.5), R * 0.25, {
		fill: col,
		...edge,
	})
	s += G.circle(P(h.x + R * 0.36, h.y - R * 0.5), R * 0.11, { fill: cut })
	s += G.circle(P(h.x - R * 0.12, h.y - R * 0.12), R * 0.08, { fill: cut })
	s += G.circle(P(h.x - R * 0.88, h.y - R * 0.17), R * 0.07, { fill: cut })
	// a front paw resting on the plate's rim
	s += G.circle(P(pc.x + R * 0.42, pc.y - R * 0.45), R * 0.14, {
		fill: col,
		...edge,
	})
	return s
}

/**
 * A classical head-and-shoulders profile facing right, as on the rank-6
 * crest (§37.3), with a victor's fillet: the same 24-unit path, scaled to
 * fit a coin of radius `R` centred on `c`.
 */
const PROFILE =
	'M8.3 18.2C8.4 16.9 9.3 16.1 10.4 15.6L10.6 14C9.7 13.4 9.2 12.4 9.2 11.2C9.2 9.4 10.5 8.1 12.2 8.1C13.7 8.1 14.7 9.1 14.8 10.4L15.6 12.5L14.7 12.8L14.6 13.9C14.5 14.5 14 14.8 13.4 14.7L12.7 14.6L12.7 15.4C14 15.8 15 16.8 15.4 18.2Z'
export function profileCoin(c, R, o) {
	const k = R / 6.6
	const t = `translate(${r2(c.x - 12 * k)} ${r2(c.y - 13 * k)}) scale(${r2(k * 100) / 100})`
	let s = G.circle(c, R, {
		fill: o.col,
		stroke: o.cut,
		'stroke-width': sw(R * 0.04),
	})
	s += G.circle(c, R * 0.9, {
		fill: 'none',
		stroke: o.cut,
		'stroke-width': sw(R * 0.04),
	})
	s += `<path d="${PROFILE}" fill="${o.cut}" transform="${t}"/>`
	s += `<path d="M9.6 10.6L14.4 9.7" fill="none" stroke="${o.col}" stroke-width="0.55" transform="${t}"/>`
	return s
}

/** An olive branch along a polyline: narrow paired leaves, no berries. */
export function olive(poly, o, { count = 9, size = 12, both = true } = {}) {
	return G.laurel(poly, {
		count,
		Lmax: size,
		Lmin: size * 0.65,
		Wr: 0.26,
		spread: 30,
		col: o.col,
		cut: o.cut,
		shade: o.shade,
		stem: 1,
		berries: false,
		both,
		bend: 0.06,
	})
}

/** A Doric capital over a short fluted shaft, `w` wide, `h` tall. */
export function capital(w, h, o) {
	const { col, cut } = o
	const ab = h * 0.18 // abacus
	const ec = h * 0.16 // echinus
	const sx0 = w * 0.2
	const sx1 = w * 0.8
	let s = `<rect x="1" y="1" width="${r2(w - 2)}" height="${r2(ab)}" fill="${col}" stroke="${cut}" stroke-width="${sw(w * 0.02)}"/>`
	s += G.path(
		`M${r2(w * 0.08)} ${r2(ab + 1)}L${r2(w * 0.92)} ${r2(ab + 1)}Q${r2(w * 0.86)} ${r2(ab + ec * 0.9)} ${r2(sx1)} ${r2(ab + ec + 1)}L${r2(sx0)} ${r2(ab + ec + 1)}Q${r2(w * 0.14)} ${r2(ab + ec * 0.9)} ${r2(w * 0.08)} ${r2(ab + 1)}Z`,
		{ fill: col, stroke: cut, 'stroke-width': sw(w * 0.02) },
	)
	s += `<rect x="${r2(sx0)}" y="${r2(ab + ec + 2)}" width="${r2(sx1 - sx0)}" height="${r2(h * 0.05)}" fill="${col}" stroke="${cut}" stroke-width="${sw(w * 0.015)}"/>`
	const top = ab + ec + 2 + h * 0.05 + 1
	s += `<rect x="${r2(sx0)}" y="${r2(top)}" width="${r2(sx1 - sx0)}" height="${r2(h - top - 1)}" fill="${col}" stroke="${cut}" stroke-width="${sw(w * 0.02)}"/>`
	const flutes = 4
	for (let i = 1; i < flutes; i++) {
		const x = sx0 + ((sx1 - sx0) * i) / flutes
		s += `<path d="M${r2(x)} ${r2(top + 2)}V${r2(h - 3)}" stroke="${cut}" stroke-width="${sw(w * 0.02)}"/>`
	}
	return s
}

// ---- mask tiles (white = pigment, black = nothing)

function tileDoc(w, h, inner) {
	const doc = `<svg xmlns="http://www.w3.org/2000/svg" width="${r2(w)}" height="${r2(h)}" viewBox="0 0 ${r2(w)} ${r2(h)}"><rect width="${r2(w)}" height="${r2(h)}" fill="#000"/>${inner}</svg>`
	return {
		w: r2(w),
		h: r2(h),
		uri: `url("data:image/svg+xml,${encodeURIComponent(doc)}")`,
	}
}

/** Diamond knurling between two rails: a bar's grip, `h` tall. */
export function knurlTile(h) {
	const w = 12
	let s = `<path d="M0 1H${w}M0 ${r2(h - 1)}H${w}" stroke="#fff" stroke-width="1.2"/>`
	for (let x = -w; x <= w * 2; x += 6) {
		s += `<path d="M${x} 3L${x + h - 6} ${r2(h - 3)}M${x + h - 6} 3L${x} ${r2(h - 3)}" stroke="#fff" stroke-width="0.9"/>`
	}
	return tileDoc(w, h, s)
}

/** A row of bolt heads on a rail, `h` tall. */
export function boltBandTile(h) {
	const w = 20
	const c = P(w / 2, h / 2)
	let s = `<path d="M0 ${r2(h / 2)}H${w}" stroke="#fff" stroke-width="0.8"/>`
	s += bolt(c, h * 0.38, { col: '#fff', cut: '#000' })
	return tileDoc(w, h, s)
}

/** Rubber-floor speckle, seeded so two runs match. */
export function speckleTile(w, h, seed = 7, count = 16) {
	const rand = rng(seed)
	let s = ''
	for (let i = 0; i < count; i++) {
		const x = rand() * w
		const y = rand() * h
		const r = 0.6 + rand() * 0.7
		for (const dx of [-w, 0, w])
			for (const dy of [-h, 0, h])
				s += `<circle cx="${r2(x + dx)}" cy="${r2(y + dy)}" r="${r2(r)}" fill="#fff"/>`
	}
	return tileDoc(w, h, s)
}

/** The gym floor: square rubber tiles with a fixing at each corner. */
export function floorGridTile(size = 40) {
	const z = size
	let s = `<path d="M0 0H${z}M0 ${z}H${z}M0 0V${z}M${z} 0V${z}" stroke="#fff" stroke-width="1.4"/>`
	for (const [x, y] of [
		[0, 0],
		[z, 0],
		[0, z],
		[z, z],
	])
		s += `<circle cx="${x}" cy="${y}" r="2" fill="#fff"/>`
	return tileDoc(z, z, s)
}

/** Knurl diamonds, sown: two small cross-hatched lozenges a tile. */
export function knurlDiamondsTile(w = 92, h = 76) {
	const diamond = (x, y, a) => {
		const d = `M${r2(x)} ${r2(y - a)}L${r2(x + a * 0.7)} ${r2(y)}L${r2(x)} ${r2(y + a)}L${r2(x - a * 0.7)} ${r2(y)}Z`
		return `<path d="${d}" fill="none" stroke="#fff" stroke-width="0.8"/><path d="M${r2(x - a * 0.35)} ${r2(y - a * 0.5)}L${r2(x + a * 0.35)} ${r2(y + a * 0.5)}M${r2(x + a * 0.35)} ${r2(y - a * 0.5)}L${r2(x - a * 0.35)} ${r2(y + a * 0.5)}" stroke="#fff" stroke-width="0.6"/>`
	}
	let s = ''
	for (const [x, y, a] of [
		[23, 19, 6],
		[69, 57, 5],
	])
		for (const dx of [-w, 0, w])
			for (const dy of [-h, 0, h]) s += diamond(x + dx, y + dy, a)
	return tileDoc(w, h, s)
}

/** Column fluting: tall concave flutes side by side. */
export function flutingTile(w = 16, h = 48) {
	return tileDoc(
		w,
		h,
		`<rect x="${r2(w / 2 - 3)}" y="4" width="6" height="${r2(h - 8)}" rx="3" fill="none" stroke="#fff" stroke-width="0.9"/>`,
	)
}

/** A chain along a band `band` tall: a link face-on, then one edge-on. */
export function chainTile(band) {
	const h = band
	const w = r2(h * 1.6)
	const y = h / 2
	const rx = w * 0.3
	const ry = h * 0.24
	let s = ''
	for (const dx of [-w, 0, w]) {
		s += `<ellipse cx="${r2(dx + w * 0.25)}" cy="${r2(y)}" rx="${r2(rx)}" ry="${r2(ry)}" fill="none" stroke="#fff" stroke-width="${r2(h * 0.075)}"/>`
		s += `<rect x="${r2(dx + w * 0.5)}" y="${r2(y - h * 0.06)}" width="${r2(w * 0.5)}" height="${r2(h * 0.12)}" rx="${r2(h * 0.06)}" fill="#fff"/>`
	}
	return tileDoc(w, h, s)
}

/**
 * A running Greek key along a band `band` tall: a baseline with a key in
 * each period. Vertical when `vertical`.
 */
export function meanderTile(band, vertical = false) {
	const m = band * 0.2
	const H = band - 2 * m
	const w = r2(H)
	const sw2 = r2(H * 0.11)
	let keys = ''
	for (const dx of [-w, 0, w]) {
		const X = u => r2(dx + u * H)
		const Y = v => r2(m + v * H)
		keys += `<path d="M${X(0)} ${Y(1)}V${Y(0)}H${X(0.78)}V${Y(0.62)}H${X(0.36)}V${Y(0.3)}" fill="none" stroke="#fff" stroke-width="${sw2}" stroke-linejoin="miter"/>`
	}
	keys += `<path d="M${-w} ${r2(m + H)}H${2 * w}" stroke="#fff" stroke-width="${sw2}"/>`
	if (!vertical) return tileDoc(w, band, keys)
	return tileDoc(
		band,
		w,
		`<g transform="matrix(0 1 -1 0 ${r2(band)} 0)">${keys}</g>`,
	)
}
