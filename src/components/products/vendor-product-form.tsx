"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { useCreateProductMutation, useUpdateProductMutation } from "../../hooks/useVendor";
import type { Product } from "../../types/product.types";
import { toast } from "sonner";

const schema = z.object({
  categoryId: z.string().min(1, "Categoria requerida"),
  name: z.string().min(2, "Nombre requerido"),
  description: z.string().min(10, "Descripcion requerida"),
  price: z.number().positive("Precio invalido"),
  stock: z.number().int().min(0, "Stock invalido"),
});

type Values = z.infer<typeof schema>;

interface VendorProductFormProps {
  mode: "create" | "edit";
  product?: Product;
}

export function VendorProductForm({ mode, product }: VendorProductFormProps) {
  const router = useRouter();
  const createMutation = useCreateProductMutation();
  const updateMutation = useUpdateProductMutation();
  const form = useForm<Values>({
    resolver: zodResolver(schema),
    defaultValues: {
      categoryId: product?.categoryId ?? "",
      name: product?.name ?? "",
      description: product?.description ?? "",
      price: product?.price ?? 0,
      stock: product?.stock ?? 0,
    },
  });

  const onSubmit = async (values: Values) => {
    try {
      if (mode === "create") {
        await createMutation.mutateAsync(values);
        toast.success("Producto creado");
      } else if (product) {
        await updateMutation.mutateAsync({ id: product.id, payload: values });
        toast.success("Producto actualizado");
      }
      router.push("/dashboard/products");
    } catch {
      toast.error("No se pudo guardar el producto");
    }
  };

  return (
    <form className="space-y-3 rounded border bg-white p-4" onSubmit={form.handleSubmit(onSubmit)}>
      <input className="w-full rounded border p-2" placeholder="Category ID" {...form.register("categoryId")} />
      <input className="w-full rounded border p-2" placeholder="Nombre" {...form.register("name")} />
      <textarea className="w-full rounded border p-2" placeholder="Descripcion" {...form.register("description")} />
      <div className="grid gap-2 md:grid-cols-2">
        <input
          className="w-full rounded border p-2"
          type="number"
          placeholder="Precio"
          {...form.register("price", { valueAsNumber: true })}
        />
        <input
          className="w-full rounded border p-2"
          type="number"
          placeholder="Stock"
          {...form.register("stock", { valueAsNumber: true })}
        />
      </div>
      <button type="submit" className="rounded bg-black px-4 py-2 text-white">
        {mode === "create" ? "Crear producto" : "Guardar cambios"}
      </button>
    </form>
  );
}
