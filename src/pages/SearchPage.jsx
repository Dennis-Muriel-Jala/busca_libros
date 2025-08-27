import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { searchBooks } from '../services/booksApi.js'
import { addFavorite, getFavorites, isFavorite, removeFavorite } from '../utils/favorites.js'

export default function SearchPage() {
  const [q, setQ] = useState('')
  const [books, setBooks] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [favIds, setFavIds] = useState(new Set(getFavorites().map(b => b.id)))
  const abortRef = useRef()

  const runSearch = async () => {
    if (!q.trim()) return
    setLoading(true)
    setError('')
    abortRef.current?.abort()
    const ctrl = new AbortController()
    abortRef.current = ctrl
    try {
      const res = await searchBooks(q.trim(), ctrl.signal)
      setBooks(res)
    } catch (e) {
      // Ignorar abortos esperados (React StrictMode/effects dobles)
      if (e?.name !== 'AbortError' && !String(e?.message || '').toLowerCase().includes('abort')) {
        setError(e.message || 'Error desconocido')
      }
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    // No ejecutar búsqueda automática al cargar
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const toggleFav = (e, book) => {
    e.preventDefault()
    e.stopPropagation()
    if (isFavorite(book.id)) {
      removeFavorite(book.id)
      setFavIds(prev => new Set([...prev].filter(id => id !== book.id)))
    } else {
      addFavorite(book)
      setFavIds(prev => new Set(prev).add(book.id))
    }
  }

  return (
    <div className="space-y-4">
      <div className="flex gap-2">
        <input className="border rounded p-2 flex-1" placeholder="Buscar libros" value={q} onChange={e=>setQ(e.target.value)} />
        <button className="px-4 py-2 bg-indigo-600 text-white rounded" onClick={runSearch} disabled={loading || !q.trim()}>
          {loading ? 'Buscando...' : 'Buscar'}
        </button>
      </div>
      {error && <div className="p-3 bg-red-50 border border-red-200 text-red-700 rounded">{error}</div>}
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {books.map(b => {
          const fav = favIds.has(b.id)
          return (
            <Link key={b.id} to={`/book/${b.id}`} className="bg-white border rounded p-3 hover:shadow-sm flex gap-3 items-start">
              <img src={b.thumbnail || '/vite.svg'} alt="thumb" className="w-16 h-24 object-cover rounded" />
              <div className="flex-1 min-w-0">
                <div className="font-semibold text-slate-800 line-clamp-2">{b.title}</div>
                <div className="text-sm text-slate-500 mb-2">{b.authors.join(', ')}</div>
                <button
                  className={`text-xs px-2 py-1 rounded ${fav ? 'bg-amber-500 text-white' : 'bg-indigo-600 text-white'}`}
                  onClick={(e) => toggleFav(e, b)}
                  aria-label={fav ? 'Quitar de Favoritos' : 'Añadir a Favoritos'}
                >
                  {fav ? 'Quitar de Favoritos' : 'Añadir a Favoritos'}
                </button>
              </div>
            </Link>
          )
        })}
      </div>
    </div>
  )
}

