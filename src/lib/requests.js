/**
 * Sends checkout, business enquiry and custom furniture requests to the Teakasso team.
 *
 * On the live Netlify site each request is stored under Forms in the Netlify dashboard and can be
 * emailed to the team (Netlify > Forms > Notifications). The matching form fields are declared at
 * the bottom of index.html. On a local computer or a preview, nothing is sent.
 */
export const REPLY_TIME = '24–45 hours';

const host = typeof window === 'undefined' ? '' : window.location.hostname;
export const IS_PREVIEW =
  !import.meta.env.PROD ||
  import.meta.env.VITE_PREVIEW === '1' ||
  /^(localhost|127\.0\.0\.1|\[::1\])$/.test(host);

export const makeReference = () =>
  `TK-${new Date().toISOString().slice(2, 10).replace(/-/g, '')}-${Math.floor(1000 + Math.random() * 9000)}`;

export async function sendRequest(formName, fields) {
  if (IS_PREVIEW) {
    await new Promise((r) => setTimeout(r, 500));
    return;
  }
  const res = await fetch('/', {
    method: 'POST',
    signal: AbortSignal.timeout(20000), // a hanging connection ends in a clear message, not an endless wait
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: new URLSearchParams({ 'form-name': formName, ...fields }).toString(),
  });
  if (!res.ok) throw new Error(`Request failed (${res.status})`);
}
