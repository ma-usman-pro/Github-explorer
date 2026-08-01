import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Navbar from '../../components/Navbar/Navbar.jsx'
import Hero from '../../components/Hero/Hero.jsx'
import FeatureSection from '../../components/Hero/FeatureSection.jsx'
import Footer from '../../components/Footer/Footer.jsx'
import ScrollToTop from '../../components/ScrollToTop/ScrollToTop.jsx'
import { useFavorites } from '../../context/FavoritesContext.jsx'

export default function Home() {
  const [query, setQuery] = useState('')
  const navigate = useNavigate()
  const { recentSearches, clearRecentSearches } = useFavorites()

  const handleSubmit = (value) => {
    const clean = value.trim()
    if (!clean) return
    navigate(`/${clean}`)
  }

  return (
    <>
      <Navbar />
      <main>
        <Hero
          value={query}
          onChange={setQuery}
          onSubmit={handleSubmit}
          suggestions={recentSearches}
          onClearSuggestions={clearRecentSearches}
        />
        <FeatureSection />
      </main>
      <Footer />
      <ScrollToTop />
    </>
  )
}
