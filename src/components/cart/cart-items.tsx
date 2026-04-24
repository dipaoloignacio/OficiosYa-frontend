"use client";

import { useCartStore } from "../../store/cart.store";
import { useRemoveCartItemMutation, useUpdateCartItemMutation } from "../../hooks/useCart";
import { toast } from "sonner";

const formatPrice = (value: number) =>
  new Intl.NumberFormat("es-AR", {
    style: "currency",
    currency: "ARS",
    maximumFractionDigits: 0,
  }).format(value);

export function CartItems() {
  const cart = useCartStore((state) => state.cart);
  const updateCartItemMutation = useUpdateCartItemMutation();
  const removeCartItemMutation = useRemoveCartItemMutation();

  const handleQuantityChange = async (id: string, quantity: number) => {
    if (quantity < 1) return;
    try {
      await updateCartItemMutation.mutateAsync({ id, quantity });
    } catch {
      toast.error("No se pudo actualizar cantidad");
    }
  };

  const handleRemove = async (id: string) => {
    try {
      await removeCartItemMutation.mutateAsync(id);
      toast.success("Item removido");
    } catch {
      toast.error("No se pudo remover item");
    }
  };

  if (!cart || cart.items.length === 0) {
    return <p className="rounded border bg-white p-4 text-sm text-gray-600">Tu carrito esta vacio.</p>;
  }

  return (
    <div className="space-y-3">
      {cart.items.map((item) => (
        <article key={item.id} className="flex items-center justify-between rounded border bg-white p-4">
          <div>
            <p className="font-medium">{item.productName}</p>
            <p className="text-sm text-gray-600">
              {formatPrice(item.unitPrice)} x {item.quantity}
            </p>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              className="rounded border px-2 py-1"
              onClick={() => handleQuantityChange(item.id, item.quantity - 1)}
            >
              -
            </button>
            <span className="w-8 text-center text-sm">{item.quantity}</span>
            <button
              type="button"
              className="rounded border px-2 py-1"
              onClick={() => handleQuantityChange(item.id, item.quantity + 1)}
            >
              +
            </button>
            <button
              type="button"
              className="rounded border px-3 py-1 text-sm"
              onClick={() => handleRemove(item.id)}
            >
              Quitar
            </button>
          </div>
        </article>
      ))}
      <div className="rounded border bg-white p-4 font-semibold">
        Subtotal: {formatPrice(cart.subtotal)}
      </div>
    </div>
  );
}
