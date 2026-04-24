"use client";

import { TwoFactorSettings } from "../../../components/auth";
import { VendorOnboardingForm } from "../../../components/auth";
import { VendorSubscriptionCard } from "../../../components/layout";
import { useMyVendorQuery } from "../../../hooks/useVendor";

export default function DashboardPage() {
  const myVendorQuery = useMyVendorQuery();

  return (
    <main className="space-y-6">
      <h1 className="text-2xl font-semibold">Vendor Dashboard</h1>
      {myVendorQuery.data ? (
        <section className="rounded border bg-white p-4 text-sm">
          <p>
            Vendor: <strong>{myVendorQuery.data.name}</strong>
          </p>
          <p>
            Estado onboarding: <strong>{myVendorQuery.data.status}</strong>
          </p>
        </section>
      ) : null}
      <VendorOnboardingForm />
      {myVendorQuery.data ? <VendorSubscriptionCard vendorId={myVendorQuery.data.id} /> : null}
      <TwoFactorSettings />
    </main>
  );
}
