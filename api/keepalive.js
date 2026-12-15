const SUPABASE_URL = 'https://fzeizdeovbsslmkhgbfl.supabase.co';
const SUPABASE_KEY = 'sb_publishable_-cC76ikakA2mTdRZdtXjmw_dEbm-T_i';

module.exports = async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store');
  if (req.method !== 'GET') {
    res.setHeader('Allow', 'GET');
    return res.status(405).json({ error: 'method_not_allowed' });
  }
  try {
    const r = await fetch(`${SUPABASE_URL}/rest/v1/categories?select=id&limit=1`, {
      headers: { apikey: SUPABASE_KEY },
      signal: AbortSignal.timeout(8000),
    });
    if (!r.ok) return res.status(503).json({ ok: false, status: r.status });
    return res.status(200).json({ ok: true, timestamp: new Date().toISOString() });
  } catch {
    return res.status(503).json({ ok: false, error: 'unavailable' });
  }
};
