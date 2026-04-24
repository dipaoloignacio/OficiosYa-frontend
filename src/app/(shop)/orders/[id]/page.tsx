import { notFound } from "next/navigation";
import { PaymentStatus } from "../../../../components/cart";
import { getOrderById } from "../../../../lib/api/orders";

interface ShopOrderDetailPageProps {
  params: { id: string };
}

const formatPrice = (value: number) =>
  new Intl.NumberFormat("es-AR", {
    style: "currency",
    currency: "ARS",
    maximumFractionDigits: 0,
  }).format(value);

export default async function ShopOrderDetailPage({ params }: ShopOrderDetailPageProps) {
  try {
    const order = await getOrderById(params.id);

    return (
      <main className="space-y-4">
        <header>
          <h1 className="text-2xl font-semibold">Orden #{order.id}</h1>
          <p className="text-sm text-gray-600">Estado: {order.status}</p>
        </header>

        <section className="space-y-2 rounded border bg-white p-4">
          {order.items.map((item) => (
            <div key={item.id} className="flex justify-between text-sm">
              <span>
                {item.productName} x {item.quantity}
              </span>
              <span>{formatPrice(item.total)}</span>
            </div>
          ))}
          <div className="border-t pt-2 font-semibold">Total: {formatPrice(order.total)}</div>
        </section>

        <PaymentStatus orderId={order.id} />
      </main>
    );
  } catch {
    notFound();
  }
}
