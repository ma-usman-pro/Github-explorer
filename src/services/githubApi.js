import axios from 'axios'

const BASE_URL = 'https://api.github.com'

const client = axios.create({
  baseURL: BASE_URL,
  headers: {
    Accept: 'application/vnd.github+json',
  },
})

// Central error normalizer so components can render one consistent shape.
function normalizeError(error) {
  if (!error.response) {
    return {
      type: 'network',
      title: "Can't reach GitHub",
      message: 'Check your internet connection and try again.',
    }
  }

  const { status, headers } = error.response

  if (status === 404) {
    return {
      type: 'not-found',
      title: 'User not found',
      message: "That GitHub username doesn't exist. Double-check the spelling and try again.",
    }
  }

  if (status === 403 && headers['x-ratelimit-remaining'] === '0') {
    const resetEpoch = Number(headers['x-ratelimit-reset']) * 1000
    const resetTime = resetEpoch ? new Date(resetEpoch).toLocaleTimeString() : 'a few minutes'
    return {
      type: 'rate-limit',
      title: 'Rate limit reached',
      message: `GitHub's API rate limit was hit. It resets at ${resetTime}.`,
    }
  }

  return {
    type: 'unknown',
    title: 'Something went wrong',
    message: 'GitHub returned an unexpected error. Please try again.',
  }
}

export async function fetchUser(username) {
  try {
    const { data } = await client.get(`/users/${encodeURIComponent(username)}`)
    return data
  } catch (error) {
    throw normalizeError(error)
  }
}

export async function fetchAllRepos(username) {
  try {
    const perPage = 100
    let page = 1
    let all = []
    // Pull up to 300 repos (3 pages) — plenty for a portfolio explorer.
    while (page <= 3) {
      const { data } = await client.get(`/users/${encodeURIComponent(username)}/repos`, {
        params: { per_page: perPage, page, sort: 'updated' },
      })
      all = all.concat(data)
      if (data.length < perPage) break
      page += 1
    }
    return all
  } catch (error) {
    throw normalizeError(error)
  }
}
