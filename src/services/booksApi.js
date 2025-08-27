const API_BASE = 'https://www.googleapis.com/books/v1'

export async function searchBooks(query, signal) {
  const url = new URL(API_BASE + '/volumes')
  url.searchParams.set('q', query)
  url.searchParams.set('maxResults', '20')
  const res = await fetch(url, { signal })
  if (!res.ok) throw new Error('Error al consultar Google Books')
  const data = await res.json()
  return (data.items || []).map(normalizeVolume)
}

export async function getBook(id, signal) {
  const res = await fetch(`${API_BASE}/volumes/${id}`, { signal })
  if (!res.ok) throw new Error('No se pudo cargar el libro')
  const data = await res.json()
  return normalizeVolume(data)
}

function normalizeVolume(v) {
  const info = v.volumeInfo || {}
  return {
    id: v.id,
    title: info.title || 'Sin título',
    authors: info.authors || [],
    thumbnail: info.imageLinks?.thumbnail || '',
    description: info.description || 'Sin descripción',
    publishedDate: info.publishedDate || 'N/D',
    pageCount: info.pageCount || 0,
    categories: info.categories || [],
    publisher: info.publisher || '',
    language: info.language || '',
  }
}

