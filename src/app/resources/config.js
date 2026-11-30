// Canonical production domain. Old domain (dharmikgohil.in) 308-redirects here via next.config.mjs
const baseURL = 'www.dharmikgohil.com'

// Enable localization
const i18n = false;

// Manage localized content in the messages folder
const i18nOptions = {
    locales: ['en'],            // A list of all locales that are supported, e.g. ['en','id']
    defaultLocale: 'en'         // Locale used by default and as a fallback
}

const routes = {
    '/': true,
    '/about': false, // merged into the home page; /about redirects there
    '/work': true,
    '/blog': true,
    '/helpful-stuff': true,
}

// Enable password protection on selected routes
// Set password in pages/api/authenticate.ts
const protectedRoutes = {
    '/work/automate-design-handovers-with-a-figma-to-code-pipeline': true
}

const effects = {
    mask: 'none',
    gradient: { display: false, opacity: 0 },
    dots: { display: true, opacity: 0.12, size: '24' },
    lines: { display: false },
}

const style = {
    theme: 'dark',         // dark | light
    neutral: 'gray',         // sand | gray | slate
    brand: 'violet',       // Premium violet
    accent: 'violet',       // One accent, same as brand
    solid: 'contrast',     // color | contrast
    solidStyle: 'flat',         // quiet buttons, no gloss
    border: 'rounded',      // rounded for modern feel
    surface: 'translucent',  // filled | translucent
    transition: 'micro'         // short feedback only
}

const display = {
    location: false,             // Disabled location display for cleaner header
    time: false              // Disabled time display for cleaner header
}



export { routes, protectedRoutes, effects, style, display, baseURL, i18n, i18nOptions };