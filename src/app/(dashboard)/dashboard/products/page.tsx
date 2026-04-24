"use client";

import Link from "next/link";
import {
  useDeleteProductMutation,
  useMyProductsQuery,
  useUpdateProductStatusMutation,
} from "../../../../hooks/useVendor";
import { VendorProductImages } from "../../../../components/products";
import { toast } from "sonner";

export default function DashboardProductsPage() {
  const myProductsQuery = useMyProductsQuery();
  const deleteProductMutation = useDeleteProductMutation();
  const statusMutation = useUpdateProductStatusMutation();

  const removeProduct = async (id: string) => {
    try {
      await deleteProductMutation.mutateAsync(id);
      toast.success("Producto eliminado");
    } catch {
      toast.error("No se pudo eliminar");
    }
  };

  const changeStatus = async (id: string, status: "draft" | "active" | "archived") => {
    try {
      await statusMutation.mutateAsync({ id, status });
      toast.success("Estado actualizado");
    } catch {
      toast.error("No se pudo actualizar estado");
    }
  };

  return (
    <main className="space-y-4">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-semibold">Mis productos</h1>
        <Link href="/dashboard/products/new" className="rounded bg-black px-4 py-2 text-white">
          Nuevo producto
        </Link>
      </div>

      {myProductsQuery.data?.map((product) => (
        <article key={product.id} className="space-y-3 rounded border bg-white p-4">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="font-semibold">{product.name}</h2>
              <p className="text-sm text-gray-600">Estado: {product.status}</p>
            </div>
            <div className="flex gap-2">
              <button
                type="button"
                className="rounded border px-3 py-1 text-sm"
                onClick={() => changeStatus(product.id, "active")}
              >
                Activar
              </button>
              <button
                type="button"
                className="rounded border px-3 py-1 text-sm"
                onClick={() => changeStatus(product.id, "archived")}
              >
                Archivar
              </button>
              <button
                type="button"
                className="rounded border px-3 py-1 text-sm"
                onClick={() => removeProduct(product.id)}
              >
                Eliminar
              </button>
            </div>
          </div>
          <VendorProductImages product={product} />
        </article>
      ))}
    </main>
  );
}
