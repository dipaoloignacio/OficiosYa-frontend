import { VendorProductForm } from "../../../../../components/products";

export default function NewProductPage() {
  return (
    <main className="space-y-4">
      <h1 className="text-2xl font-semibold">Crear producto</h1>
      <VendorProductForm mode="create" />
    </main>
  );
}
