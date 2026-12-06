// Month spans the way LinkedIn counts them: both the first and the last month.
const MONTHS = ['jan', 'feb', 'mar', 'apr', 'may', 'jun', 'jul', 'aug', 'sep', 'oct', 'nov', 'dec'];

type YM = { y: number; m: number };

function parseMonth(s: string): YM {
    if (/present/i.test(s)) {
        const d = new Date();
        return { y: d.getFullYear(), m: d.getMonth() };
    }
    const [mon, yr] = s.trim().split(/\s+/);
    return { y: Number(yr), m: Math.max(0, MONTHS.indexOf(mon.slice(0, 3).toLowerCase())) };
}

export function monthsIn(timeframe: string) {
    const [a, b = a] = timeframe.split(/\s+[–—-]\s+/);
    const start = parseMonth(a);
    const end = parseMonth(b);
    return end.y * 12 + end.m - (start.y * 12 + start.m) + 1;
}

export function formatDuration(months: number) {
    const y = Math.floor(months / 12);
    const m = months % 12;
    const parts: string[] = [];
    if (y) parts.push(`${y} yr${y > 1 ? 's' : ''}`);
    if (m) parts.push(`${m} mo${m > 1 ? 's' : ''}`);
    return parts.join(' ') || '1 mo';
}

export const tidy = (timeframe: string) => timeframe.replace(/\s+[–—-]\s+/, ' – ');
