# React Product Explorer

A responsive product discovery application built with React and TypeScript, focusing on performance, API state management, accessibility, and testing.

[Live Demo](https://react-product-explorer-teal.vercel.app/) · [Source Code](https://github.com/suryapadala2021/react-product-explorer)

## Features

- Product search with debouncing
- Category filtering and sorting
- Server-side pagination
- API caching with TanStack Query
- Loading and error states
- Lazy-loaded accessible images
- Memoized product components
- Responsive user interface
- Component and hook tests

## Performance Decisions

- Debouncing prevents an API request on every keystroke.
- TanStack Query caches server data and avoids unnecessary requests.
- `React.memo` reduces unnecessary product-card renders.
- Lazy image loading reduces initial network usage.
- Pagination limits the number of rendered products.

## Technology

- React
- TypeScript
- Vite
- TanStack Query
- Vitest
- React Testing Library
- CSS

## Run Locally

```bash
git clone https://github.com/suryapadala2021/react-product-explorer.git
cd react-product-explorer
npm install
npm run dev
```

## Quality Checks

```bash
npm test
npm run lint
npm run build
```

## Future Improvements

- Product details page
- Shopping cart
- URL-based filter persistence
- End-to-end tests
- Lighthouse performance monitoring