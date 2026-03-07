import { useState, useEffect } from 'react'

const UNSPLASH_API_KEY = import.meta.env.VITE_UNSPLASH_KEY || 'DEMO_KEY'
const TRENDING_CATEGORIES = ['Nature', 'Architecture', 'Food', 'Abstract', 'Animals', 'Landscapes']

export default function SearchPanel({ onImageSelect }) {
  const [query, setQuery] = useState('')
  const [results, setResults] = useState([])
  const [loading, setLoading] = useState(false)
  const [isOpen, setIsOpen] = useState(true)
  const [showTrending, setShowTrending] = useState(true)
  const [searchTimeout, setSearchTimeout] = useState(null)
  const [currentPage, setCurrentPage] = useState(1)
  const [hasMore, setHasMore] = useState(false)

  useEffect(() => {
    if (searchTimeout) clearTimeout(searchTimeout)

    if (!query.trim()) {
      setResults([])
      setShowTrending(true)
      setCurrentPage(1)
      return
    }

    setShowTrending(false)
    setLoading(true)

    const timeout = setTimeout(async () => {
      try {
        const response = await fetch(
          `https://api.unsplash.com/search/photos?query=${encodeURIComponent(query)}&per_page=12&page=1&client_id=${UNSPLASH_API_KEY}`
        )
        const data = await response.json()
        setResults(data.results || [])
        setCurrentPage(1)
        setHasMore(data.results && data.results.length === 12)
      } catch (error) {
        console.error('Error fetching images:', error)
        if (UNSPLASH_API_KEY === 'DEMO_KEY') {
          alert('Set VITE_UNSPLASH_KEY in .env to search Unsplash')
        }
      } finally {
        setLoading(false)
      }
    }, 500)

    setSearchTimeout(timeout)

    return () => clearTimeout(timeout)
  }, [query])

  const loadMoreImages = async () => {
    try {
      setLoading(true)
      const nextPage = currentPage + 1
      const response = await fetch(
        `https://api.unsplash.com/search/photos?query=${encodeURIComponent(query)}&per_page=12&page=${nextPage}&client_id=${UNSPLASH_API_KEY}`
      )
      const data = await response.json()
      const newResults = data.results || []
      setResults([...results, ...newResults])
      setCurrentPage(nextPage)
      setHasMore(newResults.length === 12)
    } catch (error) {
      console.error('Error loading more images:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleTrendingClick = (category) => {
    setQuery(category)
  }

  const handleClearSearch = () => {
    setQuery('')
    setResults([])
    setShowTrending(true)
    setCurrentPage(1)
    setHasMore(false)
  }

  const LoadingSkeleton = () => (
    <div className="space-y-3 px-4">
      {[1, 2, 3, 4].map((i) => (
        <div key={i} className="space-y-2">
          <div className="h-24 bg-[#222222] rounded-lg animate-pulse"></div>
          <div className="h-3 bg-[#222222] rounded animate-pulse w-3/4"></div>
        </div>
      ))}
    </div>
  )

  return (
    <div className={`bg-[#0a0a0a] border-l border-[#222222] flex flex-col transition-all ${isOpen ? 'w-80' : 'w-16'}`}>
      <div className="p-4 border-b border-[#222222] flex justify-between items-center">
        {isOpen && <h2 className="font-semibold text-white">Search Images</h2>}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="ml-auto text-gray-400 hover:text-amber-500 p-2 rounded-lg transition"
          title={isOpen ? 'Collapse' : 'Expand'}
        >
          {isOpen ? '→' : '←'}
        </button>
      </div>

      {isOpen && (
        <>
          <div className="p-4 border-b border-[#222222]">
            <div className="relative">
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search Unsplash..."
                className="w-full bg-[#111111] border border-[#222222] rounded-lg px-4 py-3 text-white placeholder-gray-600 focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent text-sm"
              />
              {query && (
                <button
                  onClick={handleClearSearch}
                  className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-amber-500 transition"
                >
                  ✕
                </button>
              )}
            </div>
          </div>

          {showTrending && (
            <div className="p-4 border-b border-[#222222]">
              <p className="text-xs text-gray-500 mb-3 uppercase tracking-wider font-semibold">
                Trending
              </p>
              <div className="flex flex-wrap gap-2">
                {TRENDING_CATEGORIES.map((category) => (
                  <button
                    key={category}
                    onClick={() => handleTrendingClick(category)}
                    className="bg-[#111111] border border-[#222222] hover:border-amber-500/50 text-gray-400 hover:text-amber-500 px-3 py-1 rounded-full text-xs transition font-medium"
                  >
                    {category}
                  </button>
                ))}
              </div>
            </div>
          )}

          <div className="flex-1 overflow-y-auto">
            {loading ? (
              <LoadingSkeleton />
            ) : query && results.length === 0 ? (
              <div className="text-center py-12 text-gray-500">
                <p className="text-sm">No results found for "{query}"</p>
              </div>
            ) : (
              <div className="p-4 space-y-3">
                {results.map((image) => (
                  <div
                    key={image.id}
                    onClick={() => onImageSelect(image)}
                    className="cursor-pointer hover:opacity-80 transition group"
                  >
                    <img
                      src={image.urls.small}
                      alt={image.alt_description}
                      className="w-full h-24 object-cover rounded-lg mb-2 border border-[#222222] group-hover:border-amber-500/50 transition"
                    />
                    <p className="text-xs text-gray-400 group-hover:text-gray-300 truncate font-medium">
                      {image.alt_description || 'Untitled Image'}
                    </p>
                    {image.user?.name && (
                      <p className="text-xs text-gray-500">by {image.user.name}</p>
                    )}
                  </div>
                ))}
                
                {hasMore && (
                  <button
                    onClick={loadMoreImages}
                    disabled={loading}
                    className="w-full mt-4 px-4 py-2 bg-amber-500 hover:bg-amber-600 disabled:bg-amber-500/50 text-white text-sm font-semibold rounded-lg transition"
                  >
                    {loading ? 'Loading...' : 'Load More'}
                  </button>
                )}
              </div>
            )}
          </div>
        </>
      )}
    </div>
  )
}


