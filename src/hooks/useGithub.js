import { useCallback, useState } from 'react'
import { fetchAllRepos, fetchUser } from '../services/githubApi'

export function useGithub() {
  const [profile, setProfile] = useState(null)
  const [repos, setRepos] = useState([])
  const [status, setStatus] = useState('idle') // idle | loading | success | error
  const [error, setError] = useState(null)
  const [lastQuery, setLastQuery] = useState('')

  const search = useCallback(async (username) => {
    const clean = username.trim()
    if (!clean) return

    setStatus('loading')
    setError(null)
    setLastQuery(clean)

    try {
      const [userData, repoData] = await Promise.all([
        fetchUser(clean),
        fetchAllRepos(clean),
      ])
      setProfile(userData)
      setRepos(repoData)
      setStatus('success')
    } catch (err) {
      setProfile(null)
      setRepos([])
      setError(err)
      setStatus('error')
    }
  }, [])

  const retry = useCallback(() => {
    if (lastQuery) search(lastQuery)
  }, [lastQuery, search])

  const reset = useCallback(() => {
    setProfile(null)
    setRepos([])
    setStatus('idle')
    setError(null)
    setLastQuery('')
  }, [])

  return { profile, repos, status, error, search, retry, reset, lastQuery }
}
