import { notFound } from 'next/navigation';

/** Any path no page claims: hand it to the locale's not-found page, inside the site's chrome. */
export default function CatchAll() {
    notFound();
}
