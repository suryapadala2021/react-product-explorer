import { z } from "zod";

import type { ProductsResponse } from "../types/product";

const productSchema = z.object({
  id: z.number(),
  title: z.string(),
  price: z.number(),
  category: z.string(),
  rating: z.number(),
  thumbnail: z.url(),
});

const productsResponseSchema = z.object({
  products: z.array(productSchema),
  total: z.number().int().nonnegative(),
  skip: z.number().int().nonnegative(),
  limit: z.number().int().nonnegative(),
});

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

  const payload: unknown = await response.json();
  const parsed = productsResponseSchema.safeParse(payload);

  if (!parsed.success) {
    throw new Error("The product service returned invalid data");
  }

  return parsed.data satisfies ProductsResponse;
}
