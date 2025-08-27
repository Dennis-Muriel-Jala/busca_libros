import { NavLink, Link } from 'react-router-dom'

export default function Navbar() {
  const link = ({ isActive }) => `px-3 py-2 rounded-md text-sm ${isActive ? 'bg-indigo-600 text-white' : 'text-indigo-700 hover:bg-indigo-100'}`
  return (
    <nav className="bg-white border-b border-slate-200">
      <div className="container mx-auto px-4 py-3 flex items-center gap-3">
        <Link to="/" className="text-lg font-bold text-indigo-700">📚 Books</Link>
        <NavLink to="/" className={link}>Buscar</NavLink>
        <NavLink to="/favorites" className={link}>Favoritos</NavLink>
      </div>
    </nav>
  )
}

