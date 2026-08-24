import {
  describe,
  expect,
  it,
} from "vitest";

import {
  render,
  screen,
} from "@testing-library/react";

import { ProductCard } from "./ProductCard";

const product = {
  id: 1,
  title: "Test Phone",
  price: 499.99,
  category: "smartphones",
  rating: 4.5,
  thumbnail: "https://example.com/phone.jpg",
};

describe("ProductCard", () => {
  it("displays the product information", () => {
    render(<ProductCard product={product} />);

    expect(
      screen.getByRole("heading", {
        name: "Test Phone",
      }),
    ).toBeInTheDocument();

    expect(
      screen.getByText("smartphones"),
    ).toBeInTheDocument();

    expect(
      screen.getByText("$499.99"),
    ).toBeInTheDocument();

    expect(
      screen.getByText("Rating: 4.5"),
    ).toBeInTheDocument();
  });

  it("renders an accessible product image", () => {
    render(<ProductCard product={product} />);

    const image = screen.getByRole("img", {
      name: "Test Phone",
    });

    expect(image).toHaveAttribute(
      "src",
      product.thumbnail,
    );

    expect(image).toHaveAttribute(
      "loading",
      "lazy",
    );
  });
});