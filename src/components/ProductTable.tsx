import { useId, useState } from "react";
import type { Product } from "../types/product";

const ROW_HEIGHT = 40;
const VIEW_HEIGHT = 320;
const OVERSCAN = 3;

export function ProductTable({ products }: { products: Product[] }) {
  const instructionsId = useId();
  const [scrollTop, setScrollTop] = useState(0);
  const firstVisible = Math.floor(scrollTop / ROW_HEIGHT);
  const start = Math.max(0, firstVisible - OVERSCAN);
  const end = Math.min(products.length, Math.ceil((scrollTop + VIEW_HEIGHT) / ROW_HEIGHT) + OVERSCAN);

  return (
    <>
      <p className="table-instructions" id={instructionsId}>
        Tab to the table, then use the arrow keys or Page Up and Page Down to scroll.
      </p>
      <div
        className="table-viewport"
        style={{ maxHeight: VIEW_HEIGHT }}
        role="region"
        aria-label="Scrollable products"
        aria-describedby={instructionsId}
        tabIndex={0}
        onScroll={(event) => setScrollTop(event.currentTarget.scrollTop)}
      >
        <table className="products-table" aria-label="Products" aria-rowcount={products.length + 1}>
          <thead><tr>{["Product", "Category", "Price", "Rating"].map(label =>
            <th key={label} scope="col">{label}</th>)}</tr></thead>
          <tbody>
            {start > 0 && <tr aria-hidden="true" style={{ height: start * ROW_HEIGHT }}><td colSpan={4} /></tr>}
            {products.slice(start, end).map((product, index) => (
              <tr key={product.id} aria-rowindex={start + index + 2} style={{ height: ROW_HEIGHT }}>
                <td title={product.title}>{product.title}</td><td>{product.category}</td>
                <td>${product.price.toFixed(2)}</td><td>{product.rating}</td>
              </tr>
            ))}
            {end < products.length && <tr aria-hidden="true" style={{ height: (products.length - end) * ROW_HEIGHT }}><td colSpan={4} /></tr>}
          </tbody>
        </table>
      </div>
    </>
  );
}
