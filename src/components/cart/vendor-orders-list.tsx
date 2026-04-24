"use client";

import { useVendorOrdersQuery } from "../../hooks/useVendor";

const formatPrice = (value: number) =>
  new Intl.NumberFormat("es-AR", {
    style: "currency",
    currency: "ARS",
    maximumFractionDigits: 0,
  }).format(value);

export function VendorOrdersList() {
  const ordersQuery = useVendorOrdersQuery();

  if (ordersQuery.isLoading) {
    return <p className="text-sm text-gray-600">Cargando ordenes...</p>;
  }

  if (ordersQuery.isError || !ordersQuery.data) {
    return <p className="text-sm text-red-600">No se pudieron cargar las ordenes.</p>;
  }

  if (ordersQuery.data.length === 0) {
    return <p className="text-sm text-gray-600">No hay ordenes todavia.</p>;
  }

  return (
    <section className="space-y-3">
      {ordersQuery.data.map((order) => (
        <article key={order.id} className="rounded border bg-white p-4">
          <div className="flex items-center justify-between">
            <h3 className="font-semibold">Orden #{order.id}</h3>
            <span className="text-sm">{order.status}</span>
          </div>
          <p className="mt-1 text-sm text-gray-600">Total: {formatPrice(order.total)}</p>
        </article>
      ))}
    </section>
  );
}
