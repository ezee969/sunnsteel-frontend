/**
 * Design system §22.3: on a touch width every control takes at least a 44px
 * tap. Below `md` this adds an invisible area, centred on the control and at
 * least 44×44, that catches the tap; the drawn size (36 or 40px, §11.4), the
 * focus ring and the layout do not change. The live workout's set tick did
 * this by hand (`after:-inset-3`); the primitives now do it for every call
 * site. The control is positioned (`relative`) so the area is measured from
 * it; a call site that positions it otherwise (`absolute`) still wins.
 */
export const touchTarget =
	"relative max-md:after:absolute max-md:after:left-1/2 max-md:after:top-1/2 max-md:after:h-[max(100%,2.75rem)] max-md:after:w-[max(100%,2.75rem)] max-md:after:-translate-x-1/2 max-md:after:-translate-y-1/2 max-md:after:content-['']"
