// The visitor's city, for the sky on the home page. Our host works it out from the internet address.
// Nothing is saved or logged here, and the position is rounded to about 10 km.
export const config = { runtime: 'edge' };
export default function handler(req) {
  const h = (n) => req.headers.get('x-vercel-ip-' + n) || '';
  const round = (v) => (v === '' || Number.isNaN(+v) ? null : Math.round(+v * 10) / 10);
  let city = h('city');
  try { city = decodeURIComponent(city); } catch { /* keep it as sent */ }
  return new Response(
    JSON.stringify({ city, lat: round(h('latitude')), lon: round(h('longitude')), tz: h('timezone') }),
    { headers: { 'content-type': 'application/json', 'cache-control': 'private, no-store', 'x-robots-tag': 'noindex' } },
  );
}
