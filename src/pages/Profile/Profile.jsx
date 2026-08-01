import { useEffect, useRef } from 'react'
import { useParams, useNavigate, Link } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import Navbar from '../../components/Navbar/Navbar.jsx'
import Footer from '../../components/Footer/Footer.jsx'
import ScrollToTop from '../../components/ScrollToTop/ScrollToTop.jsx'
import ProfileCard from '../../components/ProfileCard/ProfileCard.jsx'
import RepositoryGrid from '../../components/RepositoryGrid/RepositoryGrid.jsx'
import ErrorState from '../../components/ErrorState/ErrorState.jsx'
import { ProfileSkeleton, RepoGridSkeleton } from '../../components/LoadingSkeleton/LoadingSkeleton.jsx'
import { useGithub } from '../../hooks/useGithub.js'
import { useFavorites } from '../../context/FavoritesContext.jsx'

export default function Profile() {
  const { username } = useParams()
  const navigate = useNavigate()
  const { profile, repos, status, error, search, retry } = useGithub()
  const { pushRecentSearch } = useFavorites()
  const lastSearched = useRef(null)

  useEffect(() => {
    if (username && username !== lastSearched.current) {
      lastSearched.current = username
      search(username)
    }
  }, [username, search])

  useEffect(() => {
    if (status === 'success' && profile) {
      pushRecentSearch(profile.login)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [status, profile])

  return (
    <>
      <Navbar />
      <main className="px-4 pt-8 pb-16">
        <div className="mx-auto max-w-5xl">
          <button
            onClick={() => navigate('/')}
            className="mb-6 inline-flex items-center gap-1.5 text-sm font-medium text-slate-500 dark:text-slate-400 hover:text-indigo-500 transition-colors"
          >
            <ArrowLeft size={15} /> Back to search
          </button>

          {status === 'loading' && (
            <div className="space-y-8">
              <ProfileSkeleton />
              <RepoGridSkeleton />
            </div>
          )}

          {status === 'error' && (
            <div className="py-8">
              <ErrorState error={error} onRetry={retry} />
              <p className="text-center mt-6 text-sm text-slate-400">
                or <Link to="/" className="text-indigo-500 hover:underline">search a different username</Link>
              </p>
            </div>
          )}

          {status === 'success' && profile && (
            <div className="space-y-8">
              <ProfileCard profile={profile} />
              <RepositoryGrid repos={repos} />
            </div>
          )}
        </div>
      </main>
      <Footer />
      <ScrollToTop />
    </>
  )
}
