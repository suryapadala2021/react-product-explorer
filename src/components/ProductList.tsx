import { useState } from "react";
import {
  keepPreviousData,
  useQuery,
} from "@tanstack/react-query";

import { fetchProducts } from "../api/products";
import { useDebounce } from "../hooks/useDebounce";
import { ProductCard } from "./ProductCard";

import { ProductTable } from "./ProductTable";

const PAGE_SIZE = 8;
type SortOption =
  | "title-asc"
  | "title-desc"
  | "price-asc"
  | "price-desc"
  | "rating-desc";

interface SortConfig {
  sortBy: "title" | "price" | "rating";
  order: "asc" | "desc";
}

const SORT_CONFIG: Record<SortOption, SortConfig> = {
  "title-asc": {
    sortBy: "title",
    order: "asc",
  },
  "title-desc": {
    sortBy: "title",
    order: "desc",
  },
  "price-asc": {
    sortBy: "price",
    order: "asc",
  },
  "price-desc": {
    sortBy: "price",
    order: "desc",
  },
  "rating-desc": {
    sortBy: "rating",
    order: "desc",
  },
};

export function ProductList() {
  const [tableView, setTableView] = useState(false);
  const limit = tableView ? 0 : PAGE_SIZE;
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [sortOption, setSortOption] =
    useState<SortOption>("title-asc");

  const { sortBy, order } =
    SORT_CONFIG[sortOption];
  const debouncedSearch = useDebounce(search, 500);

  const {
    data,
    isPending,
    isFetching,
    isPlaceholderData,
    isError,
    error,
  } = useQuery({
    queryKey: [
      "products",
      debouncedSearch,
      page,
      limit,
      sortBy,
      order,
    ],

    queryFn: ({ signal }) =>
      fetchProducts({
        search: debouncedSearch,
        page,
        limit,
        sortBy,
        order,
        signal,
      }),

    placeholderData: tableView ? undefined : keepPreviousData,
  });

  const totalPages = data
    ? Math.ceil(data.total / PAGE_SIZE)
    : 0;

  function handleSearchChange(
    event: React.ChangeEvent<HTMLInputElement>,
  ) {
    setSearch(event.target.value);
    setPage(1);
  }

  function goToPreviousPage() {
    setPage((currentPage) =>
      Math.max(currentPage - 1, 1),
    );
  }

  function goToNextPage() {
    setPage((currentPage) =>
      Math.min(currentPage + 1, totalPages),
    );
  }

  function handleSortChange(
    event: React.ChangeEvent<HTMLSelectElement>,
  ) {
    setSortOption(event.target.value as SortOption);
    setPage(1);
  }

  return (
    <section>
      <div className="toolbar">
        <div>
          <h2>Products</h2>

          <p>
            {data
              ? `${data.total} products found`
              : "Search products by name"}
          </p>
        </div>
        <div className="toolbar-controls">
          <button type="button" aria-pressed={tableView} onClick={() => { setTableView(!tableView); setPage(1); }}>Table view</button>
          <select
            className="sort-select"
            value={sortOption}
            aria-label="Sort products"
            onChange={handleSortChange}
          >
            <option value="title-asc">
              Name: A to Z
            </option>

            <option value="title-desc">
              Name: Z to A
            </option>

            <option value="price-asc">
              Price: Low to High
            </option>

            <option value="price-desc">
              Price: High to Low
            </option>

            <option value="rating-desc">
              Rating: High to Low
            </option>
          </select>
          <input
            className="search-input"
            type="search"
            value={search}
            placeholder="Search products..."
            aria-label="Search products"
            onChange={handleSearchChange}
          />
        </div>
      </div>

      {isPending && (
        <p className="status" role="status">
          Loading products...
        </p>
      )}

      {isError && (
        <p className="status error" role="alert">
          {error.message}
        </p>
      )}

      {isFetching && !isPending && (
        <p className="fetch-status" role="status">
          Updating results...
        </p>
      )}

      {data?.products.length === 0 && (
        <p className="status" role="status">
          No products found for “{debouncedSearch}”.
        </p>
      )}

      {data && data.products.length > 0 && (
        tableView ? <ProductTable key={JSON.stringify([debouncedSearch, sortOption, data.products.length])} products={data.products} /> : <>
          <div className="product-grid">
            {data.products.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
              />
            ))}
          </div>

          <nav
            className="pagination"
            aria-label="Product pagination"
          >
            <button
              type="button"
              disabled={page === 1}
              onClick={goToPreviousPage}
            >
              Previous
            </button>

            <span>
              Page {page} of {totalPages}
            </span>

            <button
              type="button"
              disabled={
                page >= totalPages ||
                isPlaceholderData
              }
              onClick={goToNextPage}
            >
              Next
            </button>
          </nav>
        </>
      )}
    </section>
  );
}
