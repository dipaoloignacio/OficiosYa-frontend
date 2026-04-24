"use client";

import { useAddCartItemMutation } from "../../hooks/useCart";
import { toast } from "sonner";

interface AddToCartButtonProps {
  productId: string;
}

export function AddToCartButton({ productId }: AddToCartButtonProps) {
  const addCartItemMutation = useAddCartItemMutation();

  const handleAdd = async () => {
    try {
      await addCartItemMutation.mutateAsync({ productId, quantity: 1 });
      toast.success("Producto agregado al carrito");
    } catch {
      toast.error("No se pudo agregar al carrito");
    }
  };

  return (
    <button
      type="button"
      onClick={handleAdd}
      disabled={addCartItemMutation.isPending}
      className="rounded bg-black px-4 py-2 text-white disabled:opacity-50"
    >
      Agregar al carrito
    </button>
  );
}
