// Cloudflare Worker: статичні файли з assets, службові файли з правильним Content-Type,
// відео шматками (Range → 206): без цього Safari на iPhone відео не програє,
// а самі static assets на Range відповідають 200 з повним файлом.
const TYPES = {
  '/sitemap.xml': 'application/xml; charset=utf-8',
  '/robots.txt': 'text/plain; charset=utf-8',
  '/llms.txt': 'text/plain; charset=utf-8',
  '/llms-full.txt': 'text/plain; charset=utf-8',
};

async function video(request, env) {
  const range = request.headers.get('Range');
  const headers = new Headers(request.headers);
  headers.delete('Range');
  const res = await env.ASSETS.fetch(new Request(request.url, { method: request.method, headers }));
  const h = new Headers(res.headers);
  h.set('Accept-Ranges', 'bytes');
  if (request.method !== 'GET' || res.status !== 200 || !range) {
    return new Response(res.body, { status: res.status, headers: h });
  }
  const buf = await res.arrayBuffer();
  const size = buf.byteLength;
  const m = /^bytes=(\d*)-(\d*)$/.exec(range.trim());
  if (!m || (!m[1] && !m[2])) return new Response(buf, { status: 200, headers: h }); // незрозумілий Range ігноруємо
  let start, end;
  if (m[1] === '') { start = Math.max(0, size - Number(m[2])); end = size - 1; }
  else { start = Number(m[1]); end = m[2] === '' ? size - 1 : Math.min(Number(m[2]), size - 1); }
  if (start > end || start >= size) {
    h.set('Content-Range', `bytes */${size}`);
    h.delete('Content-Length');
    return new Response(null, { status: 416, headers: h });
  }
  h.set('Content-Range', `bytes ${start}-${end}/${size}`);
  h.set('Content-Length', String(end - start + 1));
  return new Response(buf.slice(start, end + 1), { status: 206, headers: h });
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.pathname.startsWith('/assets/video/')) return video(request, env);
    const res = await env.ASSETS.fetch(request);
    const type = TYPES[url.pathname];
    if (!type || !res.ok) return res;
    const h = new Headers(res.headers);
    h.set('Content-Type', type);
    h.set('Cache-Control', 'public, max-age=3600');
    return new Response(res.body, { status: res.status, headers: h });
  },
};
