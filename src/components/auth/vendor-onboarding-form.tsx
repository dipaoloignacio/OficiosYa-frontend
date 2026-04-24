"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";
import {
  useCreateVendorMutation,
  useMyVendorQuery,
  useSubmitVendorOnboardingMutation,
  useUpdateVendorMutation,
  useUploadVendorDocumentMutation,
} from "../../hooks/useVendor";
import { toast } from "sonner";

const schema = z.object({
  name: z.string().min(2, "Nombre requerido"),
  legalName: z.string().min(2, "Razon social requerida"),
  taxId: z.string().min(6, "CUIT/CUIL requerido"),
  phone: z.string().min(6, "Telefono requerido"),
  website: z.string().optional(),
  businessDescription: z.string().min(10, "Describe tu negocio"),
  documentType: z.string().min(2, "Tipo requerido"),
  documentUrl: z.string().url("URL invalida"),
});

type Values = z.infer<typeof schema>;

export function VendorOnboardingForm() {
  const myVendorQuery = useMyVendorQuery();
  const createVendor = useCreateVendorMutation();
  const updateVendor = useUpdateVendorMutation();
  const uploadDocument = useUploadVendorDocumentMutation();
  const submitOnboarding = useSubmitVendorOnboardingMutation();

  const form = useForm<Values>({
    resolver: zodResolver(schema),
    defaultValues: {
      name: "",
      legalName: "",
      taxId: "",
      phone: "",
      website: "",
      businessDescription: "",
      documentType: "",
      documentUrl: "",
    },
  });

  const onSubmit = async (values: Values) => {
    try {
      let vendor = myVendorQuery.data;
      if (!vendor) {
        vendor = await createVendor.mutateAsync({ name: values.name });
      }

      const updatedVendor = await updateVendor.mutateAsync({
        id: vendor.id,
        payload: {
          name: values.name,
          onboarding: {
            legalName: values.legalName,
            taxId: values.taxId,
            phone: values.phone,
            website: values.website || undefined,
            businessDescription: values.businessDescription,
          },
        },
      });

      await uploadDocument.mutateAsync({
        id: updatedVendor.id,
        payload: {
          type: values.documentType,
          url: values.documentUrl,
        },
      });

      await submitOnboarding.mutateAsync(updatedVendor.id);
      toast.success("Onboarding enviado para revision");
    } catch {
      toast.error("No se pudo completar onboarding");
    }
  };

  return (
    <form className="space-y-3 rounded border bg-white p-4" onSubmit={form.handleSubmit(onSubmit)}>
      <h2 className="text-lg font-semibold">Onboarding de vendor</h2>
      <input className="w-full rounded border p-2" placeholder="Nombre comercial" {...form.register("name")} />
      <input className="w-full rounded border p-2" placeholder="Razon social" {...form.register("legalName")} />
      <input className="w-full rounded border p-2" placeholder="Tax ID" {...form.register("taxId")} />
      <input className="w-full rounded border p-2" placeholder="Telefono" {...form.register("phone")} />
      <input className="w-full rounded border p-2" placeholder="Website (opcional)" {...form.register("website")} />
      <textarea
        className="w-full rounded border p-2"
        placeholder="Descripcion del negocio"
        {...form.register("businessDescription")}
      />
      <div className="grid gap-2 md:grid-cols-2">
        <input className="w-full rounded border p-2" placeholder="Tipo documento" {...form.register("documentType")} />
        <input className="w-full rounded border p-2" placeholder="URL documento" {...form.register("documentUrl")} />
      </div>
      <button type="submit" className="rounded bg-black px-4 py-2 text-white">
        Guardar y enviar onboarding
      </button>
    </form>
  );
}
