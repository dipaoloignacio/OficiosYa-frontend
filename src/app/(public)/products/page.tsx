import { ProductFilters, ProductList } from "../../../components/products";
import { getProducts } from "../../../lib/api/products";

export const dynamic = "force-dynamic";

interface ProductsPageProps {
  searchParams: {
    page?: string;
    limit?: string;
    search?: string;
    minPrice?: string;
    maxPrice?: string;
  };
}

export default async function ProductsPage({ searchParams }: ProductsPageProps) {
  const page = searchParams.page ? Number(searchParams.page) : 1;
  const limit = searchParams.limit ? Number(searchParams.limit) : 12;
  const minPrice = searchParams.minPrice ? Number(searchParams.minPrice) : undefined;
  const maxPrice = searchParams.maxPrice ? Number(searchParams.maxPrice) : undefined;

  const response = await getProducts({
    page: Number.isNaN(page) ? 1 : page,
    limit: Number.isNaN(limit) ? 12 : limit,
    search: searchParams.search,
    minPrice: Number.isNaN(minPrice) ? undefined : minPrice,
    maxPrice: Number.isNaN(maxPrice) ? undefined : maxPrice,
  });

  return (
    <main className="space-y-4">
      <h1 className="text-xl font-semibold sm:text-2xl">Productos</h1>
      <p className="text-sm text-gray-600">
        Mostrando {response.items.length} de {response.total} productos.
      </p>
      <ProductFilters />
      <ProductList products={response.items} />
    </main>
  );
}
