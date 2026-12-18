/**
 * ui-pass lote 18: put focus back on `target` when it was lost, as when the
 * control a dialog returned it to was disabled at that moment and the browser
 * dropped it on the page's body: the next Tab would start from the top of the
 * page. Focus the member moved anywhere else is left where it is. Returns
 * whether it moved.
 */
export function returnLostFocus(
	target: { focus: () => void } | null,
	doc: Pick<Document, 'activeElement' | 'body'> = document,
): boolean {
	const active = doc.activeElement
	if (!target || (active && active !== doc.body)) return false
	target.focus()
	return true
}
