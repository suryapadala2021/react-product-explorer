# React Product Explorer

A responsive product discovery application built with React and TypeScript, focusing on performance, API state management, accessibility, and testing.

[Live Demo](https://suryapadala2021.github.io/react-product-explorer/) · [Source Code](https://github.com/suryapadala2021/react-product-explorer)

## Features

- Product search with debouncing
- Product sorting by name, price, and rating
- Server-side pagination
- API caching with TanStack Query
- Loading and error states
- Lazy-loaded accessible images
- Memoized product components
- Responsive user interface
- Component and hook tests
- Runtime API validation with Zod
- Storybook component documentation with accessibility checks
- Playwright end-to-end coverage for critical product journeys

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
- Storybook
- Playwright
- Zod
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
npm run test:e2e
npm run build-storybook
npm run lint
npm run build
```

## Future Improvements

- Product details page
- Shopping cart
- URL-based filter persistence
- Lighthouse performance monitoring
