import Link from "next/link";
import { notFound } from "next/navigation";
import { ProductDetail } from "../../../../components/products";
import { getProductById } from "../../../../lib/api/products";

export const dynamic = "force-dynamic";

interface ProductDetailPageProps {
  params: { id: string };
}

export default async function ProductDetailPage({ params }: ProductDetailPageProps) {
  try {
    const product = await getProductById(params.id);

    return (
      <main className="space-y-4">
        <Link className="text-sm underline" href="/products">
          Volver al listado
        </Link>
        <ProductDetail product={product} />
      </main>
    );
  } catch {
    notFound();
  }
}
