"use client";

import {
  useChangeVendorPlanMutation,
  useFeatureVendorMutation,
  useSubscribeVendorMutation,
  useSubscriptionPlansQuery,
  useVendorSubscriptionQuery,
} from "../../hooks/useVendor";
import { toast } from "sonner";

interface VendorSubscriptionCardProps {
  vendorId: string;
}

export function VendorSubscriptionCard({ vendorId }: VendorSubscriptionCardProps) {
  const plansQuery = useSubscriptionPlansQuery();
  const currentQuery = useVendorSubscriptionQuery(vendorId);
  const subscribeMutation = useSubscribeVendorMutation();
  const changeMutation = useChangeVendorPlanMutation();
  const featureMutation = useFeatureVendorMutation();

  const subscribe = async (planId: string) => {
    try {
      if (currentQuery.data) {
        await changeMutation.mutateAsync({ vendorId, planId });
      } else {
        await subscribeMutation.mutateAsync({ vendorId, planId });
      }
      toast.success("Plan actualizado");
    } catch {
      toast.error("No se pudo actualizar el plan");
    }
  };

  const feature = async () => {
    try {
      await featureMutation.mutateAsync(vendorId);
      toast.success("Vendor destacado activado");
    } catch {
      toast.error("No se pudo activar featured");
    }
  };

  return (
    <section className="space-y-3 rounded border bg-white p-4">
      <h2 className="text-lg font-semibold">Suscripcion</h2>
      <p className="text-sm text-gray-600">
        Estado actual: <strong>{currentQuery.data?.status ?? "sin suscripcion"}</strong>
      </p>
      <div className="space-y-2">
        {plansQuery.data?.map((plan) => (
          <div key={plan.id} className="flex items-center justify-between rounded border p-2 text-sm">
            <span>
              {plan.name} - ${plan.priceMonthly}/mes
            </span>
            <button type="button" className="rounded border px-2 py-1" onClick={() => subscribe(plan.id)}>
              Seleccionar
            </button>
          </div>
        ))}
      </div>
      <button type="button" className="rounded bg-black px-4 py-2 text-white" onClick={feature}>
        Activar featured
      </button>
    </section>
  );
}
