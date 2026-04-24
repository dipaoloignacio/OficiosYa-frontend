import {
  AdminCategoriesSection,
  AdminUsersSection,
  AdminVendorsSection,
} from "../../../../components/layout";

export default function AdminPage() {
  return (
    <main className="space-y-4">
      <h1 className="text-xl font-semibold sm:text-2xl">Admin Panel</h1>
      <p className="text-sm text-gray-600">
        Gestiona usuarios, aprobaciones de vendors y categorias del marketplace.
      </p>
      <AdminUsersSection />
      <AdminVendorsSection />
      <AdminCategoriesSection />
    </main>
  );
}
