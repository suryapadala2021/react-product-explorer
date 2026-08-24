import type { ProductsResponse } from "../types/product";

interface FetchProductsOptions {
  search: string;
  page: number;
  limit: number;
  sortBy: string;
  order: "asc" | "desc";
  signal?: AbortSignal;
}

export async function fetchProducts({
  search,
  page,
  limit,
  sortBy,
  order,
  signal,
}: FetchProductsOptions): Promise<ProductsResponse> {
  const trimmedSearch = search.trim();
  const skip = (page - 1) * limit;

  const baseUrl = trimmedSearch
    ? "https://dummyjson.com/products/search"
    : "https://dummyjson.com/products";

  const params = new URLSearchParams({
    limit: String(limit),
    skip: String(skip),
    sortBy,
    order,
  });

  if (trimmedSearch) {
    params.set("q", trimmedSearch);
  }

  const response = await fetch(
    `${baseUrl}?${params.toString()}`,
    { signal },
  );

  if (!response.ok) {
    throw new Error("Failed to fetch products");
  }

  return response.json();
}