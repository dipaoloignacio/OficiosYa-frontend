import Link from "next/link";
import type { Product } from "../../types/product.types";

interface ProductCardProps {
  product: Product;
}

const formatPrice = (value: number) =>
  new Intl.NumberFormat("es-AR", {
    style: "currency",
    currency: "ARS",
    maximumFractionDigits: 0,
  }).format(value);

export function ProductCard({ product }: ProductCardProps) {
  const primaryImage = product.images.find((image) => image.isPrimary) ?? product.images[0];

  return (
    <article className="overflow-hidden rounded border bg-white">
      <Link href={`/products/${product.id}`}>
        <div className="aspect-square bg-gray-100">
          {primaryImage ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={primaryImage.url}
              alt={primaryImage.alt ?? product.name}
              className="h-full w-full object-cover"
            />
          ) : (
            <div className="flex h-full items-center justify-center text-sm text-gray-500">
              Sin imagen
            </div>
          )}
        </div>
      </Link>
      <div className="space-y-1 p-3">
        <h3 className="line-clamp-1 font-medium">{product.name}</h3>
        <p className="text-sm text-gray-500 line-clamp-2">{product.description}</p>
        <p className="font-semibold">{formatPrice(product.price)}</p>
      </div>
    </article>
  );
}
