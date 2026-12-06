export const THEME_KEY = 'dg-theme';
export const ENTERED_KEY = 'dg-entered';

/** The page's background (--background in globals.css), for the browser's bars. */
export const BAR = { light: '#fbfbfc', dark: '#08090a' };

/**
 * Inline, render-blocking <head> script: the stored theme (else the system's) on
 * <html data-theme> before first paint, and the entrance turned off after the first visit
 * of the session.
 */
export function headScript(): string {
    return (
        '(function(){try{' +
        `var t=localStorage.getItem(${JSON.stringify(THEME_KEY)});` +
        'if(t!=="light"&&t!=="dark")t=matchMedia("(prefers-color-scheme: light)").matches?"light":"dark";' +
        'var d=document.documentElement;d.setAttribute("data-theme",t);d.style.colorScheme=t;' +
        `document.addEventListener("DOMContentLoaded",function(){var m=document.querySelectorAll('meta[name="theme-color"]');for(var j=0;j<m.length;j++)m[j].setAttribute("content",t==="dark"?${JSON.stringify(BAR.dark)}:${JSON.stringify(BAR.light)})});` +
        `if(sessionStorage.getItem(${JSON.stringify(ENTERED_KEY)}))d.setAttribute("data-entered","")` +
        '}catch(e){}})()'
    );
}
