import type { Product } from "../../types/product.types";
import { ProductCard } from "./product-card";

interface ProductListProps {
  products: Product[];
  emptyMessage?: string;
}

export function ProductList({ products, emptyMessage = "No hay productos disponibles." }: ProductListProps) {
  if (products.length === 0) {
    return <p className="rounded border bg-white p-4 text-sm text-gray-600">{emptyMessage}</p>;
  }

  return (
    <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </section>
  );
}
