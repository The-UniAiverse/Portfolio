// Light/dark theme for the light pages (Academy, Work). Light is the default; a choice made with the toggle is remembered.
// The attribute only changes the a-* colour tokens (app/globals.css), so the dark deck pages look the same.

export type Theme = 'light' | 'dark'

export const THEME_KEY = 'ua-theme'

/** Inline script for the root layout: sets <html data-theme> before first paint, so there is no flash. */
export const THEME_SCRIPT = `try{document.documentElement.dataset.theme=localStorage.getItem('${THEME_KEY}')==='dark'?'dark':'light'}catch(e){document.documentElement.dataset.theme='light'}`
