"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { useApproveVendorMutation, useRejectVendorMutation } from "../../hooks/useAdmin";
import { toast } from "sonner";

const approveSchema = z.object({
  vendorId: z.string().min(1, "Vendor ID requerido"),
  notes: z.string().optional(),
});

const rejectSchema = z.object({
  vendorId: z.string().min(1, "Vendor ID requerido"),
  reason: z.string().min(3, "Motivo requerido"),
});

type ApproveValues = z.infer<typeof approveSchema>;
type RejectValues = z.infer<typeof rejectSchema>;

export function AdminVendorsSection() {
  const approveMutation = useApproveVendorMutation();
  const rejectMutation = useRejectVendorMutation();
  const approveForm = useForm<ApproveValues>({
    resolver: zodResolver(approveSchema),
    defaultValues: { vendorId: "", notes: "" },
  });
  const rejectForm = useForm<RejectValues>({
    resolver: zodResolver(rejectSchema),
    defaultValues: { vendorId: "", reason: "" },
  });

  const approve = async (values: ApproveValues) => {
    try {
      await approveMutation.mutateAsync({ id: values.vendorId, notes: values.notes });
      toast.success("Vendor aprobado");
    } catch {
      toast.error("No se pudo aprobar vendor");
    }
  };

  const reject = async (values: RejectValues) => {
    try {
      await rejectMutation.mutateAsync({ id: values.vendorId, reason: values.reason });
      toast.success("Vendor rechazado");
    } catch {
      toast.error("No se pudo rechazar vendor");
    }
  };

  return (
    <section className="space-y-4 rounded border bg-white p-4">
      <h2 className="text-lg font-semibold">Vendors (admin)</h2>
      <p className="text-sm text-gray-600">
        Usa el ID del vendor para aprobar o rechazar onboarding.
      </p>

      <form className="space-y-2 rounded border p-3" onSubmit={approveForm.handleSubmit(approve)}>
        <h3 className="font-medium">Aprobar vendor</h3>
        <input className="w-full rounded border p-2" placeholder="Vendor ID" {...approveForm.register("vendorId")} />
        <input className="w-full rounded border p-2" placeholder="Notas (opcional)" {...approveForm.register("notes")} />
        <button type="submit" className="rounded bg-black px-3 py-2 text-sm text-white">
          Aprobar
        </button>
      </form>

      <form className="space-y-2 rounded border p-3" onSubmit={rejectForm.handleSubmit(reject)}>
        <h3 className="font-medium">Rechazar vendor</h3>
        <input className="w-full rounded border p-2" placeholder="Vendor ID" {...rejectForm.register("vendorId")} />
        <input className="w-full rounded border p-2" placeholder="Motivo" {...rejectForm.register("reason")} />
        <button type="submit" className="rounded border px-3 py-2 text-sm">
          Rechazar
        </button>
      </form>
    </section>
  );
}
