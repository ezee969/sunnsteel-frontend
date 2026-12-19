/** The part of an element this module reads. */
interface FocusedElement {
	closest: (selectors: string) => unknown
}

/**
 * ui-pass lote 18: put focus back on `target` when it was lost: left on the
 * page's body (a control it was on was disabled or removed), or inside a
 * dialog that is closing, which takes it away with it. A dialog with no
 * trigger of its own, like the photo cropper, hands focus back to nothing,
 * and the next Tab would start from the top of the page. Focus the member
 * moved anywhere else is left where it is. Returns whether it moved.
 */
export function returnLostFocus(
	target: { focus: () => void } | null,
	doc: {
		activeElement: FocusedElement | null
		body: unknown
	} = document,
): boolean {
	const active = doc.activeElement
	const lost =
		!active ||
		active === doc.body ||
		Boolean(active.closest('[role="dialog"][data-state="closed"]'))
	if (!target || !lost) return false
	target.focus()
	return true
}
