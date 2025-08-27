# Actividad 6 - Integración de API (Google Books)

## Objetivo
Integrar Google Books API, mostrar resultados de búsqueda, detalle del libro y gestionar Favoritos en almacenamiento local.

## Requisitos
- Node 18+

## Ejecución
```bash
npm install
npm run dev
```
La app levanta en `http://localhost:5173`.

## Estructura
- `src/pages/SearchPage.jsx`: Buscador y listado (título, autor, miniatura)
- `src/pages/DetailPage.jsx`: Detalles, botón "Añadir a Favoritos"
- `src/pages/FavoritesPage.jsx`: Lista de favoritos (localStorage)
- `src/services/booksApi.js`: Llamadas a Google Books API
- `src/utils/favorites.js`: Utilidades de favoritos (localStorage)

## API
Se usa Google Books API pública (sin API key).

## Criterios
- Consumo de API
- Manejo de carga/errores
- Navegación entre pantallas
- Almacenamiento local para favoritos
