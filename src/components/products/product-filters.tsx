"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useForm } from "react-hook-form";

interface ProductFiltersValues {
  search: string;
  minPrice: string;
  maxPrice: string;
}

export function ProductFilters() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const { register, handleSubmit } = useForm<ProductFiltersValues>({
    defaultValues: {
      search: searchParams.get("search") ?? "",
      minPrice: searchParams.get("minPrice") ?? "",
      maxPrice: searchParams.get("maxPrice") ?? "",
    },
  });

  const onSubmit = (values: ProductFiltersValues) => {
    const params = new URLSearchParams(searchParams.toString());
    const entries: Array<keyof ProductFiltersValues> = ["search", "minPrice", "maxPrice"];
    entries.forEach((field) => {
      const value = values[field]?.trim();
      if (value) {
        params.set(field, value);
      } else {
        params.delete(field);
      }
    });

    router.push(`${pathname}?${params.toString()}`);
  };

  return (
    <form className="grid gap-3 rounded border bg-white p-4 md:grid-cols-4" onSubmit={handleSubmit(onSubmit)}>
      <input
        className="rounded border p-2 text-sm"
        placeholder="Buscar producto"
        {...register("search")}
      />
      <input
        className="rounded border p-2 text-sm"
        placeholder="Precio minimo"
        type="number"
        min="0"
        {...register("minPrice")}
      />
      <input
        className="rounded border p-2 text-sm"
        placeholder="Precio maximo"
        type="number"
        min="0"
        {...register("maxPrice")}
      />
      <button type="submit" className="rounded bg-black px-4 py-2 text-sm text-white">
        Aplicar filtros
      </button>
    </form>
  );
}
