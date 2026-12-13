/**
 * ui-pass lote 15 (WCAG 1.4.1): a link inside a sentence is underlined, never
 * told from the text around it by colour alone. That text is ink-2 or ink-3,
 * and the foreground against ink-3 is 2.8:1, under the 3:1 a colour-only
 * link needs. The one class for it. A link that is a whole row, cell or tile
 * is not inside a sentence and does not take it (§34).
 */
export const inlineLink =
	'text-foreground underline underline-offset-4 hover:text-ink-2'
