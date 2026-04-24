"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { useAdminUserByIdQuery, useAdminUsersQuery } from "../../hooks/useAdmin";

const schema = z.object({
  userId: z.string().min(1, "ID requerido"),
});

type Values = z.infer<typeof schema>;

export function AdminUsersSection() {
  const usersQuery = useAdminUsersQuery();
  const form = useForm<Values>({
    resolver: zodResolver(schema),
    defaultValues: { userId: "" },
  });
  const userId = form.watch("userId");
  const userByIdQuery = useAdminUserByIdQuery(userId || undefined);

  return (
    <section className="space-y-3 rounded border bg-white p-4">
      <h2 className="text-lg font-semibold">Usuarios</h2>
      <p className="text-sm text-gray-600">Total: {usersQuery.data?.length ?? 0}</p>

      <div className="space-y-1">
        <label htmlFor="userId">Buscar usuario por ID</label>
        <input id="userId" className="w-full rounded border p-2" {...form.register("userId")} />
      </div>

      {userByIdQuery.data ? (
        <div className="rounded border p-3 text-sm">
          <p>
            <strong>{userByIdQuery.data.fullName}</strong> ({userByIdQuery.data.email})
          </p>
          <p>Rol: {userByIdQuery.data.role}</p>
        </div>
      ) : null}

      <div className="max-h-52 space-y-2 overflow-auto rounded border p-2">
        {usersQuery.data?.map((user) => (
          <div key={user.id} className="rounded border p-2 text-sm">
            <p className="font-medium">{user.fullName}</p>
            <p className="text-gray-600">{user.email}</p>
            <p className="text-xs">Rol: {user.role}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
