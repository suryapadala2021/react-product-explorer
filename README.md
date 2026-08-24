# React Product Explorer

A responsive product-discovery application built with React and TypeScript. It demonstrates server-state management, debounced search, server-side pagination, sorting, request cancellation, performance optimization, and component testing.

## Features

- Fetch products from the DummyJSON API
- Debounced product search
- Server-side pagination using `limit` and `skip`
- Server-side sorting by name, price and rating
- Loading, updating, empty and error states
- Automatic cancellation of stale requests
- React Query caching
- Responsive product grid
- Lazy-loaded images with fixed dimensions
- Accessible search, sorting and pagination controls
- Component and hook tests

## Tech Stack

- React
- TypeScript
- Vite
- TanStack React Query
- React Query Devtools
- Vitest
- React Testing Library
- CSS

## Architecture

```text
UI Components
     ↓
React Query Hooks
     ↓
Typed API Layer
     ↓
DummyJSON API