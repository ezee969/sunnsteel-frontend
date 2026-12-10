// ui-pass lote 8 (design system §5.1): writes app/styles/font-fallbacks.css,
// the faces each font is drawn in until it arrives, from
// scripts/font-fallbacks.mjs. Run it with
// `node scripts/generate-font-fallbacks.mjs` after changing a font or a
// weight in RootDocument; never hand-edit the output.
import { writeFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'

import { fontFallbackCss } from './font-fallbacks.mjs'

const OUT = fileURLToPath(
	new URL('../app/styles/font-fallbacks.css', import.meta.url),
)

writeFileSync(OUT, fontFallbackCss())
console.log(`Wrote ${OUT}`)
