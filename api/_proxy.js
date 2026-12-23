// Shared upstream proxy helper. Only fixed public data URLs are fetched.
export async function proxy(res, url, contentType) {
  try {
    const r = await fetch(url, { headers: { "user-agent": "global-situation-earth/1.0" } });
    if (!r.ok) return res.status(502).json({ error: "upstream " + r.status });
    const body = await r.text();
    res.setHeader("content-type", contentType);
    res.setHeader("cache-control", "public, s-maxage=600, stale-while-revalidate=1800");
    return res.status(200).send(body);
  } catch (e) {
    return res.status(502).json({ error: String(e && e.message || e) });
  }
}
