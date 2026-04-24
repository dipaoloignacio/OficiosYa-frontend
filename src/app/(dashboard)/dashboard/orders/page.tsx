import { VendorOrdersList } from "../../../../components/cart";

export default function DashboardOrdersPage() {
  return (
    <main className="space-y-4">
      <h1 className="text-2xl font-semibold">Ordenes recibidas</h1>
      <VendorOrdersList />
    </main>
  );
}
