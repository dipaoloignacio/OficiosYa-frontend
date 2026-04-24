"use client";

import Link from "next/link";
import { useCartQuery } from "../../../hooks/useCart";
import { CartItems } from "../../../components/cart";

export default function CartPage() {
  const cartQuery = useCartQuery();

  return (
    <main className="space-y-4">
      <h1 className="text-2xl font-semibold">Carrito</h1>
      {cartQuery.isLoading ? <p className="text-sm text-gray-600">Cargando carrito...</p> : <CartItems />}
      <Link href="/checkout" className="inline-block rounded bg-black px-4 py-2 text-white">
        Ir al checkout
      </Link>
    </main>
  );
}
