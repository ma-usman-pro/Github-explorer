import { createContext, useContext } from 'react'
import { useLocalStorage } from '../hooks/useLocalStorage'

const FavoritesContext = createContext(null)

export function FavoritesProvider({ children }) {
  const [favoriteProfiles, setFavoriteProfiles] = useLocalStorage('repo-atlas-fav-profiles', [])
  const [favoriteRepos, setFavoriteRepos] = useLocalStorage('repo-atlas-fav-repos', [])
  const [recentSearches, setRecentSearches] = useLocalStorage('repo-atlas-recent', [])

  const toggleFavoriteProfile = (login) => {
    setFavoriteProfiles((prev) =>
      prev.includes(login) ? prev.filter((l) => l !== login) : [login, ...prev].slice(0, 20)
    )
  }

  const toggleFavoriteRepo = (fullName) => {
    setFavoriteRepos((prev) =>
      prev.includes(fullName) ? prev.filter((f) => f !== fullName) : [fullName, ...prev].slice(0, 50)
    )
  }

  const pushRecentSearch = (username) => {
    setRecentSearches((prev) => [username, ...prev.filter((u) => u.toLowerCase() !== username.toLowerCase())].slice(0, 6))
  }

  const clearRecentSearches = () => setRecentSearches([])

  return (
    <FavoritesContext.Provider
      value={{
        favoriteProfiles,
        favoriteRepos,
        recentSearches,
        toggleFavoriteProfile,
        toggleFavoriteRepo,
        pushRecentSearch,
        clearRecentSearches,
      }}
    >
      {children}
    </FavoritesContext.Provider>
  )
}

export function useFavorites() {
  const ctx = useContext(FavoritesContext)
  if (!ctx) throw new Error('useFavorites must be used within FavoritesProvider')
  return ctx
}
