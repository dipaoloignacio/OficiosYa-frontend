"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";
import {
  useAdminCategoriesQuery,
  useCreateCategoryMutation,
  useDeleteCategoryMutation,
  useUpdateCategoryMutation,
} from "../../hooks/useAdmin";
import { toast } from "sonner";

const createSchema = z.object({
  name: z.string().min(2, "Nombre requerido"),
  parentId: z.string().optional(),
});

const updateSchema = z.object({
  id: z.string().min(1, "ID requerido"),
  name: z.string().min(2, "Nombre requerido"),
});

type CreateValues = z.infer<typeof createSchema>;
type UpdateValues = z.infer<typeof updateSchema>;

export function AdminCategoriesSection() {
  const categoriesQuery = useAdminCategoriesQuery();
  const createMutation = useCreateCategoryMutation();
  const updateMutation = useUpdateCategoryMutation();
  const deleteMutation = useDeleteCategoryMutation();
  const createForm = useForm<CreateValues>({
    resolver: zodResolver(createSchema),
    defaultValues: { name: "", parentId: "" },
  });
  const updateForm = useForm<UpdateValues>({
    resolver: zodResolver(updateSchema),
    defaultValues: { id: "", name: "" },
  });

  const createCategory = async (values: CreateValues) => {
    try {
      await createMutation.mutateAsync({
        name: values.name,
        parentId: values.parentId || undefined,
      });
      toast.success("Categoria creada");
    } catch {
      toast.error("No se pudo crear categoria");
    }
  };

  const updateCategory = async (values: UpdateValues) => {
    try {
      await updateMutation.mutateAsync(values);
      toast.success("Categoria actualizada");
    } catch {
      toast.error("No se pudo actualizar categoria");
    }
  };

  const deleteCategory = async (id: string) => {
    try {
      await deleteMutation.mutateAsync(id);
      toast.success("Categoria eliminada");
    } catch {
      toast.error("No se pudo eliminar categoria");
    }
  };

  return (
    <section className="space-y-4 rounded border bg-white p-4">
      <h2 className="text-lg font-semibold">Categorias (admin)</h2>

      <form className="space-y-2 rounded border p-3" onSubmit={createForm.handleSubmit(createCategory)}>
        <h3 className="font-medium">Crear categoria</h3>
        <input className="w-full rounded border p-2" placeholder="Nombre" {...createForm.register("name")} />
        <input className="w-full rounded border p-2" placeholder="Parent ID (opcional)" {...createForm.register("parentId")} />
        <button type="submit" className="rounded bg-black px-3 py-2 text-sm text-white">
          Crear
        </button>
      </form>

      <form className="space-y-2 rounded border p-3" onSubmit={updateForm.handleSubmit(updateCategory)}>
        <h3 className="font-medium">Editar categoria</h3>
        <input className="w-full rounded border p-2" placeholder="Category ID" {...updateForm.register("id")} />
        <input className="w-full rounded border p-2" placeholder="Nuevo nombre" {...updateForm.register("name")} />
        <button type="submit" className="rounded border px-3 py-2 text-sm">
          Guardar cambios
        </button>
      </form>

      <div className="max-h-56 space-y-2 overflow-auto rounded border p-2">
        {categoriesQuery.data?.map((category) => (
          <div key={category.id} className="flex items-center justify-between rounded border p-2 text-sm">
            <span>{category.name}</span>
            <button type="button" className="rounded border px-2 py-1" onClick={() => deleteCategory(category.id)}>
              Eliminar
            </button>
          </div>
        ))}
      </div>
    </section>
  );
}
