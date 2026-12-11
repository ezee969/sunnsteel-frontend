/**
 * The id of a layout's `<main>`, where `SkipLink` moves focus (ui-pass lote
 * 11). In a module of its own, not the skip link's: a server layout that
 * imported it from a client module would get a client reference, not the
 * string.
 */
export const MAIN_CONTENT_ID = 'main-content'
