import Link from "next/link";
import { ProductList } from "../../components/products";
import { getCategories } from "../../lib/api/categories";
import { getFeaturedProducts } from "../../lib/api/products";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const [categories, featuredProducts] = await Promise.all([getCategories(), getFeaturedProducts()]);

  return (
    <main className="space-y-8">
      <section className="rounded border bg-white p-4 sm:p-5">
        <h1 className="text-xl font-semibold sm:text-2xl">Marketplace</h1>
        <p className="mt-2 text-sm text-gray-600">Explora productos destacados y categorias.</p>
      </section>

      <section className="space-y-3">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <h2 className="text-lg font-semibold sm:text-xl">Productos destacados</h2>
          <Link className="text-sm underline" href="/products">
            Ver todos
          </Link>
        </div>
        <ProductList products={featuredProducts} emptyMessage="Todavia no hay productos destacados." />
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold">Categorias</h2>
        <div className="flex flex-wrap gap-2">
          {categories.map((category) => (
            <Link
              key={category.id}
              href={`/categories/${category.id}`}
              className="rounded border bg-white px-3 py-2 text-sm"
            >
              {category.name}
            </Link>
          ))}
        </div>
      </section>
    </main>
  );
}
