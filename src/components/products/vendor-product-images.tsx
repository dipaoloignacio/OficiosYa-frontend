"use client";

import { useRef } from "react";
import {
  useDeleteProductImageMutation,
  useSetPrimaryProductImageMutation,
  useUploadProductImageMutation,
} from "../../hooks/useVendor";
import type { Product } from "../../types/product.types";
import { toast } from "sonner";

interface VendorProductImagesProps {
  product: Product;
}

export function VendorProductImages({ product }: VendorProductImagesProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const uploadMutation = useUploadProductImageMutation();
  const setPrimaryMutation = useSetPrimaryProductImageMutation();
  const deleteMutation = useDeleteProductImageMutation();

  const uploadImage = async () => {
    const file = fileInputRef.current?.files?.[0];
    if (!file) return;
    const formData = new FormData();
    formData.append("file", file);
    try {
      await uploadMutation.mutateAsync({ id: product.id, file: formData });
      toast.success("Imagen subida");
    } catch {
      toast.error("No se pudo subir imagen");
    }
  };

  return (
    <section className="space-y-3 rounded border bg-white p-4">
      <h3 className="font-semibold">Imagenes</h3>
      <div className="flex gap-2">
        <input ref={fileInputRef} type="file" className="text-sm" />
        <button type="button" className="rounded border px-3 py-2 text-sm" onClick={uploadImage}>
          Subir
        </button>
      </div>
      <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
        {product.images.map((image) => (
          <div key={image.id} className="space-y-2 rounded border p-2">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={image.url} alt={image.alt ?? product.name} className="aspect-square w-full rounded object-cover" />
            <div className="flex gap-2 text-xs">
              <button
                type="button"
                className="rounded border px-2 py-1"
                onClick={() => setPrimaryMutation.mutate({ id: product.id, imageId: image.id })}
              >
                Primaria
              </button>
              <button
                type="button"
                className="rounded border px-2 py-1"
                onClick={() => deleteMutation.mutate({ id: product.id, imageId: image.id })}
              >
                Eliminar
              </button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
