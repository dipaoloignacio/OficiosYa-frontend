import type { Product } from "../../types/product.types";
import { AddToCartButton } from "./add-to-cart-button";

interface ProductDetailProps {
  product: Product;
}

const formatPrice = (value: number) =>
  new Intl.NumberFormat("es-AR", {
    style: "currency",
    currency: "ARS",
    maximumFractionDigits: 0,
  }).format(value);

export function ProductDetail({ product }: ProductDetailProps) {
  const primaryImage = product.images.find((image) => image.isPrimary) ?? product.images[0];

  return (
    <article className="grid gap-6 rounded border bg-white p-4 md:grid-cols-2">
      <div className="aspect-square overflow-hidden rounded bg-gray-100">
        {primaryImage ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={primaryImage.url}
            alt={primaryImage.alt ?? product.name}
            className="h-full w-full object-cover"
          />
        ) : (
          <div className="flex h-full items-center justify-center text-sm text-gray-500">Sin imagen</div>
        )}
      </div>
      <div className="space-y-3">
        <h1 className="text-2xl font-semibold">{product.name}</h1>
        <p className="text-xl font-bold">{formatPrice(product.price)}</p>
        <p className="text-sm text-gray-600">{product.description}</p>
        <p className="text-sm text-gray-600">Stock disponible: {product.stock}</p>
        <AddToCartButton productId={product.id} />
      </div>
    </article>
  );
}
