"use client";

import { usePaymentStatusQuery } from "../../hooks/useCart";

interface PaymentStatusProps {
  orderId: string;
}

export function PaymentStatus({ orderId }: PaymentStatusProps) {
  const paymentStatusQuery = usePaymentStatusQuery(orderId);

  if (paymentStatusQuery.isLoading) {
    return <p className="text-sm text-gray-600">Consultando estado de pago...</p>;
  }

  if (paymentStatusQuery.isError || !paymentStatusQuery.data) {
    return <p className="text-sm text-red-600">No se pudo consultar el estado de pago.</p>;
  }

  return (
    <p className="rounded border bg-white p-3 text-sm">
      Estado de pago: <strong>{paymentStatusQuery.data.status}</strong>
    </p>
  );
}
