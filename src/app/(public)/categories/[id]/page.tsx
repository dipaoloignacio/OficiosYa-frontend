import Link from "next/link";
import { notFound } from "next/navigation";
import { ProductList } from "../../../../components/products";
import { type CategoryTreeNode, getCategoriesTree, getCategoryById } from "../../../../lib/api/categories";
import { getProducts } from "../../../../lib/api/products";

export const dynamic = "force-dynamic";

interface CategoryDetailPageProps {
  params: { id: string };
}

const flattenTree = (nodes: CategoryTreeNode[]): CategoryTreeNode[] =>
  nodes.flatMap((node) => [node, ...flattenTree(node.children)]);

export default async function CategoryDetailPage({ params }: CategoryDetailPageProps) {
  try {
    const [category, tree, categoryProducts] = await Promise.all([
      getCategoryById(params.id),
      getCategoriesTree(),
      getProducts({ categoryId: params.id, page: 1, limit: 24 }),
    ]);

    const allNodes = flattenTree(tree);
    const selectedNode = allNodes.find((node) => node.id === params.id);

    return (
      <main className="space-y-5">
        <header className="space-y-1">
          <h1 className="text-2xl font-semibold">{category.name}</h1>
          <p className="text-sm text-gray-600">Productos de esta categoria</p>
        </header>

        {selectedNode?.children?.length ? (
          <section className="space-y-2">
            <h2 className="text-lg font-medium">Subcategorias</h2>
            <div className="flex flex-wrap gap-2">
              {selectedNode.children.map((child) => (
                <Link
                  key={child.id}
                  href={`/categories/${child.id}`}
                  className="rounded border bg-white px-3 py-2 text-sm"
                >
                  {child.name}
                </Link>
              ))}
            </div>
          </section>
        ) : null}

        <ProductList
          products={categoryProducts.items}
          emptyMessage="No hay productos cargados para esta categoria."
        />
      </main>
    );
  } catch {
    notFound();
  }
}
