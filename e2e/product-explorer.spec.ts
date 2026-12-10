import { expect, test } from "@playwright/test";

const products = [
  {
    id: 1,
    title: "Alpha Phone",
    price: 499,
    category: "smartphones",
    rating: 4.6,
    thumbnail: "https://example.com/alpha.jpg",
  },
  {
    id: 2,
    title: "Beta Laptop",
    price: 899,
    category: "laptops",
    rating: 4.8,
    thumbnail: "https://example.com/beta.jpg",
  },
];

test.beforeEach(async ({ page }) => {
  await page.route("https://dummyjson.com/products**", async (route) => {
    const url = new URL(route.request().url());
    const query = url.searchParams.get("q")?.toLowerCase();
    const filteredProducts = query
      ? products.filter((product) => product.title.toLowerCase().includes(query))
      : products;

    await route.fulfill({
      json: {
        products: filteredProducts,
        total: filteredProducts.length,
        skip: 0,
        limit: 8,
      },
    });
  });
});

test("searches and sorts products with accessible controls", async ({ page }) => {
  await page.goto("./");

  await expect(page.getByRole("heading", { name: "React Product Explorer" })).toBeVisible();
  await expect(page.getByRole("article")).toHaveCount(2);

  await page.getByRole("combobox", { name: "Sort products" }).selectOption("price-desc");
  await expect(page.getByText("2 products found")).toBeVisible();

  await page.getByRole("searchbox", { name: "Search products" }).fill("Alpha");
  await expect(page.getByRole("heading", { name: "Alpha Phone" })).toBeVisible();
  await expect(page.getByRole("heading", { name: "Beta Laptop" })).toHaveCount(0);
});

test("announces an empty search result", async ({ page }) => {
  await page.goto("./");
  await page.getByRole("searchbox", { name: "Search products" }).fill("camera");

  await expect(page.getByRole("status")).toContainText("No products found");
});

test("windows 10,000 products and resets the table when searching", async ({ page }) => {
  const catalog = Array.from({ length: 10000 }, (_, i) => ({
    ...products[0], id: i + 1, title: `Item ${i + 1}`,
  }));
  await page.route("https://dummyjson.com/products**", async route => {
    const params = new URL(route.request().url()).searchParams;
    const matches = catalog.filter(item => item.title.includes(params.get("q") || ""));
    const limit = Number(params.get("limit"));
    await route.fulfill({ json: { products: limit ? matches.slice(0, limit) : matches, total: matches.length, skip: 0, limit } });
  });
  await page.goto("./");
  await page.getByRole("button", { name: "Table view" }).click();
  const viewport = page.getByRole("region", { name: "Scrollable products" });
  const rows = viewport.locator("tbody tr[aria-rowindex]");
  await expect(rows.first()).toContainText("Item 1");
  await viewport.evaluate(el => { el.scrollTop = 200000; });
  await expect(viewport.getByText("Item 5001", { exact: true })).toBeVisible();
  expect(await rows.count()).toBeLessThanOrEqual(15);
  await viewport.evaluate(el => { el.scrollTop = el.scrollHeight; });
  await expect(rows.last()).toContainText("Item 10000");
  await page.getByRole("searchbox").fill("Item 5000");
  await expect(rows).toHaveCount(1);
  await expect(rows.first()).toContainText("Item 5000");
  await page.getByRole("button", { name: "Table view" }).click();
  await expect(page.getByRole("article")).toHaveCount(1);
});
