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

export { routes, protectedRoutes, baseURL, i18n, i18nOptions };
