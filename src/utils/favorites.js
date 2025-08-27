const KEY = 'fav_books_v1'

export function getFavorites() {
  try {
    return JSON.parse(localStorage.getItem(KEY) || '[]')
  } catch {
    return []
  }
}

export function isFavorite(id) {
  return getFavorites().some(b => b.id === id)
}

export function addFavorite(book) {
  const list = getFavorites()
  if (!list.some(b => b.id === book.id)) {
    list.push(book)
    localStorage.setItem(KEY, JSON.stringify(list))
  }
}

export function removeFavorite(id) {
  const next = getFavorites().filter(b => b.id !== id)
  localStorage.setItem(KEY, JSON.stringify(next))
}

