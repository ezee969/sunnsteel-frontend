import Link from 'next/link'
import { getTranslations } from 'next-intl/server'
import { Fragment } from 'react'

import { headlineRuns, headlineWords } from '@/lib/site/headline-words'

import { HeroPhone } from './hero-phone'
import { HeroVideo } from './hero-video'
import { motionVars } from './site-parts'

/**
 * SITE-01 §12.2: the first viewport. The poster is the LCP element and is
 * always there; the clip crossfades over it once it can play. The text column
 * sits over the footage's dark left side, the live-session phone stands on the
 * hero's lower edge. The scrim is baked into the footage (§33.4); higher
 * contrast adds the rest of the way to 0.75 here.
 *
 * The text comes first in the document, so the pause control follows the
 * hero's action in the tab order (§33.7); its z-index, not its place, keeps
 * it over the footage.
 */
export async function SiteHero() {
	const t = await getTranslations('site.hero')
	const words = headlineWords(t.raw('headline') as string)
	const word = (index: number) => (
		<span className="site-w" style={motionVars({ '--i': index })}>
			<span>
				{words[index].map((segment, part) =>
					segment.marked ? (
						<mark key={part}>{segment.text}</mark>
					) : (
						<Fragment key={part}>{segment.text}</Fragment>
					),
				)}
			</span>
		</span>
	)
	return (
		<section className="site-hero">
			<div id="content" className="site-hero-text">
				{/* Each word behind its own mask, rising in turn at first paint
				    (plan §12.2); read as one sentence. Each sentence starts its
				    line and the brand keeps the word before it (§33.3, lote 9). */}
				<h1 className="type-site-display">
					{headlineRuns(words).map((run, index, runs) => (
						<Fragment key={run.words[0]}>
							{run.words.length > 1 ? (
								<span className="whitespace-nowrap">
									{run.words.map((each, place) => (
										<Fragment key={each}>
											{place > 0 ? ' ' : null}
											{word(each)}
										</Fragment>
									))}
								</span>
							) : (
								word(run.words[0])
							)}
							{index < runs.length - 1 ? ' ' : null}
							{run.breakAfter ? <br /> : null}
						</Fragment>
					))}
				</h1>
				<p className="type-site-lead site-lead">{t('subline')}</p>
				{/* One action (the owner, 2026-11-22): Sign in lives in the bar,
				    and the bar's own Start free waits until this one has scrolled
				    away (`data-hero-cta`, read by the motion runtime). */}
				<div className="site-actions">
					<Link
						prefetch={false}
						href="/signup"
						data-hero-cta=""
						className="site-filled site-filled-hero site-filled-accent"
					>
						{t('createAccount')}
					</Link>
				</div>
			</div>
			<picture>
				<source
					media="(max-width: 767px)"
					type="image/avif"
					srcSet="/site/video/hero-phone-poster.avif"
				/>
				<source
					media="(max-width: 767px)"
					type="image/webp"
					srcSet="/site/video/hero-phone-poster.webp"
				/>
				<source
					type="image/avif"
					srcSet="/site/video/hero-desktop-poster.avif"
				/>
				{/* One pixel shorter than the hero, on purpose: from 768 the hero
				    fills the viewport, and Chrome passes over an image exactly the
				    viewport's size as a background, so the clip, then the
				    headline, became the Largest Contentful Paint (ui-pass lote 9).
				    The video is shorter still (hero-video.tsx). Decoded with the
				    frame (`sync`): with the sections below no longer drawn at
				    load, the first frame often came before an `async` decode
				    finished, so the headline painted alone and the picture a frame
				    later (lote 9). */}
				<img
					src="/site/video/hero-desktop-poster.webp"
					alt=""
					fetchPriority="high"
					decoding="sync"
					className="absolute inset-x-0 top-0 h-[calc(100%-1px)] w-full object-cover"
				/>
			</picture>
			<HeroVideo pauseLabel={t('pauseVideo')} playLabel={t('playVideo')} />
			<div aria-hidden="true" className="site-scrim-more" />
			<HeroPhone />
		</section>
	)
}
