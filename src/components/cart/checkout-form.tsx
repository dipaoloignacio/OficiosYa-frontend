"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import Script from "next/script";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { useCheckoutMutation, useCreateMercadoPagoPreferenceMutation } from "../../hooks/useCart";
import { toast } from "sonner";

const checkoutSchema = z.object({
  shippingAddressId: z.string().min(1, "Direccion requerida"),
  notes: z.string().optional(),
});

type CheckoutValues = z.infer<typeof checkoutSchema>;

declare global {
  interface Window {
    MercadoPago?: new (publicKey: string, options?: { locale?: string }) => unknown;
  }
}

export function CheckoutForm() {
  const router = useRouter();
  const checkoutMutation = useCheckoutMutation();
  const createPreferenceMutation = useCreateMercadoPagoPreferenceMutation();
  const form = useForm<CheckoutValues>({
    resolver: zodResolver(checkoutSchema),
    defaultValues: {
      shippingAddressId: "",
      notes: "",
    },
  });

  useEffect(() => {
    const publicKey = process.env.NEXT_PUBLIC_MP_PUBLIC_KEY;
    if (!publicKey || !window.MercadoPago) return;
    new window.MercadoPago(publicKey, { locale: "es-AR" });
  }, []);

  const onSubmit = async (values: CheckoutValues) => {
    try {
      const order = await checkoutMutation.mutateAsync(values);
      const preference = await createPreferenceMutation.mutateAsync(order.id);

      if (preference.initPoint) {
        window.location.href = preference.initPoint;
        return;
      }

      toast.success("Orden creada");
      router.push(`/orders/${order.id}`);
    } catch {
      toast.error("No se pudo completar el checkout");
    }
  };

  return (
    <>
      <Script src="https://sdk.mercadopago.com/js/v2" strategy="afterInteractive" />
      <form className="space-y-4 rounded border bg-white p-4" onSubmit={form.handleSubmit(onSubmit)}>
        <h1 className="text-2xl font-semibold">Checkout</h1>
        <div className="space-y-1">
          <label htmlFor="shippingAddressId">ID direccion de envio</label>
          <input
            id="shippingAddressId"
            autoComplete="shipping street-address"
            aria-invalid={Boolean(form.formState.errors.shippingAddressId)}
            className="w-full rounded border p-2"
            {...form.register("shippingAddressId")}
          />
          <p className="text-sm text-red-600" role="alert">
            {form.formState.errors.shippingAddressId?.message}
          </p>
        </div>
        <div className="space-y-1">
          <label htmlFor="notes">Notas (opcional)</label>
          <textarea id="notes" className="w-full rounded border p-2" {...form.register("notes")} />
        </div>
        <button
          type="submit"
          className="rounded bg-black px-4 py-2 text-white disabled:opacity-50"
          disabled={checkoutMutation.isPending || createPreferenceMutation.isPending}
        >
          Confirmar y pagar con MercadoPago
        </button>
      </form>
    </>
  );
}
