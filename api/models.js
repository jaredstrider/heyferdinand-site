// The names of AI models on the home page, newest first. The database makes the list (app: migration 0508, site_models)
// from the model research that runs every hour. The key below is the public one that our web app also sends to browsers.
// Kept for ten minutes. When the list cannot be read, the page keeps the names that are written in index.html.
export const config = { runtime: 'edge' };
const URL_ = 'https://ugjefntptgncvhvlmdpr.supabase.co/rest/v1/rpc/site_models';
const KEY = 'sb_publishable_mJaloA9gMQFvqANGkvybCQ_5RI8qM6R';
const send = (body, status, cache) => new Response(JSON.stringify(body), { status, headers: { 'content-type': 'application/json', 'cache-control': cache, 'x-robots-tag': 'noindex' } });
export default async function handler() {
  try {
    const r = await fetch(URL_, { method: 'POST', headers: { apikey: KEY, 'content-type': 'application/json' }, body: '{}', signal: AbortSignal.timeout(5000) });
    const names = r.ok ? await r.json() : null;
    if (Array.isArray(names) && names.length >= 5) return send({ names }, 200, 'public, max-age=0, s-maxage=600');
  } catch { /* the page keeps its own names */ }
  return send({ names: [] }, 503, 'no-store');
}
