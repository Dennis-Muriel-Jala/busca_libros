import { useEffect, useRef, useState } from 'react'
import { useParams } from 'react-router-dom'
import { getBook } from '../services/booksApi.js'
import { addFavorite, isFavorite, removeFavorite } from '../utils/favorites.js'

export default function DetailPage() {
  const { id } = useParams()
  const [book, setBook] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [fav, setFav] = useState(false)
  const abortRef = useRef()

  useEffect(() => {
    const ctrl = new AbortController()
    abortRef.current = ctrl
    setLoading(true)
    setError('')
    getBook(id, ctrl.signal)
      .then(b => { setBook(b); setFav(isFavorite(b.id)) })
      .catch(e => {
        if (e?.name === 'AbortError' || String(e?.message || '').toLowerCase().includes('abort')) return
        setError(e.message || 'Error')
      })
      .finally(() => setLoading(false))
    return () => ctrl.abort()
  }, [id])

  const toggleFav = () => {
    if (!book) return
    if (fav) { removeFavorite(book.id); setFav(false) }
    else { addFavorite(book); setFav(true) }
  }

  if (loading) return <div>Cargando...</div>
  if (error) return <div className="p-3 bg-red-50 border border-red-200 text-red-700 rounded">{error}</div>
  if (!book) return <div>No encontrado</div>

  return (
    <div className="bg-white border rounded p-6 space-y-3">
      <div className="flex gap-4">
        <img src={book.thumbnail || '/vite.svg'} alt="cover" className="w-32 h-48 object-cover rounded" />
        <div className="space-y-1">
          <div className="text-xl font-semibold">{book.title}</div>
          <div className="text-slate-600">{book.authors.join(', ')}</div>
          <div className="text-sm text-slate-500">Publicado: {book.publishedDate}</div>
          <div className="text-sm text-slate-500">Páginas: {book.pageCount}</div>
          <div className="text-sm text-slate-500">Idioma: {book.language}</div>
          <button className={`mt-2 px-4 py-2 rounded ${fav ? 'bg-amber-500 text-white' : 'bg-indigo-600 text-white'}`} onClick={toggleFav}>
            {fav ? 'Quitar de Favoritos' : 'Añadir a Favoritos'}
          </button>
        </div>
      </div>
      <div className="text-slate-700 whitespace-pre-line">{book.description}</div>
    </div>
  )
}

