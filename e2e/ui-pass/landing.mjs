// ui-pass lote 9 (design system §33.12): the landing measured the way §33.12
// and the pass ask, on a production build. Read-only: it writes nothing to
// the app, only captures and JSON under docs/ui-pass/capturas/<run>/.
//
//   node e2e/ui-pass/landing.mjs <part> [--run=<name>] [--base=<url>]
//
//   hero     The first screen at six sizes in both languages (and reduced
//            motion at 375 and 1440): the action without scrolling, the
//            headline's lines, the LCP element, CLS, the pause control, the
//            bar, overflow, console errors; a capture of each.
//   lcp      Every LCP candidate, with and without reduced motion.
//   final    Reduced motion, the page in its final state at 375, 390, 768,
//            1280 and 1440 in both themes (Spanish at 390 and 1440): a
//            full-page capture, overflow, tap areas under 44px, areas that
//            overlap or are covered on phones, text under 12px, console
//            errors. A full-page capture does not paint the sections
//            content-visibility skips, so each is captured as it renders on
//            screen (its containment kept, its skipping lifted).
//   public   The public layout (/terminos) at 375 and 390, both languages
//            and themes: its controls' areas, a capture of the first screen.
//   menu     The site menu open at 375 and 390 in both languages: its
//            controls' areas, captures of its top and its foot.
//   shifts   CLS at load, with the fonts 3s late and while scrolling the
//            whole page, at 390 and 1440 in both languages.
//   keys     Tab through the page at 390 and 1440: stops, ring, covered.
//   nojs     The page without JavaScript at 390 and 1440.
//   net      What scrolling the page downloads at 390: media as its section
//            nears, and no prefetch of the app's pages.
//   trace    A Chrome trace at CPU x4 on a 412x823 phone: long tasks, style
//            recalculations and layouts.
//   spill    What paints outside each section after the Night region while
//            scrolling with motion (content-visibility contains paint).
//   anchors  Visits that start below the top, then CLS scrolling back up:
//            /#questions and /#install, a reload at Plans, a move from
//            /features to /#questions. Find in the page is not measured:
//            window.find, the only find a script drives, does not search what
//            content-visibility skips (the browser's own find does), and in
//            the base it matched Questions before the footer.
//   compare  This run's captures against --against=<run>: the rows that
//            differ in each pair (heights aligned from the bottom once they
//            part).
//
// Needs only the frontend (--base or UI_BASE_URL, http://localhost:3000): the
// landing is public, and the ss-site-preview cookie shows it before launch.
import { existsSync, mkdirSync, readdirSync, writeFileSync } from 'node:fs'
import { createRequire } from 'node:module'

const require = createRequire(import.meta.url)
const { chromium } = require('@playwright/test')

const args = Object.fromEntries(
	process.argv
		.slice(3)
		.filter(arg => arg.startsWith('--'))
		.map(arg => arg.slice(2).split('=')),
)
const part = process.argv[2]
const run = args.run ?? 'lote9'
const base = args.base ?? process.env.UI_BASE_URL ?? 'http://localhost:3000'
const host = new URL(base).hostname
const SIZES = [
	[375, 667],
	[390, 844],
	[768, 1024],
	[1024, 768],
	[1280, 800],
	[1440, 900],
]

const browser = part === 'compare' ? null : await chromium.launch()

/** A fresh visitor on the landing, with the observers every part reads. */
async function open({
	w,
	h,
	locale = 'en',
	theme = 'dark',
	reduce = false,
	javaScript = true,
	lateFonts = false,
	path = '/',
}) {
	const phone = w < 768
	const context = await browser.newContext({
		viewport: { width: w, height: h },
		deviceScaleFactor: 1,
		isMobile: phone,
		hasTouch: phone,
		reducedMotion: reduce ? 'reduce' : 'no-preference',
		colorScheme: theme,
		javaScriptEnabled: javaScript,
	})
	await context.addCookies([
		{ name: 'ss-site-preview', value: '1', domain: host, path: '/' },
		{ name: 'ss-locale', value: locale, domain: host, path: '/' },
	])
	if (lateFonts)
		await context.route(/\.(woff2?|ttf|otf)(\?|$)/, async route => {
			await new Promise(done => setTimeout(done, 3000))
			await route.fallback()
		})
	await context.addInitScript(themeName => {
		try {
			localStorage.setItem('theme', themeName)
		} catch {}
		const name = node => {
			if (!node) return '?'
			if (!node.tagName) return '#text'
			const classes =
				typeof node.className === 'string'
					? node.className
					: (node.className?.baseVal ?? '')
			const text = (node.textContent ?? '').trim().slice(0, 20)
			return `${node.tagName.toLowerCase()}.${classes.split(/\s+/).slice(0, 2).join('.')} "${text}"`
		}
		window.__m = { lcp: [], cls: 0, shifts: [] }
		new PerformanceObserver(list => {
			for (const entry of list.getEntries()) {
				const box = entry.element?.getBoundingClientRect()
				window.__m.lcp.push({
					t: Math.round(entry.startTime),
					size: entry.size,
					element: name(entry.element),
					box: box ? `${Math.round(box.width)}x${Math.round(box.height)}` : '',
					url: entry.url ? entry.url.split('/').pop() : '',
				})
			}
		}).observe({ type: 'largest-contentful-paint', buffered: true })
		new PerformanceObserver(list => {
			for (const entry of list.getEntries()) {
				if (entry.hadRecentInput) continue
				window.__m.cls += entry.value
				window.__m.shifts.push([
					Math.round(entry.startTime),
					+entry.value.toFixed(5),
					(entry.sources ?? []).map(source => name(source.node)).join(' | '),
				])
			}
		}).observe({ type: 'layout-shift', buffered: true })
	}, theme)
	const page = await context.newPage()
	const errors = []
	page.on('console', message => {
		if (message.type() === 'error') errors.push(message.text().slice(0, 160))
	})
	page.on('pageerror', error => errors.push(String(error).slice(0, 160)))
	await page.goto(base + path, { waitUntil: 'load', timeout: 90000 })
	return { context, page, errors }
}

const settle = page =>
	page.evaluate(
		() =>
			new Promise(done =>
				requestAnimationFrame(() => requestAnimationFrame(done)),
			),
	)

async function scrollThrough(page, pause) {
	await page.evaluate(async ms => {
		const step = Math.round(innerHeight * 0.8)
		while (scrollY + innerHeight < document.documentElement.scrollHeight - 2) {
			scrollBy(0, step)
			await new Promise(done => setTimeout(done, ms))
		}
		await new Promise(done => setTimeout(done, 800))
	}, pause)
}

function out(folder) {
	const path = `docs/ui-pass/capturas/${run}/${folder}`
	mkdirSync(path, { recursive: true })
	return path
}

const worst = (shifts, count = 3) =>
	[...shifts]
		.sort((a, b) => b[1] - a[1])
		.slice(0, count)
		.map(shift => JSON.stringify(shift).slice(0, 180))

/**
 * In the page: on a phone, every control a finger can reach -- its tap area
 * (its box, or the invisible area `touchTarget` centres on it) at least 44
 * by 44, and what a tap 2px inside that area's edge reaches: another control
 * is an overlap, anything else covers it or clips it. Hit testing rounds to
 * the pixel, so a tap at the very edge of two areas that touch can land on
 * either. Also visible text under 12px, overflow and the h1 count. Each
 * control is brought to the middle of the screen and given two frames
 * first: a landing section far from the screen is not laid out, and a point
 * over it hits nothing inside.
 */
async function inspect(phone) {
	const frames = () =>
		new Promise(done =>
			requestAnimationFrame(() => requestAnimationFrame(done)),
		)
	const visible = element => {
		const s = getComputedStyle(element)
		const r = element.getBoundingClientRect()
		return (
			s.visibility !== 'hidden' &&
			s.display !== 'none' &&
			r.width > 0 &&
			r.height > 0 &&
			!element.closest('[aria-hidden="true"], .site-skip')
		)
	}
	const label = element =>
		(element.getAttribute('aria-label') ?? element.textContent ?? '')
			.trim()
			.replace(/\s+/g, ' ')
			.slice(0, 28)
	const area = element => {
		const r = element.getBoundingClientRect()
		const after = getComputedStyle(element, '::after')
		let w = r.width
		let h = r.height
		// touchTarget's ::after is centred on the control and sized against its
		// padding box, so a bordered control (the weeks) has an ::after a border
		// narrower than itself: what a finger can hit is the union of the two.
		if (after.content !== 'none' && after.position === 'absolute') {
			w = Math.max(r.width, parseFloat(after.width) || 0)
			h = Math.max(r.height, parseFloat(after.height) || 0)
		}
		return { cx: r.x + r.width / 2, cy: r.y + r.height / 2, w, h }
	}
	const CONTROLS = 'a[href], button, [role="button"], input, select, summary'
	const small = []
	const overlaps = []
	const covered = []
	if (phone) {
		for (const element of document.querySelectorAll(CONTROLS)) {
			if (!visible(element)) continue
			element.scrollIntoView({ block: 'center' })
			await frames()
			const a = area(element)
			const parent = element.parentElement
			const inline =
				element.tagName === 'A' &&
				parent &&
				['P', 'LI', 'SPAN', 'DD'].includes(parent.tagName) &&
				parent.textContent.trim().length > element.textContent.trim().length + 3
			const name = `${label(element)}${inline ? ' (inline)' : ''}`
			if (a.w < 43.5 || a.h < 43.5)
				small.push(`${name} ${Math.round(a.w)}x${Math.round(a.h)}`)
			const dx = Math.max(a.w / 2 - 2, 0)
			const dy = Math.max(a.h / 2 - 2, 0)
			const others = new Set()
			let blocked = 0
			for (const [px, py] of [
				[0, 0],
				[-dx, 0],
				[dx, 0],
				[0, -dy],
				[0, dy],
				[-dx, -dy],
				[dx, dy],
				[-dx, dy],
				[dx, -dy],
			]) {
				const hit = document.elementFromPoint(a.cx + px, a.cy + py)
				if (hit && (hit === element || element.contains(hit))) continue
				const other = hit?.closest(CONTROLS)
				if (other && other !== element && !other.contains(element))
					others.add(label(other))
				else blocked += 1
			}
			if (others.size > 0) overlaps.push(`${name} / ${[...others].join(', ')}`)
			if (blocked > 0) covered.push(`${name} [${blocked}/9]`)
		}
		scrollTo(0, 0)
		await frames()
	}
	const tiny = new Set()
	const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT)
	for (let node = walker.nextNode(); node; node = walker.nextNode()) {
		const text = node.textContent.trim()
		const parent = node.parentElement
		if (!text || !parent || !visible(parent)) continue
		const size = parseFloat(getComputedStyle(parent).fontSize)
		if (size < 12) tiny.add(`${text.slice(0, 20)} ${size}px`)
	}
	return {
		sw: document.documentElement.scrollWidth,
		height: document.documentElement.scrollHeight,
		h1: document.querySelectorAll('h1').length,
		small,
		overlaps,
		covered,
		tiny: [...tiny],
	}
}

function report(name, width, m, errors) {
	console.log(
		name.padEnd(16),
		`height ${m.height}`,
		m.sw > width ? `OVERFLOW ${m.sw}` : 'no overflow',
		`| h1 ${m.h1}`,
		`| areas <44: ${m.small.length}`,
		`| overlaps: ${m.overlaps.length}`,
		`| covered: ${m.covered.length}`,
		`| text <12: ${m.tiny.length}`,
		errors.length ? `| ERRORS ${errors.join(' || ')}` : '',
	)
	if (m.small.length) console.log('   areas:', m.small.join(' ; '))
	if (m.overlaps.length) console.log('   overlaps:', m.overlaps.join(' ; '))
	if (m.covered.length) console.log('   covered:', m.covered.join(' ; '))
	if (m.tiny.length) console.log('   text:', m.tiny.join(' ; '))
}

/**
 * Lifts content-visibility's skipping for a full-page capture and keeps the
 * containment an on-screen section has (layout, style, paint), so the capture
 * shows each section as it renders on screen, clipped where it would be.
 * Returns how many sections it changed; `restore` puts them back.
 */
const unskip = page =>
	page.evaluate(async () => {
		const changed = [...document.querySelectorAll('body *')].filter(
			element => getComputedStyle(element).contentVisibility === 'auto',
		)
		for (const element of changed) {
			element.style.setProperty('content-visibility', 'visible')
			element.style.setProperty('contain', 'layout style paint')
			element.setAttribute('data-unskipped', '')
		}
		await new Promise(done =>
			requestAnimationFrame(() => requestAnimationFrame(done)),
		)
		return changed.length
	})

const restore = page =>
	page.evaluate(() => {
		for (const element of document.querySelectorAll('[data-unskipped]')) {
			element.style.removeProperty('content-visibility')
			element.style.removeProperty('contain')
			element.removeAttribute('data-unskipped')
		}
	})

const parts = {}

parts.hero = async () => {
	const folder = out('hero')
	const rows = []
	for (const locale of ['en', 'es'])
		for (const [w, h] of SIZES)
			for (const reduce of [false, true]) {
				if (reduce && w !== 375 && w !== 1440) continue
				const { context, page, errors } = await open({ w, h, locale, reduce })
				await page.waitForTimeout(5500)
				const m = await page.evaluate(() => {
					const box = element => {
						if (!element) return null
						const r = element.getBoundingClientRect()
						return {
							y: Math.round(r.y),
							w: Math.round(r.width),
							h: Math.round(r.height),
							bottom: Math.round(r.bottom),
						}
					}
					const hero = document.querySelector('.site-hero')
					const video = hero?.querySelector('video')
					const words = [...(hero?.querySelectorAll('h1 .site-w') ?? [])]
					const lines = []
					for (const word of words) {
						const top = Math.round(word.getBoundingClientRect().top)
						const last = lines.at(-1)
						if (last && Math.abs(last.top - top) < 4) last.words.push(word)
						else lines.push({ top, words: [word] })
					}
					const shown = element => {
						const s = getComputedStyle(element)
						return (
							element.getBoundingClientRect().width > 0 &&
							s.visibility !== 'hidden' &&
							s.display !== 'none'
						)
					}
					return {
						vh: innerHeight,
						sw: document.documentElement.scrollWidth,
						lines: lines.map(line =>
							line.words.map(word => word.textContent.trim()).join(' '),
						),
						cta: box(document.querySelector('[data-hero-cta]')),
						pause: box(hero?.querySelector('button[aria-label]')),
						bar: [
							...document.querySelectorAll(
								'.site-bar > a, .site-bar nav > *, .site-bar-actions > *',
							),
						]
							.filter(shown)
							.map(element =>
								(element.getAttribute('aria-label') ?? element.textContent)
									.trim()
									.slice(0, 16),
							),
						video: video
							? `${(video.currentSrc || '—').split('/').pop()} ${video.paused ? 'paused' : 'playing'}`
							: '—',
						m: window.__m,
					}
				})
				const name = `${locale}-${w}x${h}${reduce ? '-reduce' : ''}`
				await page.screenshot({ path: `${folder}/${name}.png` })
				rows.push({ name, ...m, errors })
				const lcp = m.m.lcp.at(-1)
				console.log(
					name.padEnd(20),
					m.cta
						? `action ${m.cta.y}-${m.cta.bottom}/${m.vh} ${m.cta.bottom <= m.vh ? 'visible' : 'BELOW'} ${m.cta.w}x${m.cta.h}`
						: 'NO ACTION',
					`| pause ${m.pause ? `${m.pause.w}x${m.pause.h}` : '—'}`,
					`| LCP ${lcp?.t} ${lcp?.element} ${lcp?.url} ${lcp?.box}`,
					`| CLS ${m.m.cls.toFixed(4)}`,
					`| video ${m.video}`,
					m.sw > w ? `| OVERFLOW ${m.sw}` : '',
					errors.length ? `| ERRORS ${errors.join(' || ')}` : '',
				)
				console.log(`   ${m.lines.join(' / ')}  [bar: ${m.bar.join(', ')}]`)
				await context.close()
			}
	writeFileSync(`${folder}/_hero.json`, JSON.stringify(rows, null, 1))
}

parts.lcp = async () => {
	const cases = [
		...SIZES.map(([w, h]) => ({ w, h, locale: 'en' })),
		{ w: 390, h: 844, locale: 'es' },
		{ w: 1440, h: 900, locale: 'es' },
		{ w: 1440, h: 1100, locale: 'en' },
		{ w: 390, h: 844, locale: 'en', reduce: true },
		{ w: 1440, h: 900, locale: 'en', reduce: true },
	]
	for (const c of cases) {
		const { context, page } = await open(c)
		await page.waitForTimeout(6000)
		const lcp = await page.evaluate(() => window.__m.lcp)
		const final = lcp.at(-1)
		console.log(
			`${c.locale}-${c.w}x${c.h}${c.reduce ? '-reduce' : ''}`.padEnd(20),
			`LCP @${final?.t} ${final?.element} ${final?.url} ${final?.box}`,
		)
		for (const entry of lcp.slice(0, -1))
			console.log(
				`     earlier @${entry.t} ${entry.element} ${entry.url} ${entry.box}`,
			)
		await context.close()
	}
}

parts.final = async () => {
	const folder = out('site')
	const cases = []
	for (const [w, h] of [
		[375, 667],
		[390, 844],
		[768, 1024],
		[1280, 800],
		[1440, 900],
	])
		for (const theme of ['dark', 'light'])
			cases.push({ w, h, theme, locale: 'en' })
	cases.push({ w: 390, h: 844, theme: 'dark', locale: 'es' })
	cases.push({ w: 1440, h: 900, theme: 'dark', locale: 'es' })
	const rows = []
	for (const c of cases) {
		const { context, page, errors } = await open({ ...c, reduce: true })
		await page.waitForTimeout(1500)
		await scrollThrough(page, 250)
		await page.evaluate(() => scrollTo(0, 0))
		await page.waitForTimeout(800)
		const m = await page.evaluate(inspect, c.w < 768)
		const name = `${c.locale}-${c.w}-${c.theme}`
		m.unskipped = await unskip(page)
		await page.screenshot({
			path: `${folder}/${name}-final.png`,
			fullPage: true,
		})
		await restore(page)
		rows.push({ name, ...m, errors })
		report(name, c.w, m, errors)
		await context.close()
	}
	writeFileSync(`${folder}/_final.json`, JSON.stringify(rows, null, 1))
}

parts.public = async () => {
	const folder = out('public')
	const rows = []
	for (const locale of ['en', 'es'])
		for (const theme of ['dark', 'light'])
			for (const [w, h] of [
				[375, 667],
				[390, 844],
			]) {
				const { context, page, errors } = await open({
					w,
					h,
					locale,
					theme,
					reduce: true,
					path: '/terminos',
				})
				await page.waitForTimeout(1500)
				const m = await page.evaluate(inspect, true)
				const name = `${locale}-${w}-${theme}`
				await page.screenshot({ path: `${folder}/${name}.png` })
				rows.push({ name, ...m, errors })
				report(name, w, m, errors)
				await context.close()
			}
	writeFileSync(`${folder}/_public.json`, JSON.stringify(rows, null, 1))
}

parts.menu = async () => {
	const folder = out('menu')
	for (const locale of ['en', 'es'])
		for (const [w, h] of [
			[375, 667],
			[390, 844],
		]) {
			const { context, page, errors } = await open({
				w,
				h,
				locale,
				reduce: true,
			})
			await page.waitForTimeout(1500)
			await page.click('.site-menu-button')
			await page.waitForTimeout(800)
			const m = await page.evaluate(inspect, true)
			const name = `${locale}-${w}`
			await page.screenshot({ path: `${folder}/${name}-top.png` })
			await page.evaluate(() => {
				for (const element of document.querySelectorAll(
					'.site-menu-panel, .site-menu-panel *',
				))
					if (element.scrollHeight > element.clientHeight + 1)
						element.scrollTop = element.scrollHeight
			})
			await page.waitForTimeout(300)
			await page.screenshot({ path: `${folder}/${name}-bottom.png` })
			report(`menu ${name}`, w, m, errors)
			await context.close()
		}
}

parts.shifts = async () => {
	for (const [w, h] of [
		[390, 844],
		[1440, 900],
	])
		for (const locale of ['en', 'es'])
			for (const lateFonts of [false, true]) {
				const { context, page } = await open({ w, h, locale, lateFonts })
				await page.waitForTimeout(lateFonts ? 6000 : 3500)
				const load = await page.evaluate(() => window.__m)
				console.log(
					`${locale}-${w}${lateFonts ? ' fonts 3s late' : ''}: CLS at load ${load.cls.toFixed(4)}`,
				)
				for (const line of worst(load.shifts)) console.log('    ', line)
				if (!lateFonts) {
					await page.evaluate(() => {
						window.__m.cls = 0
						window.__m.shifts = []
					})
					await scrollThrough(page, 400)
					const scroll = await page.evaluate(() => window.__m)
					console.log(
						`${locale}-${w}: CLS while scrolling ${scroll.cls.toFixed(4)} (${scroll.shifts.length} shifts)`,
					)
					for (const line of worst(scroll.shifts)) console.log('    ', line)
				}
				await context.close()
			}
}

parts.keys = async () => {
	for (const [w, h] of [
		[390, 844],
		[1440, 900],
	]) {
		const { context, page } = await open({ w, h, reduce: true })
		await page.waitForTimeout(1500)
		const stops = []
		for (let index = 0; index < 120; index += 1) {
			await page.keyboard.press('Tab')
			const stop = await page.evaluate(async () => {
				await new Promise(done =>
					requestAnimationFrame(() => requestAnimationFrame(done)),
				)
				const element = document.activeElement
				if (!element || element === document.body) return null
				const r = element.getBoundingClientRect()
				const s = getComputedStyle(element)
				const ring =
					(s.outlineStyle !== 'none' && parseFloat(s.outlineWidth) > 0) ||
					s.boxShadow !== 'none'
				const x = Math.min(Math.max(r.x + r.width / 2, 0), innerWidth - 1)
				const y = Math.min(Math.max(r.y + r.height / 2, 0), innerHeight - 1)
				const hit = document.elementFromPoint(x, y)
				return {
					label: (
						element.getAttribute('aria-label') ??
						element.textContent ??
						''
					)
						.trim()
						.replace(/\s+/g, ' ')
						.slice(0, 30),
					tag: element.tagName.toLowerCase(),
					ring,
					covered: !(
						hit &&
						(hit === element || element.contains(hit) || hit.contains(element))
					),
					off:
						r.bottom < 0 ||
						r.top > innerHeight ||
						r.right < 0 ||
						r.left > innerWidth,
				}
			})
			if (!stop) break
			if (
				stops.length > 3 &&
				stops[0].label === stop.label &&
				stops[0].tag === stop.tag
			)
				break
			stops.push(stop)
		}
		const count = key => stops.filter(stop => stop[key]).length
		console.log(
			`${w}: ${stops.length} stops; without ring ${stops.length - count('ring')}, covered ${count('covered')}, off screen ${count('off')}`,
		)
		console.log(
			'   first:',
			stops
				.slice(0, 8)
				.map(stop => stop.label || stop.tag)
				.join(' > '),
		)
		for (const stop of stops
			.filter(s => !s.ring || s.covered || s.off)
			.slice(0, 12))
			console.log('   ', JSON.stringify(stop))
		await context.close()
	}
}

parts.nojs = async () => {
	const folder = out('site')
	for (const [w, h] of [
		[390, 844],
		[1440, 900],
	]) {
		const { context, page } = await open({ w, h, javaScript: false })
		await page.waitForTimeout(2500)
		const m = await page.evaluate(() => {
			const hidden = []
			for (const element of document.querySelectorAll(
				'main *, .site-bar *, footer *',
			)) {
				const s = getComputedStyle(element)
				const r = element.getBoundingClientRect()
				if (
					r.width === 0 ||
					r.height === 0 ||
					element.closest(
						'[aria-hidden="true"], .sr-only, .site-skip, .site-product-panel, .site-scrim-more',
					)
				)
					continue
				if (s.visibility === 'hidden' || parseFloat(s.opacity) < 0.99)
					hidden.push(
						`${element.tagName.toLowerCase()}.${String(element.className).split(' ')[0]} "${(element.textContent ?? '').trim().slice(0, 24)}"`,
					)
			}
			return { hidden, sw: document.documentElement.scrollWidth }
		})
		await page.screenshot({ path: `${folder}/en-${w}-nojs.png` })
		console.log(
			`${w} without JavaScript: ${m.sw > w ? 'OVERFLOW' : 'no overflow'}; hidden or see-through: ${m.hidden.length}`,
		)
		for (const line of m.hidden.slice(0, 10)) console.log('   ', line)
		await context.close()
	}
}

parts.net = async () => {
	const [w, h] = [390, 844]
	const { context, page } = await open({ w, h })
	const requests = []
	let y = 0
	page.on('request', request => {
		const url = new URL(request.url())
		if (url.hostname !== host) return
		const headers = request.headers()
		requests.push({
			y,
			type: request.resourceType(),
			path: url.pathname + (url.searchParams.has('_rsc') ? '?_rsc' : ''),
			rsc: headers.rsc === '1' || url.searchParams.has('_rsc'),
		})
	})
	await page.waitForTimeout(6000)
	const atLoad = requests.length
	const since = await page.evaluate(() => performance.now())
	const max = await page.evaluate(
		() => document.documentElement.scrollHeight - innerHeight,
	)
	for (y = 0; y <= max; y += 300) {
		await page.evaluate(top => scrollTo(0, top), y)
		await page.waitForTimeout(250)
	}
	await page.waitForTimeout(2000)
	const later = requests.slice(atLoad)
	const resources = await page.evaluate(
		after =>
			performance
				.getEntriesByType('resource')
				.filter(entry => entry.startTime > after)
				.map(entry => ({
					path: new URL(entry.name).pathname,
					bytes: entry.encodedBodySize,
				})),
		since,
	)
	const kb = list => Math.round(list.reduce((n, e) => n + e.bytes, 0) / 1024)
	console.log(
		`${w}x${h}: ${atLoad} requests at load; scrolling, ${later.length} requests, ${kb(resources)} KB compressed`,
	)
	const routes = later.filter(request => request.rsc)
	console.log(
		`   pages prefetched while scrolling: ${routes.length ? [...new Set(routes.map(r => r.path))].join(', ') : 'none'}`,
	)
	for (const request of later.filter(r =>
		['media', 'image', 'script', 'stylesheet'].includes(r.type),
	))
		console.log(
			`   y=${request.y} (bottom ${request.y + h}) ${request.type} ${request.path.slice(-60)}`,
		)
	await context.close()
}

parts.trace = async () => {
	const label = args.label ?? run
	const context = await browser.newContext({
		viewport: { width: 412, height: 823 },
		deviceScaleFactor: 1.75,
		isMobile: true,
		hasTouch: true,
		colorScheme: 'dark',
	})
	await context.addCookies([
		{ name: 'ss-site-preview', value: '1', domain: host, path: '/' },
	])
	const page = await context.newPage()
	const cdp = await context.newCDPSession(page)
	await cdp.send('Emulation.setCPUThrottlingRate', { rate: 4 })
	await browser.startTracing(page, {
		categories: [
			'devtools.timeline',
			'disabled-by-default-devtools.timeline',
			'v8.execute',
			'loading',
		],
	})
	await page.goto(base + '/', { waitUntil: 'load', timeout: 120000 })
	await page.waitForTimeout(9000)
	const trace = JSON.parse((await browser.stopTracing()).toString())
	await context.close()
	const events = trace.traceEvents ?? trace
	const busy = new Map()
	for (const e of events)
		if (e.name === 'RunTask' && e.dur)
			busy.set(
				`${e.pid}:${e.tid}`,
				(busy.get(`${e.pid}:${e.tid}`) ?? 0) + e.dur,
			)
	const main = [...busy.entries()].sort((a, b) => b[1] - a[1])[0][0]
	const own = events.filter(
		e => `${e.pid}:${e.tid}` === main && e.ph === 'X' && e.dur,
	)
	const start =
		events.find(
			e => e.name === 'navigationStart' && `${e.pid}:${e.tid}` === main,
		) ?? own[0]
	const ms = us => Math.round(us / 1000)
	const sum = name =>
		own.filter(e => e.name === name).reduce((n, e) => n + e.dur, 0)
	const count = name => own.filter(e => e.name === name).length
	const long = own.filter(e => e.name === 'RunTask' && e.dur > 50000)
	const blocking = long.reduce((n, e) => n + e.dur - 50000, 0)
	console.log(
		`${label}: blocking ${ms(blocking)} ms in ${long.length} long tasks | style ${ms(sum('UpdateLayoutTree'))} ms (${count('UpdateLayoutTree')}) | layout ${ms(sum('Layout'))} ms (${count('Layout')}) | paint ${ms(sum('Paint'))} ms | script ${ms(sum('EvaluateScript') + sum('FunctionCall') + sum('TimerFire') + sum('FireAnimationFrame'))} ms`,
	)
	for (const task of long.sort((a, b) => a.ts - b.ts).slice(0, 10)) {
		const inside = own.filter(
			e => e !== task && e.ts >= task.ts && e.ts + e.dur <= task.ts + task.dur,
		)
		const share = {}
		for (const e of inside)
			if (
				[
					'UpdateLayoutTree',
					'Layout',
					'Paint',
					'EvaluateScript',
					'FunctionCall',
					'ParseHTML',
				].includes(e.name)
			)
				share[e.name] = (share[e.name] ?? 0) + e.dur
		console.log(
			`   @${ms(task.ts - start.ts)} ms +${ms(task.dur)}: ${Object.entries(
				share,
			)
				.sort((a, b) => b[1] - a[1])
				.slice(0, 4)
				.map(([name, dur]) => `${name} ${ms(dur)}`)
				.join(', ')}`,
		)
	}
}

parts.spill = async () => {
	for (const locale of ['en', 'es'])
		for (const [w, h] of [
			[390, 844],
			[768, 1024],
			[1440, 900],
		]) {
			const { context, page } = await open({ w, h, locale })
			await page.evaluate(() => document.fonts.ready)
			const total = await page.evaluate(
				() => document.documentElement.scrollHeight,
			)
			const found = {}
			for (let y = 0; y < total; y += 120) {
				await page.evaluate(top => scrollTo(0, top), y)
				await settle(page)
				const rows = await page.evaluate(() => {
					const list = []
					const sections = [
						...document.querySelectorAll('main > :not(.site-night)'),
						document.querySelector('.site > footer'),
					]
					for (const section of sections) {
						const s = section.getBoundingClientRect()
						if (s.bottom < -innerHeight || s.top > 2 * innerHeight) continue
						const key =
							section.getAttribute('aria-labelledby') || section.className
						for (const element of section.querySelectorAll('*')) {
							const style = getComputedStyle(element)
							if (style.display === 'none' || style.visibility === 'hidden')
								continue
							const r = element.getBoundingClientRect()
							if (r.width === 0 || r.height === 0) continue
							const above = s.top - r.top
							const below = r.bottom - s.bottom
							if (above > 1 || below > 1)
								list.push([
									key,
									`${element.tagName.toLowerCase()}.${[...element.classList].slice(0, 3).join('.')}`,
									Math.round(above),
									Math.round(below),
								])
						}
					}
					return list
				})
				for (const [key, name, above, below] of rows) {
					const id = `${key} | ${name}`
					found[id] ??= [-Infinity, -Infinity]
					found[id][0] = Math.max(found[id][0], above)
					found[id][1] = Math.max(found[id][1], below)
				}
			}
			const list = Object.entries(found)
			console.log(
				`${locale} ${w}x${h}: ${list.length ? `${list.length} outside their section (px above / below, the worst while scrolling)` : 'nothing outside its section'}`,
			)
			for (const [id, [above, below]] of list)
				console.log(
					`   ${String(above).padStart(5)} ${String(below).padStart(5)}  ${id}`,
				)
			await context.close()
		}
}

parts.anchors = async () => {
	const where = (page, hash) =>
		page.evaluate(id => {
			const target = document.getElementById(id.slice(1))
			const r = target?.getBoundingClientRect()
			return {
				found: Boolean(target),
				top: r ? Math.round(r.top) : null,
				scrollY: Math.round(scrollY),
				open: target?.closest('[data-state]')?.getAttribute('data-state'),
			}
		}, hash)
	const place = m =>
		m.found
			? `target ${m.top}px from the top (scrolled ${m.scrollY})${m.open ? `, ${m.open}` : ''}`
			: 'NO TARGET'
	// Back up to the top: each section above renders on the way, and nothing
	// on screen may move when it does.
	const backUp = async page => {
		await page.evaluate(() => {
			window.__m.cls = 0
			window.__m.shifts = []
		})
		await page.evaluate(async () => {
			const step = Math.round(innerHeight * 0.8)
			while (scrollY > 0) {
				scrollBy(0, -step)
				await new Promise(done => setTimeout(done, 350))
			}
			await new Promise(done => setTimeout(done, 800))
		})
		const up = await page.evaluate(() => window.__m)
		return `CLS scrolling back up ${up.cls.toFixed(4)} (${up.shifts.length} shifts)${worst(
			up.shifts,
		)
			.map(line => `\n     ${line}`)
			.join('')}`
	}
	for (const [w, h] of [
		[390, 844],
		[1440, 900],
	]) {
		for (const hash of ['#questions', '#install']) {
			const { context, page } = await open({ w, h, path: `/${hash}` })
			await page.waitForTimeout(3000)
			const m = await where(page, hash)
			console.log(`${w} /${hash}: ${place(m)}; ${await backUp(page)}`)
			await context.close()
		}
		// A reload below the top: the browser puts the visitor back there.
		{
			const { context, page } = await open({ w, h })
			await page.waitForTimeout(2000)
			await page.evaluate(() =>
				document.getElementById('plans')?.scrollIntoView(),
			)
			await page.waitForTimeout(1000)
			await page.reload({ waitUntil: 'load' })
			await page.waitForTimeout(3000)
			const at = await page.evaluate(() => Math.round(scrollY))
			console.log(`${w} reload at Plans: back at ${at}; ${await backUp(page)}`)
			await context.close()
		}
		// From another site page to a section: Next scrolls there itself.
		{
			const { context, page } = await open({ w, h, path: '/features' })
			await page.waitForTimeout(2000)
			await page.click('.site-footer a[href="/#questions"]')
			await page.waitForURL(/\/#questions$/)
			await page.waitForTimeout(3000)
			const m = await where(page, '#questions')
			console.log(
				`${w} /features to /#questions: ${place(m)}; ${await backUp(page)}`,
			)
			await context.close()
		}
	}
}

parts.compare = async () => {
	const sharp = require('sharp')
	const against = args.against
	if (!against) throw new Error('compare needs --against=<run>')
	const read = file =>
		sharp(file).removeAlpha().raw().toBuffer({ resolveWithObject: true })
	// A row differs when one of its pixels moved more than 24 over R+G+B.
	const differ = (a, ya, b, yb) => {
		const width = a.info.width * 3
		const ra = ya * width
		const rb = yb * width
		for (let x = 0; x < width; x += 3) {
			const d =
				Math.abs(a.data[ra + x] - b.data[rb + x]) +
				Math.abs(a.data[ra + x + 1] - b.data[rb + x + 1]) +
				Math.abs(a.data[ra + x + 2] - b.data[rb + x + 2])
			if (d > 24) return true
		}
		return false
	}
	const bands = rows => {
		const list = []
		for (const y of rows) {
			const last = list.at(-1)
			if (last && y - last[1] <= 6) last[1] = y
			else list.push([y, y])
		}
		return list.map(([y0, y1]) => `${y0}-${y1}`).join(', ')
	}
	for (const folder of ['site', 'public', 'hero']) {
		const before = `docs/ui-pass/capturas/${against}/${folder}`
		const after = `docs/ui-pass/capturas/${run}/${folder}`
		if (!existsSync(before) || !existsSync(after)) continue
		for (const file of readdirSync(after)) {
			if (!file.endsWith('.png') || !existsSync(`${before}/${file}`)) continue
			// Footage keeps playing with motion on: only still captures compare.
			if (folder === 'hero' && !file.includes('-reduce')) continue
			const [a, b] = await Promise.all([
				read(`${before}/${file}`),
				read(`${after}/${file}`),
			])
			if (a.info.width !== b.info.width) {
				console.log(
					`${folder}/${file}: width ${a.info.width} vs ${b.info.width}`,
				)
				continue
			}
			const ha = a.info.height
			const hb = b.info.height
			let top = 0
			while (top < Math.min(ha, hb) && !differ(a, top, b, top)) top += 1
			const rows = []
			for (let y = top; y < ha; y += 1) {
				const yb = y + hb - ha
				if (yb < top || yb >= hb || differ(a, y, b, yb)) rows.push(y)
			}
			console.log(
				`${folder}/${file}: ${ha === hb ? `height ${ha}` : `height ${ha} -> ${hb}`}; ${rows.length ? `rows that differ (before's y, aligned from the bottom below ${top}): ${bands(rows)}` : 'identical'}`,
			)
		}
	}
}

if (!parts[part]) {
	console.log(`parts: ${Object.keys(parts).join(', ')}`)
	process.exitCode = 1
} else await parts[part]()
await browser?.close()
