/**
 * SITE-01 §12.2: the landing headline as words, so each can rise from its own
 * mask at first paint. The message marks its carved word with `<mark>` (one
 * or more words); every word keeps the parts of it that are marked, and its
 * punctuation stays with it, so "<mark>Sunnsteel</mark>." is one word.
 */
export interface HeadlineSegment {
	text: string
	marked: boolean
}

export function headlineWords(source: string): HeadlineSegment[][] {
	let marked = false
	return source
		.split(' ')
		.filter(word => word.length > 0)
		.map(word => {
			const segments: HeadlineSegment[] = []
			for (const [index, text] of word.split(/<\/?mark>/).entries()) {
				// Every tag the split passed toggles the mark.
				if (index > 0) marked = !marked
				if (text) segments.push({ text, marked })
			}
			return segments
		})
}

/**
 * The words of one run stay on one line; a run ending a sentence is followed
 * by a line break, unless it ends the headline.
 */
export interface HeadlineRun {
	words: number[]
	breakAfter: boolean
}

const endsSentence = (word: HeadlineSegment[]) =>
	/[.!?]$/.test(word.at(-1)?.text ?? '')

/**
 * Ui-pass lote 9 (the owner's 2b, design system §33.3): the landing headline
 * starts each sentence on its own line, and the word before the mark goes
 * with it, so the brand never stands alone ("to SUNNSTEEL."). Runs index
 * into `headlineWords`' result, in order; every word is in exactly one.
 */
export function headlineRuns(words: HeadlineSegment[][]): HeadlineRun[] {
	const firstMarked = words.findIndex(word =>
		word.some(segment => segment.marked),
	)
	const runs: HeadlineRun[] = []
	for (let index = 0; index < words.length; index += 1) {
		const run = [index]
		if (index === firstMarked - 1 && !endsSentence(words[index])) {
			run.push(index + 1)
			index += 1
		}
		const last = run[run.length - 1]
		runs.push({
			words: run,
			breakAfter: last < words.length - 1 && endsSentence(words[last]),
		})
	}
	return runs
}
