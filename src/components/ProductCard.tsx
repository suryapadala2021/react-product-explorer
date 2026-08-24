import React from "react";
import type { Product } from "../types/product";

interface ProductCardProps {
  product: Product;
}

const currencyFormatter = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
});

export const ProductCard = React.memo(function ProductCard({ product }: ProductCardProps) {
  return (
    <article className="product-card">
      <img
        className="product-image"
        src={product.thumbnail}
        alt={product.title}
        width="200"
        height="200"
        loading="lazy"
      />

      <div className="product-content">
        <span className="product-category">{product.category}</span>

        <h3>{product.title}</h3>

        <p className="product-price">
          {currencyFormatter.format(product.price)}
        </p>

        <p>Rating: {product.rating}</p>
      </div>
    </article>
  );
})