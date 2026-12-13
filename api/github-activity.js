const GITHUB_USERNAME = 'tanujexe';
const CACHE_TTL_MS = 5 * 60 * 1000; // 5 minutes

function getCache() {
  if (!globalThis.__ghContribCache) {
    globalThis.__ghContribCache = { data: null, expiresAt: 0 };
  }
  return globalThis.__ghContribCache;
}

const CONTRIBUTION_QUERY = `
  query ($login: String!) {
    user(login: $login) {
      contributionsCollection {
        contributionCalendar {
          totalContributions
          weeks {
            contributionDays {
              date
              contributionCount
              contributionLevel
            }
          }
        }
      }
    }
  }
`;

export default async function handler(req, res) {
  if (req.method !== 'GET') {
    res.setHeader('Allow', 'GET');
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const cache = getCache();
  const now = Date.now();
  if (cache.data && now < cache.expiresAt) {
    res.setHeader('Cache-Control', 'public, s-maxage=300, stale-while-revalidate=600');
    return res.status(200).json({ ...cache.data, cached: true });
  }

  const token = process.env.GITHUB_TOKEN;
  if (!token) {
    return res.status(500).json({
      error: 'GitHub token is not configured on the server.',
    });
  }

  try {
    const ghRes = await fetch('https://api.github.com/graphql', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${token}`,
        'Content-Type': 'application/json',
        'User-Agent': 'tanujexe-portfolio',
      },
      body: JSON.stringify({
        query: CONTRIBUTION_QUERY,
        variables: { login: GITHUB_USERNAME },
      }),
    });

    if (ghRes.status === 403 || ghRes.status === 429) {
      return res.status(429).json({
        error: 'GitHub API rate limit reached. Please try again shortly.',
      });
    }

    if (!ghRes.ok) {
      return res.status(ghRes.status).json({
        error: `Unable to fetch GitHub contributions (status ${ghRes.status}).`,
      });
    }

    const json = await ghRes.json();
    if (Array.isArray(json?.errors) && json.errors.length > 0) {
      return res.status(502).json({
        error: json.errors[0]?.message || 'GitHub GraphQL error.',
      });
    }

    const calendar = json?.data?.user?.contributionsCollection?.contributionCalendar;
    if (!calendar) {
      return res.status(404).json({ error: 'GitHub contribution calendar not found.' });
    }

    const payload = {
      username: GITHUB_USERNAME,
      profileUrl: `https://github.com/${GITHUB_USERNAME}`,
      totalContributions: calendar.totalContributions ?? 0,
      weeks: Array.isArray(calendar.weeks) ? calendar.weeks : [],
      fetchedAt: new Date().toISOString(),
    };

    cache.data = payload;
    cache.expiresAt = now + CACHE_TTL_MS;

    res.setHeader('Cache-Control', 'public, s-maxage=300, stale-while-revalidate=600');
    return res.status(200).json(payload);
  } catch {
    return res.status(500).json({
      error: 'Failed to load GitHub contribution calendar.',
    });
  }
}
