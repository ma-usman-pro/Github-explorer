# Repo Atlas — GitHub Repository Explorer

A fast, beautifully designed GitHub Repository Explorer. Search any GitHub username to browse their public profile and repositories, with instant filtering, sorting, favorites, and full light/dark theming.

Built as a portfolio-grade frontend project — a real product, not a tutorial clone.

**Live Demo:** _add your Vercel URL here after deploying_
**Repository:** _add your GitHub repo URL here_

---

## ✨ Features

- 🔍 **Search any GitHub user** — fetches live profile + repository data from the GitHub REST API
- 🪪 **Rich profile card** — avatar, name, bio, followers/following, public repo count, company, location, blog link, profile link
- 🗂️ **Repository grid** — name, description, language, stars, forks, open issues, last updated, visibility, and a direct link to the repo
- ⚡ **Instant in-page repository search**, independent from the username search
- 🎛️ **Language filter** — dynamically generated from the fetched repositories
- ↕️ **Sorting** — Most Stars, Recently Updated, Name A–Z, Name Z–A
- 💀 **Skeleton loading states** — no blank screens, ever
- 🚫 **Friendly error states** — invalid username, offline, and GitHub rate-limit handling, each with a retry action
- 🗃️ **Empty states** — for users with no public repos, and for filters that match nothing
- 🌗 **Light/dark theme**, remembered via `localStorage`
- ⭐ **Favorite profiles & repositories**, recently searched usernames — all persisted locally
- 📋 **Copy-to-clipboard** for profile and repository URLs, with toast confirmations
- ⬆️ **Scroll-to-top** button and a **back-to-search** action
- ⏱️ **Debounced search** to avoid unnecessary API calls
- 📱 **Fully responsive** — mobile, tablet, laptop, desktop
- 🎬 **Framer Motion** throughout — hero entrance, staggered card reveals, page transitions, hover micro-interactions
- ♿ Respects `prefers-reduced-motion`, visible keyboard focus states

## 🧱 Tech Stack

| Layer        | Choice                              |
| ------------ | ------------------------------------ |
| Framework    | React 19 + Vite                      |
| Styling      | Tailwind CSS (v4, CSS-first config)  |
| Routing      | React Router 7                       |
| HTTP client  | Axios                                |
| Animation    | Framer Motion                        |
| Icons        | Lucide React                         |
| Persistence  | `localStorage` (theme, favorites, recent searches) |
| Data source  | GitHub REST API (no backend)         |

## 📁 Folder Structure

```
src/
├─ assets/                  Static images
├─ components/
│  ├─ Navbar/                Sticky nav with theme toggle
│  ├─ Hero/                  Hero + search + feature section
│  ├─ SearchBar/              Reusable search input
│  ├─ ProfileCard/            GitHub profile display
│  ├─ RepositoryCard/         Single repository card
│  ├─ RepositoryGrid/         Grid + in-page search/filter/sort
│  ├─ LanguageFilter/         Language chips
│  ├─ SortDropdown/           Sort control
│  ├─ LoadingSkeleton/        Skeleton loaders
│  ├─ ErrorState/             Error card with retry
│  ├─ EmptyState/             Empty/no-results illustration
│  ├─ Footer/                 Footer
│  └─ ScrollToTop/            Scroll-to-top button
├─ context/
│  ├─ ThemeContext.jsx        Light/dark theme + localStorage
│  ├─ ToastContext.jsx        Toast notifications
│  └─ FavoritesContext.jsx    Favorites + recent searches
├─ hooks/
│  ├─ useGithub.js            Fetch profile + repos, loading/error state
│  ├─ useDebounce.js          Debounce helper
│  └─ useLocalStorage.js      Persisted state helper
├─ pages/
│  ├─ Home/                   Landing page
│  └─ Profile/                Search results page (`/:username`)
├─ services/
│  └─ githubApi.js            Axios client + error normalization
├─ utils/
│  └─ format.js                Number/date/language formatting helpers
├─ App.jsx
└─ main.jsx
```

## 🔌 API Information

Uses the public, unauthenticated [GitHub REST API](https://docs.github.com/en/rest):

- `GET https://api.github.com/users/{username}` — profile
- `GET https://api.github.com/users/{username}/repos` — repositories (paginated, up to 300)

No API key or backend required. Unauthenticated requests are limited to **60 requests/hour per IP** — the app surfaces a dedicated rate-limit error with the reset time if that's hit.

## 🚀 Getting Started

```bash
# Install dependencies
npm install

# Start the dev server
npm run dev

# Build for production
npm run build

# Preview the production build locally
npm run preview
```

Try searching `facebook`, `microsoft`, `vercel`, or `openai` once it's running.

## ☁️ Deployment (Vercel)

This is a static Vite SPA — deploys to Vercel with zero configuration:

1. Push this project to a GitHub repository.
2. Import the repository in [Vercel](https://vercel.com/new).
3. Framework preset: **Vite**. Build command: `npm run build`. Output directory: `dist`.
4. A `vercel.json` rewrite is included so client-side routes like `/microsoft` resolve correctly on refresh.

## 📸 Screenshots

_Add screenshots of the homepage, profile view, and dark mode here._

| Home (Light) | Profile (Dark) |
| ------------- | --------------- |
| _screenshot placeholder_ | _screenshot placeholder_ |

## 📄 License

MIT — feel free to use this as a portfolio piece or starting point.
