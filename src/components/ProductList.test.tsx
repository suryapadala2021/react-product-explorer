import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { fireEvent, render, screen, waitFor, within } from "@testing-library/react";
import { beforeEach, expect, it, vi } from "vitest";

import { fetchProducts } from "../api/products";
import { ProductList } from "./ProductList";

vi.mock("../api/products", () => ({ fetchProducts: vi.fn() }));

const product = {
  id: 1,
  title: "Test Phone",
  price: 499,
  category: "smartphones",
  rating: 4.5,
  thumbnail: "https://example.com/phone.jpg",
};

beforeEach(() => {
  vi.mocked(fetchProducts).mockImplementation(async ({ limit, search }) => {
    const products = search ? [] : [product];
    return { products, total: products.length, limit, skip: 0 };
  });

  const client = new QueryClient({ defaultOptions: { queries: { retry: false } } });
  render(
    <QueryClientProvider client={client}>
      <ProductList />
    </QueryClientProvider>,
  );
});

it("keeps the result announcement mounted while a search changes the count", async () => {
  const status = screen.getByRole("status");
  expect(status).toHaveTextContent("Loading products");
  await waitFor(() => expect(status).toHaveTextContent("1 product found"));

  const search = screen.getByRole("searchbox", { name: "Search products" });
  search.focus();
  fireEvent.change(search, { target: { value: "Camera" } });

  await waitFor(() => expect(status).toHaveTextContent("No products found"));
  expect(screen.getByRole("status")).toBe(status);
  expect(search).toHaveFocus();
});

it("exposes a focusable virtualized table with keyboard instructions and column headers", async () => {
  const toggle = screen.getByRole("button", { name: "Table view" });
  fireEvent.click(toggle);

  const viewport = await screen.findByRole("region", { name: "Scrollable products" });
  expect(toggle).toHaveAttribute("aria-pressed", "true");
  expect(viewport).toHaveAttribute("tabindex", "0");
  expect(viewport).toHaveAccessibleDescription(/arrow keys or Page Up and Page Down/);

  viewport.focus();
  expect(viewport).toHaveFocus();

  const table = within(viewport).getByRole("table", { name: "Products" });
  expect(table).toHaveAttribute("aria-rowcount", "2");
  expect(within(table).getByRole("columnheader", { name: "Product" })).toHaveAttribute("scope", "col");
  expect(within(table).getByRole("row", { name: /Test Phone/ })).toHaveAttribute("aria-rowindex", "2");
});
