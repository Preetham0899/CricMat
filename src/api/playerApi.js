const HOST = 'cricket-live-line-advance.p.rapidapi.com';
const API_KEY = '6a07ce5390mshba530be110f9e56p1caaeajsn8fa44f5bb622';

export async function fetchPlayerStats(playerId) {
  const url = `https://${HOST}/players/${playerId}/stats`;
  const controller = new AbortController();
  const t = setTimeout(() => controller.abort(), 12000); // 12s timeout

  try {
    const res = await fetch(url, {
      method: 'GET',
      headers: {
        'x-rapidapi-host': HOST,
        'x-rapidapi-key': API_KEY,
      },
      signal: controller.signal,
    });

    if (!res.ok) {
      const text = await res.text().catch(() => '');
      throw new Error(`HTTP ${res.status}${text ? ` - ${text}` : ''}`);
    }

    return await res.json();
  } catch (err) {
    if (err.name === 'AbortError') {
      throw new Error('Request timed out (12s). Try again or check network/quota.');
    }
    throw err;
  } finally {
    clearTimeout(t);
  }
}
