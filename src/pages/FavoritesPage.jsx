import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { getFavorites, removeFavorite } from '../utils/favorites.js'

export default function FavoritesPage() {
  const [list, setList] = useState([])

  const load = () => setList(getFavorites())
  useEffect(() => { load() }, [])

  const onRemove = (id) => {
    removeFavorite(id)
    load()
  }

  return (
    <div className="space-y-3">
      <h2 className="text-xl font-semibold">Favoritos</h2>
      {list.length === 0 && <div className="text-slate-500">No hay favoritos</div>}
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {list.map(b => (
          <div key={b.id} className="bg-white border rounded p-3 flex gap-3">
            <img src={b.thumbnail || '/vite.svg'} alt="thumb" className="w-16 h-24 object-cover rounded" />
            <div className="flex-1">
              <Link to={`/book/${b.id}`} className="font-semibold text-slate-800 line-clamp-2 block">{b.title}</Link>
              <div className="text-sm text-slate-500">{b.authors?.join(', ')}</div>
              <button className="mt-2 text-sm text-red-600" onClick={() => onRemove(b.id)}>Eliminar</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

